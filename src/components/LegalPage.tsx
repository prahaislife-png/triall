import { SiteChrome } from "@/components/SiteChrome";
import { type Locale } from "@/lib/copy";
import { site } from "@/lib/site";

export function LegalPage({
  locale,
  kind,
}: {
  locale: Locale;
  kind: "privacy" | "terms";
}) {
  const isCs = locale === "cs";
  const title =
    kind === "privacy"
      ? isCs
        ? "Ochrana osobních údajů"
        : "Privacy"
      : isCs
        ? "Obchodní podmínky"
        : "Terms of sale";

  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto max-w-3xl px-5 py-32">
        <h1 className="font-serif text-5xl">{title}</h1>
        <div className="mt-8 space-y-5 text-lg leading-8 text-[var(--muted)]">
          {kind === "privacy" ? (
            isCs ? (
              <>
                <p>
                  Správce: {site.brand}, kontakt {site.email}. Zpracováváme e-mail, který zadáte
                  kvůli ukázkové kapitole a občasnými novinkami. Právní základ: souhlas. Údaje
                  neprodáváme. Odhlášení: napište na {site.email}.
                </p>
                <p>
                  Platby zpracovává třetí strana (Stripe / Lemon Squeezy / Gumroad). My neukládáme
                  čísla karet. Před spuštěním doplňte IČO a adresu.
                </p>
              </>
            ) : (
              <>
                <p>
                  Controller: {site.brand}, {site.email}. We process the email you submit for the
                  sample chapter and occasional updates. Legal basis: consent. We do not sell your
                  data. Unsubscribe by writing to {site.email}.
                </p>
                <p>
                  Payments are handled by a third party (Stripe / Lemon Squeezy / Gumroad). We do
                  not store card numbers. Add your IČO and address before going live.
                </p>
              </>
            )
          ) : isCs ? (
            <>
              <p>
                Digitální playbook se doručí po zaplacení. Jde o digitální obsah. Jakmile stáhnete
                soubor, vzdáváte se práva odstoupit od smlouvy ve 14 dnech (občanský zákoník /
                směrnice o spotřebiteli), pokud to zaškrtnete u pokladny.
              </p>
              <p>
                Ceny jsou uvedeny v Kč / EUR. Reklamace obsahu: {site.email}. Toto je šablona —
                nechte ji zkontrolovat, než začnete inzerovat.
              </p>
            </>
          ) : (
            <>
              <p>
                The digital playbook is delivered after payment. This is digital content. Once you
                download the file, you waive the 14-day withdrawal right (EU consumer rules) if you
                tick the box at checkout.
              </p>
              <p>
                Prices are shown in CZK / EUR. Content complaints: {site.email}. This is a template
                — have it reviewed before you advertise.
              </p>
            </>
          )}
        </div>
      </article>
    </SiteChrome>
  );
}
