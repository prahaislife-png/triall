import { SiteChrome } from "@/components/SiteChrome";
import { type Locale } from "@/lib/copy";

export function SamplePage({ locale }: { locale: Locale }) {
  const isCs = locale === "cs";
  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto max-w-3xl px-5 py-32">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">
          {isCs ? "Kapitola 1" : "Chapter 1"}
        </p>
        <h1 className="mt-4 font-serif text-5xl md:text-6xl">
          {isCs ? "Špatná šachovnice" : "The wrong board"}
        </h1>
        {isCs ? (
          <div className="prose-sample mt-10 space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>
              První chyba není, že jste zaplatili 189 Kč za pivo na Staroměstském náměstí. První
              chyba je, že jste si mysleli, že hrajete stejnou hru jako člověk o dvě zastávky dál.
            </p>
            <p>
              Praha má dvě desky položené přes sebe. Na horní desce jsou věže, kočáry, muži v
              brnění, menu v pěti jazycích a úsměv, který vydrží přesně do chvíle, kdy položíte
              kartu. Na spodní desce je tramvaj 22, obědové menu do 15:00, pekárna, kde se ještě
              ve 16:00 krájí chleba, a účet, který vypadá jako číslo, ne jako trest.
            </p>
            <p>
              Turisté prohrávají, protože hrají jen horní desku. Dávají tempo (čas) za figurky,
              které nevytvářejí tlak: další kostel, další most z toho samého úhlu, další „tradiční
              česká restaurace“, která tradiční není od chvíle, kdy se naučila tisknout anglické
              jídelní lístky lesklým inkoustem.
            </p>
            <p>
              Pravidlo první: <em className="text-[var(--fg)]">cena je informace</em>. Když pivo
              stojí víc než teplý oběd o tři ulice dál, neplatíte za chmel. Platíte za to, že vás
              město nemusí přesvědčovat. Jste už v pasti tempa.
            </p>
            <p>
              Pravidlo druhé: <em className="text-[var(--fg)]">fronta je také cena</em>. Hodina
              před Pražským hradem není zdarma, i když vstup na nádvoří je. Zaplatili jste
              nejvzácnější figurkou, kterou máte — odpoledním světlem. Letná, Riegrovy sady a
              náplavka dávají stejný hrad, jen z pozice, kde ještě dýcháte.
            </p>
            <p>
              Pravidlo třetí: <em className="text-[var(--fg)]">jazyk je zahájení</em>. Nemusíte
              mluvit česky. Dvě věty stačí. Dobrý den. Prosím si… Děkuju. Ne proto, že by vás
              Pražané odměňovali za výkon. Protože signalizujete: nejsem jen další figura, která
              zmizí za 45 minut. Někdy dostanete jiný stůl. Někdy jen lidský pohled. To už je
              lepší partie.
            </p>
            <p className="font-serif text-2xl text-[var(--fg)]">
              Zbytek knihy je tahovník: čtvrti jako figury, peníze jako tempo, jídlo jako střed
              desky, a 48 hodin, které se dají hrát bez hanby.
            </p>
          </div>
        ) : (
          <div className="mt-10 space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>
              The first mistake is not that you paid 189 Kč for a beer on Old Town Square. The first
              mistake is thinking you are playing the same game as the person two tram stops away.
            </p>
            <p>
              Prague has two boards stacked on top of each other. On the upper board: towers,
              carriages, men in armour, menus in five languages, and a smile that lasts exactly until
              you put down a card. On the lower board: tram 22, a lunch menu until 15:00, a bakery
              still slicing bread at 16:00, and a bill that looks like a number, not a punishment.
            </p>
            <p>
              Visitors lose because they play only the upper board. They give away tempo (time) for
              pieces that create no pressure: another church, another angle of the same bridge,
              another “traditional Czech restaurant” that stopped being traditional the day it
              learned to print English menus in glossy ink.
            </p>
            <p>
              Rule one: <em className="text-[var(--fg)]">price is information</em>. When a beer
              costs more than a hot lunch three streets over, you are not paying for hops. You are
              paying for a city that does not have to persuade you. You are already in a tempo trap.
            </p>
            <p>
              Rule two: <em className="text-[var(--fg)]">a queue is also a price</em>. An hour
              outside Prague Castle is not free even when the courtyards are. You spent the rarest
              piece you own — afternoon light. Letná, Riegrovy sady, and the riverbank give you the
              same castle from a position where you can still breathe.
            </p>
            <p>
              Rule three: <em className="text-[var(--fg)]">language is an opening</em>. You do not
              need to speak Czech. Two sentences are enough. Dobrý den. Prosím si… Děkuju. Not
              because Prague rewards a performance. Because you signal: I am not only a piece that
              vanishes in 45 minutes. Sometimes you get a different table. Sometimes you only get a
              human look. That is already a better game.
            </p>
            <p className="font-serif text-2xl text-[var(--fg)]">
              The rest of the book is a scoresheet: neighborhoods as pieces, money as tempo, food as
              the centre of the board, and 48 hours you can play without shame.
            </p>
          </div>
        )}
      </article>
    </SiteChrome>
  );
}
