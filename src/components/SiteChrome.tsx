import Link from "next/link";
import { t, type Locale } from "@/lib/copy";
import { site } from "@/lib/site";

export function SiteChrome({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const c = t(locale);
  return (
    <div className="relative min-h-full flex flex-col">
      <header className="fixed inset-x-0 top-0 z-40 bg-[var(--bg)]/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 text-[11px] uppercase tracking-[0.28em] text-[var(--fg)]">
          <nav className="hidden gap-8 sm:flex">
            <Link href={`${c.prefix}/intro`}>{c.nav.intro}</Link>
            <Link href={`${c.prefix}#book`}>{c.nav.book}</Link>
            <Link href={`${c.prefix}/author`}>{c.nav.author}</Link>
          </nav>
          <Link href={c.prefix || "/"} className="font-serif text-lg tracking-normal normal-case">
            {isShort(locale)}
          </Link>
          <div className="flex items-center gap-6">
            <Link href={c.otherHref}>{c.otherLabel}</Link>
            <Link
              href={`${c.prefix}/buy`}
              className="rounded-full border border-[var(--fg)]/40 px-4 py-2 tracking-[0.18em]"
            >
              {c.buyNow} {c.priceTag}
            </Link>
          </div>
        </div>
      </header>
      {children}
      <footer className="mt-auto border-t border-[var(--line)] px-5 py-16 text-sm text-[var(--muted)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:justify-between">
          <div>
            <p className="font-serif text-3xl text-[var(--fg)]">{c.heroTitle}.</p>
            <ul className="mt-6 space-y-2 uppercase tracking-[0.2em] text-[11px]">
              <li>
                <Link href={`${c.prefix}#book`}>{c.nav.book}</Link>
              </li>
              <li>
                <Link href={`${c.prefix}/author`}>{c.nav.author}</Link>
              </li>
              <li>
                <Link href={`${c.prefix}/buy`}>{c.footerBuy}</Link>
              </li>
              <li>
                <Link href={`${c.prefix}/how-to-sell`}>{c.needed}</Link>
              </li>
            </ul>
          </div>
          <div className="max-w-sm space-y-4">
            <p>{c.copyright}</p>
            <p className="uppercase tracking-[0.2em] text-[11px]">
              <Link href={`${c.prefix}/privacy`}>{c.privacy}</Link>
              {" · "}
              <Link href={`${c.prefix}/terms`}>{c.terms}</Link>
              {" · "}
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function isShort(locale: Locale) {
  return locale === "cs" ? "P v Š" : "P in C";
}
