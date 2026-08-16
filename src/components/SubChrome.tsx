"use client";

import Link from "next/link";

export function SubChrome({
  locale,
  children,
}: {
  locale: "en" | "cs";
  children: React.ReactNode;
}) {
  const prefix = locale === "cs" ? "/cs" : "";
  return (
    <div className="mic">
      <div className="grid-bg" />
      <header className="hdr">
        <Link className="hdr__logo" href={prefix || "/"}>
          CHATA
        </Link>
        <div className="hdr__actions">
          <Link href={locale === "cs" ? "/" : "/cs/"} className="hdr__lang">
            {locale === "cs" ? "En" : "Cs"}
          </Link>
        </div>
      </header>
      <div className="subpage" style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
