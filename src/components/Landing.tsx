import Image from "next/image";
import Link from "next/link";
import { ChessTicker } from "@/components/ChessTicker";
import { SiteChrome } from "@/components/SiteChrome";
import { SubscribeForm } from "@/components/SubscribeForm";
import { t, type Locale } from "@/lib/copy";
import { site } from "@/lib/site";

export function Landing({ locale }: { locale: Locale }) {
  const c = t(locale);

  return (
    <SiteChrome locale={locale}>
      <section className="relative min-h-[100svh] overflow-hidden">
        <ChessTicker />
        <div className="absolute inset-0 grain opacity-30 mix-blend-overlay" />
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-between px-5 pb-10 pt-28">
          <p className="text-center text-xs uppercase tracking-[0.35em] text-[var(--gold)]">
            {c.heroKicker} {c.heroEdition}
          </p>
          <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-[var(--muted)]">
                {locale === "cs" ? "Neviditelná pravidla bohatství města" : "The Invisible Rules of Wealth in a City"}
              </p>
              <h1 className="mt-4 font-serif text-[14vw] leading-[0.85] tracking-tight md:text-8xl">
                {c.heroTitle}
              </h1>
            </div>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-sm">
              <Image
                src="/images/cover-prague-in-check.png"
                alt={`${site.name} cover`}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 90vw, 380px"
              />
            </div>
          </div>
          <div className="flex items-end justify-between gap-6">
            <p className="font-serif text-xl italic text-[var(--muted)]">
              {c.heroBy} {site.authorFull}
            </p>
            <p className="text-[10px] uppercase tracking-[0.5em] text-[var(--gold)]">{c.scroll}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] px-5 py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[var(--gold)]">
            N · {locale === "cs" ? "J" : "S"}
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{c.masthead}</p>
          <p className="mt-10 font-serif text-3xl leading-snug md:text-4xl">{c.manifesto}</p>
          <p className="mt-8 text-lg leading-8 text-[var(--muted)]">{c.manifesto2}</p>
        </div>
      </section>

      <section id="book" className="border-t border-[var(--line)] px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">{c.bookLabel}</p>
          <h2 className="mt-3 font-serif text-4xl md:text-6xl">{c.bookMeta}</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Image
              src="/images/cover-in-hand.png"
              alt="Book in hand on Charles Bridge"
              width={800}
              height={1000}
              className="h-80 w-full object-cover"
            />
            <Image
              src="/images/interior-spread.png"
              alt="Interior spread"
              width={800}
              height={600}
              className="h-80 w-full object-cover"
            />
            <Image
              src="/images/hero-knight.png"
              alt="Chess knight on Prague cobblestones"
              width={800}
              height={600}
              className="h-80 w-full object-cover"
            />
          </div>
          <div className="mt-16 overflow-hidden border-t border-[var(--line)]">
            <div className="grid grid-cols-[1fr_auto] gap-4 py-4 text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
              <span>{c.formatsTitle}</span>
              <span>{locale === "cs" ? "Cena" : "Price"}</span>
            </div>
            {c.formats.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-[1fr_auto] gap-4 border-t border-[var(--line)] py-5 font-serif text-2xl"
              >
                <span>{row.name}</span>
                <span className="text-[var(--gold)]">{row.price}</span>
              </div>
            ))}
          </div>
          <Link
            href={`${c.prefix}/buy`}
            className="mt-10 inline-flex rounded-full bg-[var(--gold)] px-8 py-4 text-xs uppercase tracking-[0.24em] text-[var(--bg)]"
          >
            {c.buyCta}
          </Link>
        </div>
      </section>

      <section className="border-t border-[var(--line)] px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          <h2 className="whitespace-pre-line font-serif text-4xl leading-tight md:text-5xl">
            {c.notTextbook}
          </h2>
          <div className="space-y-6 text-lg leading-8 text-[var(--muted)]">
            <p>{c.storyP1}</p>
            <p>{c.storyP2}</p>
            <Link href={`${c.prefix}/intro`} className="inline-block text-[var(--gold)]">
              {c.introTitle} →
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] px-5 py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl md:text-5xl">{c.chapterTitle}</h2>
          <div className="mt-10">
            <SubscribeForm
              locale={locale}
              placeholder={c.emailPlaceholder}
              send={c.send}
              fine={c.emailFine}
            />
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] px-5 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[3/4] w-full max-w-md">
            <Image
              src="/images/author-portrait.png"
              alt={site.authorFull}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 420px"
            />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">{c.authorTitle}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              {c.authorPlace}
            </p>
            <h2 className="mt-6 font-serif text-5xl">{site.authorFull}</h2>
            <p className="mt-8 text-lg leading-8 text-[var(--muted)]">{c.authorBio}</p>
            <p className="mt-6 font-serif text-2xl italic">{c.authorClose}</p>
            <p className="mt-10 font-serif text-xl">{site.authorFull}</p>
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--gold)]">{site.brand}</p>
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--line)] px-5 py-28 text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">{c.chessTruth}</p>
        <p className="mx-auto mt-6 max-w-3xl font-serif text-4xl md:text-6xl">{c.chessTruth2}</p>
        <p className="mt-10 font-serif text-2xl">{c.heroTitle}.</p>
      </section>
    </SiteChrome>
  );
}
