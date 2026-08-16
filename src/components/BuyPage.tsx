import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { t, type Locale } from "@/lib/copy";
import { site } from "@/lib/site";

export function BuyPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const isCs = locale === "cs";
  const href = site.paymentLink || `${c.prefix}/sample`;

  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto max-w-3xl px-5 py-32">
        <h1 className="font-serif text-5xl md:text-6xl">{c.buyTitle}</h1>
        <p className="mt-6 text-lg leading-8 text-[var(--muted)]">{c.buyLead}</p>
        <div className="mt-12 space-y-6 border-t border-[var(--line)] pt-8">
          <div className="flex items-baseline justify-between font-serif text-3xl">
            <span>{isCs ? "Digitální playbook" : "Digital playbook"}</span>
            <span className="text-[var(--gold)]">{c.priceTag}</span>
          </div>
          <p className="text-[var(--muted)]">
            {isCs
              ? "PDF v angličtině, 48hodinový tahovník, mapy čtvrtí, věty, které mění cenu. Stažení po zaplacení."
              : "English PDF, 48-hour scoresheet, neighborhood maps, phrases that change the bill. Download after payment."}
          </p>
          <a
            href={href}
            className="inline-flex rounded-full bg-[var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.24em] text-[var(--bg)]"
          >
            {site.paymentLink
              ? isCs
                ? "Zaplatit kartou"
                : "Pay by card"
              : isCs
                ? "Platební odkaz ještě není — číst ukázku"
                : "Payment link not set yet — read the sample"}
          </a>
          <p className="text-sm text-[var(--muted)]">{c.vatNote}</p>
          {!site.paymentLink ? (
            <p className="text-sm text-[var(--gold)]">
              {isCs
                ? "Do .env.local doplňte NEXT_PUBLIC_PAYMENT_LINK (Stripe Payment Link nebo Lemon Squeezy). Návod je na stránce Co potřebujete k prodeji."
                : "Add NEXT_PUBLIC_PAYMENT_LINK in .env.local (Stripe Payment Link or Lemon Squeezy). See What you need to sell."}{" "}
              <Link className="underline" href={`${c.prefix}/how-to-sell`}>
                →
              </Link>
            </p>
          ) : null}
        </div>
      </article>
    </SiteChrome>
  );
}
