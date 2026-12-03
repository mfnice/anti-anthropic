import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import { addPetitionSignature } from "@/lib/memory-store";
import { checkAndRecordPost, getClientMeta } from "@/lib/request-guard";
import { verificationField } from "@/lib/human-verification";
import { verifyHuman } from "@/lib/verify-turnstile";
import { getPetitionData } from "@/lib/petition";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await getPetitionData());
  } catch {
    return NextResponse.json({ error: "暂时无法读取联署，请稍后再试" }, { status: 503 });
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
  const { nickname, email, contact_opt_in: contactOptIn } = fields;
  const nick = typeof nickname === "string" ? nickname.trim() : "";
  const mail = typeof email === "string" ? email.trim().toLowerCase() : "";

  if (!nick || nick.length > 20) {
    return NextResponse.json(
      { error: "名字或昵称必填，且不超过 20 个字符" },
      { status: 400 }
    );
  }
  if (mail && !EMAIL_RE.test(mail)) {
    return NextResponse.json({ error: "邮箱格式不正确" }, { status: 400 });
  }
  if (mail && contactOptIn !== true) {
    return NextResponse.json(
      { error: "留下邮箱前，请确认同意接收本次行动的后续联系" },
      { status: 400 }
    );
  }

  const verificationError = await verifyHuman(fields[verificationField], "petition");
  if (verificationError) return verificationError;

  const clientMeta = await getClientMeta(request);
  const rateLimitError = checkAndRecordPost(
    `petition:${clientMeta.ip_hash}`,
    mail || nick
  );
  if (rateLimitError) {
    return NextResponse.json({ error: rateLimitError }, { status: 429 });
  }

  const supabase = getSupabase();
  if (supabase) {
    const duplicateQuery = supabase
      .from("petition_signatures")
      .select("id")
      .limit(1);
    const { data: duplicate, error: duplicateError } = mail
      ? await duplicateQuery.eq("email", mail)
      : await duplicateQuery.eq("ip_hash", clientMeta.ip_hash);

    if (duplicateError) {
      return NextResponse.json({ error: duplicateError.message }, { status: 500 });
    }
    if (duplicate?.length) {
      return NextResponse.json({ error: "你已经加入过这份联署" }, { status: 409 });
    }

    const { error } = await supabase.from("petition_signatures").insert({
      nickname: nick,
      email: mail || null,
      contact_opt_in: Boolean(mail && contactOptIn === true),
      ...clientMeta,
    });
    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { error: "你已经加入过这份联署" },
          { status: 409 }
        );
      }
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  } else {
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "持久化联署存储尚未配置" },
        { status: 503 }
      );
    }
    const signature = addPetitionSignature({
      nickname: nick,
      email: mail || null,
      contact_opt_in: Boolean(mail && contactOptIn === true),
      ...clientMeta,
    });
    if (!signature) return NextResponse.json({ error: "你已经加入过这份联署" }, { status: 409 });
  }

  // The signature is committed even if the subsequent count query fails.
  const snapshot = await getPetitionData().catch(() => null);
  return NextResponse.json(snapshot, { status: 201 });
}
