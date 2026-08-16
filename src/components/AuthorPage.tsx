import Image from "next/image";
import { SiteChrome } from "@/components/SiteChrome";
import { t, type Locale } from "@/lib/copy";
import { site } from "@/lib/site";

export function AuthorPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  return (
    <SiteChrome locale={locale}>
      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-32 md:grid-cols-2">
        <div className="relative aspect-[3/4]">
          <Image
            src="/images/author-portrait.png"
            alt={site.authorFull}
            fill
            className="object-cover"
            sizes="50vw"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[var(--gold)]">{c.authorTitle}</p>
          <h1 className="mt-4 font-serif text-6xl">{site.authorFull}</h1>
          <p className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
            {c.authorPlace}
          </p>
          <p className="mt-8 text-lg leading-8 text-[var(--muted)]">{c.authorBio}</p>
          <p className="mt-6 font-serif text-2xl italic">{c.authorClose}</p>
          <p className="mt-10 text-sm text-[var(--muted)]">
            {locale === "cs"
              ? "Jméno autorky je pracovní — přepište ho na svoje v souboru src/lib/site.ts, než spustíte reklamu."
              : "The author name is a placeholder — replace it with yours in src/lib/site.ts before you run ads."}
          </p>
        </div>
      </article>
    </SiteChrome>
  );
}
