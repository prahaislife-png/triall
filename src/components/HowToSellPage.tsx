import { SiteChrome } from "@/components/SiteChrome";
import { type Locale } from "@/lib/copy";

export function HowToSellPage({ locale }: { locale: Locale }) {
  const isCs = locale === "cs";
  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto max-w-3xl px-5 py-32">
        <h1 className="font-serif text-5xl md:text-6xl">
          {isCs ? "Co je potřeba, abyste na tom vydělali" : "What you need to actually make money"}
        </h1>
        <p className="mt-6 text-lg leading-8 text-[var(--muted)]">
          {isCs
            ? "moneyincheck.org je prodejní stránka knihy: silný příběh, krásný web, Amazon jako pokladna. Vy máte totéž — jen produkt je digitální průvodce Prahou, který už je v tomhle repu napsaný. Web nestačí. Potřebujete právní základ, platby a dopravu souboru."
            : "moneyincheck.org is a book sales page: a strong story, a beautiful site, Amazon as the till. You have the same shape — except the product is a digital Prague playbook already written in this repo. The website is not enough. You need a legal base, payments, and file delivery."}
        </p>
        <ol className="mt-12 list-decimal space-y-8 pl-6 text-lg leading-8 text-[var(--muted)]">
          <li>
            <strong className="text-[var(--fg)]">
              {isCs ? "Produkt (hotovo v tomto projektu)" : "Product (done in this repo)"}
            </strong>
            <br />
            {isCs
              ? "Playbook v content/prague-in-check.md, ukázková kapitola, obálka, landing v EN/CS. Exportujte PDF (tisk z prohlížeče nebo pandoc)."
              : "Playbook in content/prague-in-check.md, sample chapter, cover art, EN/CS landing. Export a PDF (browser print or pandoc)."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">
              {isCs ? "Doména a hosting" : "Domain and hosting"}
            </strong>
            <br />
            {isCs
              ? "Koupit pragueincheck.cz nebo podobné (cz.nic). Nasadit na Vercel. Nastavit NEXT_PUBLIC_SITE_URL."
              : "Buy pragueincheck.cz or similar. Deploy to Vercel. Set NEXT_PUBLIC_SITE_URL."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">
              {isCs ? "Kdo smí prodávat" : "Who is allowed to sell"}
            </strong>
            <br />
            {isCs
              ? "V Česku: živnost (IČO), často volná živnost „Výroba, obchod a služby“. E-shop musí mít identitu prodávajícího, IČO, sídlo, e-mail. Nad obratem řešte DPH. Tohle není právní rada — ověřte u účetního."
              : "In Czechia: a trade license (IČO). An online shop must show seller identity, IČO, address, email. VAT depends on turnover. This is not legal advice — confirm with an accountant."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">{isCs ? "Platby" : "Payments"}</strong>
            <br />
            {isCs
              ? "Nejjednodušší: Stripe Payment Link nebo Lemon Squeezy (řeší DPH v EU). Vložte URL do NEXT_PUBLIC_PAYMENT_LINK. Po platbě automaticky pošlete PDF (Gumroad/Lemon to umí sami)."
              : "Simplest: Stripe Payment Link or Lemon Squeezy (handles EU VAT). Put the URL in NEXT_PUBLIC_PAYMENT_LINK. After payment, email the PDF (Gumroad/Lemon do this for you)."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">
              {isCs ? "Dodání souboru" : "File delivery"}
            </strong>
            <br />
            {isCs
              ? "Nedávejte plné PDF do /public. Prodávejte přes Gumroad/Lemon, nebo Stripe + e-mail se souborem. Ukázka může zůstat na webu."
              : "Do not put the full PDF in /public. Sell via Gumroad/Lemon, or Stripe + email with the file. The sample can stay on the site."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">{isCs ? "E-mail" : "Email"}</strong>
            <br />
            {isCs
              ? "Resend nebo Buttondown na kapitolu 1. API /api/subscribe teď jen ukládá e-maily do data/subscribers.json — pro ostrý provoz napojte poskytovatele."
              : "Resend or Buttondown for chapter 1. /api/subscribe currently appends emails to data/subscribers.json — wire a provider for production."}
          </li>
          <li>
            <strong className="text-[var(--fg)]">
              {isCs ? "Proč zrovna Praha (a kdo platí)" : "Why Prague (and who pays)"}
            </strong>
            <br />
            {isCs
              ? "Češi málokdy koupí další průvodce vlastní metropole. Platí: 1) turisté a expati (angličtina, €9.99), 2) Češi jako dárek hostům, 3) později print na Amazon. Reklama: Instagram Reels z mostu, Google Ads na „prague hidden gems“, Airbnb hosté. Marže digitálu je skoro 100 %."
              : "Czechs rarely buy another guide to their own capital. Buyers are: 1) tourists and expats (English, €9.99), 2) Czechs gifting it to guests, 3) later print on Amazon. Ads: Instagram Reels from the bridge, Google Ads for “prague hidden gems”, Airbnb hosts. Digital margin is nearly 100%."}
          </li>
        </ol>
      </article>
    </SiteChrome>
  );
}
