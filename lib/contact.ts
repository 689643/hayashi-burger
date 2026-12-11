/** お問い合わせフォームの入力検証（クライアント・サーバー共通） */

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  agree: boolean;
};

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = { name: 50, email: 254, message: 2000, messageMin: 10 } as const;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

/** 制御文字の除去と前後空白のトリム（改行・タブはメッセージ本文のみ許可） */
export function sanitize(value: unknown, allowNewlines = false): string {
  if (typeof value !== "string") return "";
  const re = allowNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return value.replace(re, "").trim();
}

export function normalize(raw: Record<string, unknown>): ContactInput {
  return {
    name: sanitize(raw.name),
    email: sanitize(raw.email).toLowerCase(),
    message: sanitize(raw.message, true),
    agree: raw.agree === true,
  };
}

export function validate(v: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name) e.name = "お名前を入力してください。";
  else if (v.name.length > LIMITS.name) e.name = `お名前は${LIMITS.name}文字以内で入力してください。`;

  if (!v.email) e.email = "メールアドレスを入力してください。";
  else if (v.email.length > LIMITS.email || !EMAIL_RE.test(v.email)) e.email = "メールアドレスの形式が正しくありません。";

  if (!v.message) e.message = "お問い合わせ内容を入力してください。";
  else if (v.message.length < LIMITS.messageMin) e.message = `お問い合わせ内容は${LIMITS.messageMin}文字以上で入力してください。`;
  else if (v.message.length > LIMITS.message) e.message = `お問い合わせ内容は${LIMITS.message}文字以内で入力してください。`;

  if (!v.agree) e.agree = "プライバシーポリシーへの同意が必要です。";
  return e;
}
