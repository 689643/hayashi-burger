"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowRight, Check } from "lucide-react";
import { asset } from "@/lib/asset";
import { LIMITS, normalize, validate, type ContactErrors, type ContactInput } from "@/lib/contact";

type Step = "input" | "confirm" | "complete";

const initial: ContactInput = { name: "", email: "", message: "", agree: false };

const failMessages: Record<string, string> = {
  not_configured:
    "現在、お問い合わせフォームの送信先が設定されていないため、送信を受け付けていません。お手数ですが、店舗情報の確定後に改めてご連絡ください。入力内容は送信されていません。",
  rate_limited: "短時間に送信が集中しています。しばらく時間をおいてから再度お試しください。",
  invalid: "入力内容に誤りがあります。内容をご確認ください。",
  rejected: "送信を受け付けられませんでした。ページを再読み込みして、もう一度お試しください。",
  send_failed: "送信中にエラーが発生しました。時間をおいて再度お試しください。",
  network: "通信エラーが発生しました。ネットワーク環境をご確認のうえ、再度お試しください。",
};

export function ContactForm({ configured }: { configured: boolean }) {
  const [step, setStep] = useState<Step>("input");
  const [values, setValues] = useState<ContactInput>(initial);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const startedAt = useRef<number>(0);
  const topRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    topRef.current?.focus({ preventScroll: true });
    topRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [step, reduce]);

  const set = <K extends keyof ContactInput>(key: K, v: ContactInput[K]) => {
    const next = { ...values, [key]: v };
    setValues(next);
    if (touched[key]) setErrors(validate(normalize(next)));
  };
  const blur = (key: keyof ContactInput) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(normalize(values)));
  };

  const toConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const n = normalize(values);
    const errs = validate(n);
    setErrors(errs);
    setTouched({ name: true, email: true, message: true, agree: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setValues(n);
    setFailure(null);
    setStep("confirm");
  };

  const submit = async () => {
    setSending(true);
    setFailure(null);
    try {
      const res = await fetch(asset("/api/contact"), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: ContactErrors };
      if (res.ok && data.ok) {
        setStep("complete");
        setValues(initial);
      } else {
        if (data.errors) setErrors(data.errors);
        setFailure(data.code ?? (res.status === 404 || res.status === 405 ? "not_configured" : "send_failed"));
      }
    } catch {
      setFailure("network");
    } finally {
      setSending(false);
    }
  };

  const err = (k: keyof ContactInput) => (touched[k] ? errors[k] : undefined);
  const stepIndex = { input: 0, confirm: 1, complete: 2 }[step];

  return (
    <div ref={topRef} tabIndex={-1} className="scroll-mt-28 outline-none">
      {/* ステップ表示 */}
      <ol className="mb-14 grid grid-cols-3 border-t border-ivory/15" aria-label="お問い合わせの手順">
        {["入力", "確認", "完了"].map((s, i) => (
          <li
            key={s}
            aria-current={i === stepIndex ? "step" : undefined}
            className={`relative pt-4 text-center text-xs tracking-[0.2em] md:text-left ${i <= stepIndex ? "text-ivory" : "text-ivory/60"}`}
          >
            <span aria-hidden className={`absolute left-0 top-[-1px] h-px bg-gold transition-all duration-700 ${i <= stepIndex ? "w-full" : "w-0"}`} />
            <span className="label mr-2 text-gold">0{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>

      {!configured && step !== "complete" && (
        <div role="note" className="mb-10 flex gap-3 border border-gold/40 bg-gold/[0.06] p-5 text-xs leading-relaxed text-ivory/85">
          <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
          <p>
            現在、フォームの送信先は準備中です。入力・確認画面はご利用いただけますが、送信先が設定されるまでお問い合わせは送信されません。
          </p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === "input" && (
          <motion.form
            key="input"
            noValidate
            onSubmit={toConfirm}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
            className="space-y-10"
          >
            <Field id="f-name" label="お名前" en="Name" error={err("name")}>
              <input
                id="f-name"
                type="text"
                autoComplete="name"
                maxLength={LIMITS.name}
                value={values.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => blur("name")}
                aria-invalid={!!err("name")}
                aria-describedby={err("name") ? "f-name-err" : undefined}
                aria-required="true"
                className={inputCls(!!err("name"))}
                placeholder="林 太郎"
              />
            </Field>

            <Field id="f-email" label="メールアドレス" en="Email" error={err("email")}>
              <input
                id="f-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                maxLength={LIMITS.email}
                value={values.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => blur("email")}
                aria-invalid={!!err("email")}
                aria-describedby={err("email") ? "f-email-err" : undefined}
                aria-required="true"
                className={inputCls(!!err("email"))}
                placeholder="example@example.com"
              />
            </Field>

            <Field id="f-message" label="お問い合わせ内容" en="Message" error={err("message")} hint={`${values.message.length} / ${LIMITS.message}`}>
              <textarea
                id="f-message"
                rows={7}
                maxLength={LIMITS.message}
                value={values.message}
                onChange={(e) => set("message", e.target.value)}
                onBlur={() => blur("message")}
                aria-invalid={!!err("message")}
                aria-describedby={err("message") ? "f-message-err" : undefined}
                aria-required="true"
                className={`${inputCls(!!err("message"))} resize-y py-4 leading-[1.9]`}
                placeholder="お問い合わせ内容をご記入ください"
              />
            </Field>

            {/* ハニーポット：人間には表示しない */}
            <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
              <label htmlFor="f-website">Website</label>
              <input id="f-website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </div>

            <div>
              <label htmlFor="f-agree" className="group flex cursor-pointer items-start gap-4">
                <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <input
                    id="f-agree"
                    type="checkbox"
                    checked={values.agree}
                    onChange={(e) => {
                      set("agree", e.target.checked);
                      setTouched((t) => ({ ...t, agree: true }));
                      setErrors(validate(normalize({ ...values, agree: e.target.checked })));
                    }}
                    aria-invalid={!!err("agree")}
                    aria-describedby={err("agree") ? "f-agree-err" : undefined}
                    className="peer absolute inset-0 cursor-pointer appearance-none border border-ivory/40 transition-colors checked:border-gold checked:bg-gold focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-gold"
                  />
                  <Check aria-hidden className="pointer-events-none relative h-3.5 w-3.5 text-ink opacity-0 peer-checked:opacity-100" strokeWidth={2} />
                </span>
                <span className="text-sm leading-relaxed text-ivory/85">
                  <Link href="/privacy" target="_blank" className="text-gold underline underline-offset-4 hover:no-underline">
                    プライバシーポリシー
                  </Link>
                  に同意する<span className="ml-2 text-[0.65rem] text-[#e0897f]">必須</span>
                </span>
              </label>
              {err("agree") && (
                <p id="f-agree-err" role="alert" className="mt-3 flex items-center gap-2 text-xs text-[#e0897f]">
                  <AlertCircle aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} /> {err("agree")}
                </p>
              )}
            </div>

            <div className="pt-4">
              <button type="submit" className={primaryBtn}>
                入力内容を確認する
                <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>
          </motion.form>
        )}

        {step === "confirm" && (
          <motion.div
            key="confirm"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mincho text-xl">入力内容のご確認</h2>
            <p className="mt-3 text-sm text-ivory/70">以下の内容でよろしければ「送信する」を押してください。</p>
            <dl className="mt-10 border-t border-ivory/15">
              {(
                [
                  ["お名前", values.name],
                  ["メールアドレス", values.email],
                  ["お問い合わせ内容", values.message],
                  ["プライバシーポリシー", "同意する"],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="grid gap-2 border-b border-ivory/15 py-6 md:grid-cols-[12rem_1fr] md:gap-6">
                  <dt className="text-xs tracking-[0.15em] text-gold">{k}</dt>
                  <dd className="whitespace-pre-wrap break-words text-sm leading-[1.9]">{v}</dd>
                </div>
              ))}
            </dl>

            {failure && (
              <div role="alert" className="mt-8 flex gap-3 border border-[#e0897f]/50 bg-ember/10 p-5 text-sm leading-relaxed text-ivory">
                <AlertCircle aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-[#e0897f]" strokeWidth={1.5} />
                <p>
                  <strong className="mb-1 block font-medium">送信できませんでした</strong>
                  {failMessages[failure] ?? failMessages.send_failed}
                </p>
              </div>
            )}

            <div className="mt-12 flex flex-col-reverse gap-4 sm:flex-row">
              <button type="button" onClick={() => setStep("input")} className={secondaryBtn} disabled={sending}>
                入力画面に戻る
              </button>
              <button type="button" onClick={submit} className={primaryBtn} disabled={sending} aria-busy={sending}>
                {sending ? "送信中…" : "送信する"}
                {!sending && <ArrowRight aria-hidden className="h-4 w-4" strokeWidth={1.25} />}
              </button>
            </div>
          </motion.div>
        )}

        {step === "complete" && (
          <motion.div
            key="complete"
            role="status"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="py-10 text-center"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold text-gold">
              <Check aria-hidden className="h-6 w-6" strokeWidth={1.25} />
            </span>
            <h2 className="display mt-10 text-5xl">Thank You</h2>
            <p className="mincho mt-6 text-base">お問い合わせを受け付けました。</p>
            <p className="mt-4 text-sm leading-[2] text-ivory/70">
              内容を確認のうえ、ご入力いただいたメールアドレスへご連絡いたします。
            </p>
            <div className="mt-12 flex justify-center">
              <Link href="/" className={secondaryBtn}>
                トップページへ戻る
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  label,
  en,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  en: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="flex items-baseline gap-3 text-sm">
          <span className="label text-gold">{en}</span>
          <span className="text-ivory/90">{label}</span>
          <span className="text-[0.65rem] text-[#e0897f]">必須</span>
        </label>
        {hint && <span className="text-[0.7rem] text-mute">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-3 flex items-center gap-2 text-xs text-[#e0897f]">
          <AlertCircle aria-hidden className="h-3.5 w-3.5" strokeWidth={1.5} /> {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (invalid: boolean) =>
  `block w-full border bg-transparent px-4 h-14 text-base text-ivory placeholder:text-ivory/30 transition-colors duration-300 focus:outline-none focus:border-gold ${
    invalid ? "border-[#e0897f]" : "border-ivory/25 hover:border-ivory/50"
  }`;

const primaryBtn =
  "inline-flex h-14 min-w-[15rem] items-center justify-center gap-4 bg-ivory px-8 text-sm tracking-[0.15em] text-ink transition-colors duration-500 hover:bg-gold disabled:cursor-not-allowed disabled:opacity-60";
const secondaryBtn =
  "inline-flex h-14 min-w-[15rem] items-center justify-center gap-4 border border-ivory/40 px-8 text-sm tracking-[0.15em] text-ivory transition-colors duration-500 hover:border-gold hover:text-gold disabled:opacity-60";
