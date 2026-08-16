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
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("ok");
  }

  if (status === "ok") {
    const href = locale === "cs" ? "/cs/sample/" : "/sample/";
    return (
      <p className="font-serif text-2xl text-[var(--gold)]">
        {locale === "cs"
          ? "Hotovo. Otevřete 1. kapitolu."
          : "Done. Open chapter 1."}{" "}
        <a className="underline" href={href}>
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
    </form>
  );
}
