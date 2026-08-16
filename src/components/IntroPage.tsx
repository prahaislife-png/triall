import { SiteChrome } from "@/components/SiteChrome";
import { t, type Locale } from "@/lib/copy";

export function IntroPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const isCs = locale === "cs";
  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto max-w-3xl px-5 py-32">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">{c.introTitle}</p>
        <h1 className="mt-4 font-serif text-5xl md:text-7xl">
          {isCs ? "Než uděláte první tah" : "Before you make the first move"}
        </h1>
        {isCs ? (
          <div className="mt-10 space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>
              Praha vás nesežere proto, že je zlá. Sežere vás proto, že je stará, krásná a
              extrémně dobrá v tom, aby vypadala jako hra, kterou už umíte. Umíte chodit. Umíte
              objednat pivo. Umíte dát kartu k terminálu. To nestačí.
            </p>
            <p>
              Turistická Praha je jiná šachovnice než ta, na které žijí lidi z Vinohrad, Holešovic
              nebo Smíchova. Figury vypadají stejně: tramvaj, hospodská tabule, most. Tahy jsou
              jiné. Tah, který na Starém Městě vypadá jako „centrum“, je často jen past na tempo —
              ztratíte odpoledne, chuť i koruny, a večer budete tvrdit, že město je přeceňované.
            </p>
            <p>
              Tahle kniha vás nenaučí milovat Prahu. Naučí vás číst pozici: kde je cena férové,
              kde je pohled z Letné cennější než fronta na hrad, kdy říct česky dvě věty, a kdy
              odejít z podniku, který existuje jen proto, že zítra přijede další autobus.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>
              Prague does not eat you because it is cruel. It eats you because it is old, beautiful,
              and extremely good at looking like a game you already know. You know how to walk. You
              know how to order a beer. You know how to tap a card. That is not enough.
            </p>
            <p>
              Tourist Prague is a different chessboard from the one people live on in Vinohrady,
              Holešovice, or Smíchov. The pieces look the same: a tram, a pub chalkboard, a bridge.
              The moves are not. A move that looks like “the centre” in the Old Town is often just a
              tempo trap — you lose an afternoon, your appetite, and your koruna, and by night you
              will say the city is overrated.
            </p>
            <p>
              This book will not teach you to love Prague. It will teach you to read the position:
              where a price is fair, why the view from Letná is worth more than the castle queue,
              when two Czech sentences change the table you are given, and when to leave a place
              that exists only because another bus arrives tomorrow.
            </p>
          </div>
        )}
      </article>
    </SiteChrome>
  );
}
