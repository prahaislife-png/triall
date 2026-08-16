"use client";

import { useState } from "react";

export function SubscribeForm({
  locale,
  placeholder,
  send,
  fine,
}: {
  locale: string;
  placeholder: string;
  send: string;
  fine: string;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, locale }),
    });
    setStatus(res.ok ? "ok" : "err");
  }

  if (status === "ok") {
    return (
      <p className="font-serif text-2xl text-[var(--gold)]">
        {locale === "cs"
          ? "Hotovo. Otevřete ukázku — poslali jsme odkaz i do schránky (v demo režimu jen na webu)."
          : "Done. Open the sample — we also queued your email (in demo mode the chapter is on the site)."}{" "}
        <a className="underline" href={locale === "cs" ? "/cs/sample" : "/sample"}>
          →
        </a>
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          className="h-14 flex-1 border-b border-[var(--fg)] bg-transparent px-1 text-lg outline-none placeholder:text-[var(--muted)]"
        />
        <button
          type="submit"
          className="h-14 rounded-full bg-[var(--fg)] px-8 text-xs uppercase tracking-[0.24em] text-[var(--bg)]"
        >
          {send}
        </button>
      </div>
      <p className="mt-4 text-xs leading-5 text-[var(--muted)]">{fine}</p>
      {status === "err" ? (
        <p className="mt-2 text-sm text-red-300">Try again with a valid email.</p>
      ) : null}
    </form>
  );
}
