import { contributionKinds, threadMessageLimit, type ContributionKind } from "@/lib/community";
import { DICTS } from "@/lib/i18n";
import { JOURNAL } from "@/lib/journal";
import { addThreadPost, listThreadPosts } from "@/lib/memory-store";
import { checkAndRecordPost, getClientMeta } from "@/lib/request-guard";
import { verificationField } from "@/lib/human-verification";
import { verifyHuman } from "@/lib/verify-turnstile";
import { getSupabase } from "@/lib/supabase";
import type { ThreadPost } from "@/lib/types";

const threadIds = new Set([
  ...DICTS.zh.facts.items.map(({ id }) => id),
  ...DICTS.zh.briefing.items.map(({ id }) => id),
  ...JOURNAL.map(({ id }) => `article-${id}`),
]);
const pageSize = 20;
const publicFields = "id, thread_id, kind, nickname, message, source_url, created_at";
type Context = { params: Promise<{ id: string }> };

function failure(error: string, status: number) {
  return Response.json({ error }, { status });
}

export async function GET(request: Request, { params }: Context) {
  const { id } = await params;
  if (!threadIds.has(id)) return failure("Unknown thread", 404);
  const cursor = new URL(request.url).searchParams.get("before");
  const before = cursor === null ? null : Number(cursor);
  if (before !== null && (!Number.isSafeInteger(before) || before < 1)) return failure("Invalid cursor", 400);

  const supabase = getSupabase();
  let rows: ThreadPost[];
  if (supabase) {
    let query = supabase.from("thread_posts").select(publicFields).eq("thread_id", id)
      .order("id", { ascending: false }).limit(pageSize + 1);
    if (before !== null) query = query.lt("id", before);
    const { data, error } = await query;
    if (error) return failure("Discussion unavailable", 503);
    rows = data;
  } else {
    if (process.env.NODE_ENV === "production") return failure("Discussion unavailable", 503);
    rows = listThreadPosts(id, before, pageSize + 1);
  }
  const posts = rows.slice(0, pageSize);
  return Response.json({ posts, next: rows.length > pageSize ? posts[pageSize - 1].id : null });
}

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  if (!threadIds.has(id)) return failure("Unknown thread", 404);
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return failure("Invalid body", 400);
  const nickname = typeof body.nickname === "string" ? body.nickname.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const kind: ContributionKind = body.kind;
  if (!nickname || nickname.length > 20 || !message || message.length > threadMessageLimit || !contributionKinds.includes(kind)) {
    return failure("Invalid contribution", 400);
  }

  let source_url: string | null = null;
  if (body.source_url != null && typeof body.source_url !== "string") return failure("invalid_source", 400);
  const link = body.source_url?.trim();
  if (link) {
    try {
      const url = new URL(link);
      if (!/^https?:\/\//i.test(link) || url.username || url.password || url.href.length > 2048) {
        return failure("invalid_source", 400);
      }
      source_url = url.href;
    } catch {
      return failure("invalid_source", 400);
    }
  }
  if (!source_url && kind === "source") return failure("invalid_source", 400);

  const verificationError = await verifyHuman(body[verificationField], "thread");
  if (verificationError) return verificationError;

  const { ip_hash } = await getClientMeta(request);
  if (checkAndRecordPost(`thread:${ip_hash}`, `${id}:${message}`)) return failure("Too many or repeated posts", 429);
  const input = { thread_id: id, kind, nickname, message, source_url };
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase.from("thread_posts").insert(input).select(publicFields).single();
    if (error) return failure("Discussion unavailable", 503);
    return Response.json({ post: data }, { status: 201 });
  }
  if (process.env.NODE_ENV === "production") return failure("Discussion unavailable", 503);
  return Response.json({ post: addThreadPost(input) }, { status: 201 });
}
