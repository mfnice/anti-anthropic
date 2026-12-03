import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { addComment } from "@/lib/memory-store";
import { checkAndRecordPost, getClientMeta } from "@/lib/request-guard";
import { verificationField } from "@/lib/human-verification";
import { verifyHuman } from "@/lib/verify-turnstile";
import { sanitizeStickerIds } from "@/lib/stickers";
import { getPublicCommentFeed, PUBLIC_COMMENT_FIELDS } from "@/lib/public-comments";
import type { Comment } from "@/lib/types";
import { detailLimits, incidentCategories, type IncidentCategory } from "@/lib/community";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PETITION_MARKER = "[petition-signature]";

export async function GET() {
  try {
    return NextResponse.json(await getPublicCommentFeed());
  } catch {
    return NextResponse.json({ error: "暂时无法读取留言" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "无效的请求体" }, { status: 400 });
  }

  const fields = (body ?? {}) as Record<string, unknown>;
  const { nickname, message, email, stickers, category } = fields;
  if (category != null && !incidentCategories.includes(category as IncidentCategory)) {
    return NextResponse.json({ error: "未知的留言分类" }, { status: 400 });
  }
  const details: Record<string, string | null> = {};
  for (const [field, max] of Object.entries(detailLimits)) {
    const value = fields[field];
    if (value != null && (typeof value !== "string" || value.trim().length > max)) {
      return NextResponse.json({ error: "可核验细节格式有误或超出字数限制" }, { status: 400 });
    }
    details[field] = typeof value === "string" ? value.trim() || null : null;
  }

  const nick = typeof nickname === "string" ? nickname.trim() : "";
  const msg = typeof message === "string" ? message.trim() : "";
  const mail = typeof email === "string" ? email.trim() : "";
  // 服务端按白名单过滤/去重/截断，前端传什么都无所谓
  const stk = sanitizeStickerIds(stickers);

  if (!nick || nick.length > 20) {
    return NextResponse.json(
      { error: "昵称必填，且不超过 20 个字符" },
      { status: 400 }
    );
  }
  if (!msg || msg.length > 200) {
    return NextResponse.json(
      { error: "内容必填，且不超过 200 个字符" },
      { status: 400 }
    );
  }
  if (msg === PETITION_MARKER) {
    return NextResponse.json({ error: "无效的留言内容" }, { status: 400 });
  }
  if (mail && !EMAIL_RE.test(mail)) {
    return NextResponse.json({ error: "邮箱格式不正确" }, { status: 400 });
  }

  const verificationError = await verifyHuman(fields[verificationField], "comment");
  if (verificationError) return verificationError;

  const clientMeta = await getClientMeta(request);
  const rateLimitError = checkAndRecordPost(clientMeta.ip_hash, msg);
  if (rateLimitError) {
    return NextResponse.json({ error: rateLimitError }, { status: 429 });
  }

  const supabase = getSupabase();

  const input = {
    nickname: nick,
    message: msg,
    email: mail || null,
    stickers: stk,
    category: (category as IncidentCategory | undefined) ?? null,
    ...details,
    ...clientMeta,
  };

  if (supabase) {
    const { data, error } = await supabase.from("comments").insert(input).select(PUBLIC_COMMENT_FIELDS).single();
    if (error) return NextResponse.json({ error: "留言暂时无法保存" }, { status: 503 });
    return NextResponse.json({ comment: data as Comment }, { status: 201 });
  }

  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "留言存储暂不可用" }, { status: 503 });
  }
  return NextResponse.json({ comment: addComment(input) }, { status: 201 });
}
