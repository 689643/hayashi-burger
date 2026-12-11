import { NextResponse, type NextRequest } from "next/server";
import { normalize, validate } from "@/lib/contact";

/**
 * お問い合わせ受付 API
 *
 * - 送信先（CONTACT_FORWARD_ENDPOINT）が未設定の間は、送信を受け付けず 503 を返します。
 *   → フロント側は「送信できませんでした」と正直に表示し、完了画面には進みません。
 * - スパム対策：ハニーポット項目 / 入力開始からの経過時間 / IP 単位の簡易レート制限 / Origin チェック
 * - 入力値はサーバー側でも再検証し、制御文字を除去します。
 * - 個人情報はログに出力しません。
 */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  // 同一オリジンからの送信のみ受け付ける
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ ok: false, code: "forbidden" }, { status: 403 });
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 415 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  let raw: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 10_000) throw new Error("too large");
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, code: "bad_request" }, { status: 400 });
  }

  // ハニーポット（人間には見えない項目）に値がある、または入力時間が極端に短い → ボットとみなす
  const startedAt = Number(raw.startedAt);
  if ((typeof raw.website === "string" && raw.website !== "") || !Number.isFinite(startedAt) || Date.now() - startedAt < 3000) {
    return NextResponse.json({ ok: false, code: "rejected" }, { status: 400 });
  }

  const input = normalize(raw);
  const errors = validate(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, code: "invalid", errors }, { status: 422 });
  }

  const endpoint = process.env.CONTACT_FORWARD_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json({ ok: false, code: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...(process.env.CONTACT_FORWARD_TOKEN ? { authorization: `Bearer ${process.env.CONTACT_FORWARD_TOKEN}` } : {}),
      },
      body: JSON.stringify({ name: input.name, email: input.email, message: input.message, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`forward failed: ${res.status}`);
  } catch {
    console.error("[contact] forward failed");
    return NextResponse.json({ ok: false, code: "send_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
