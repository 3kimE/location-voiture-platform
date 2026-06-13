"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";

export function LoginOtpClient() {
  const t = useTranslations("Login");
  const router = useRouter();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState(["", "", "", "", "", ""]);

  function setDigit(i: number, v: string) {
    if (!/^\d?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
  }

  return (
    <div className="mx-auto mt-10 max-w-md">
      <div className="card p-8">
        <h1 className="font-display text-2xl font-bold text-white">{t("title")}</h1>
        <p className="mt-1 text-sm text-slate-400">{t("subtitle")}</p>

        {step === "phone" ? (
          <div className="mt-6">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase text-slate-400">{t("phone")}</span>
              <div className="flex gap-2">
                <span className="flex h-[46px] items-center rounded-xl border border-white/15 px-3 text-sm text-slate-400">+212</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="input" placeholder="6 00 00 00 00" />
              </div>
            </label>
            <button onClick={() => phone.length >= 6 && setStep("otp")} disabled={phone.length < 6} className="btn-primary mt-4 w-full disabled:opacity-40">
              {t("getCode")}
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <p className="mb-3 text-sm text-slate-400">{t("codeSent", { phone })}</p>
            <div className="flex justify-between gap-2" dir="ltr">
              {code.map((digit, i) => (
                <input
                  key={i}
                  value={digit}
                  onChange={(e) => setDigit(i, e.target.value)}
                  maxLength={1}
                  inputMode="numeric"
                  className="h-12 w-12 rounded-xl border border-white/15 bg-white/[0.04] text-center text-lg font-bold text-white focus:border-brand-400 focus:outline-none"
                />
              ))}
            </div>
            <button onClick={() => router.push("/compte")} className="btn-primary mt-5 w-full">
              {t("login")}
            </button>
            <button onClick={() => setStep("phone")} className="mt-3 w-full text-center text-sm text-slate-500 hover:text-slate-300">
              {t("editNumber")}
            </button>
          </div>
        )}

        <button onClick={() => router.push("/")} className="mt-4 w-full text-center text-sm text-brand-300 hover:underline">
          {t("continueWithout")}
        </button>
      </div>
    </div>
  );
}
