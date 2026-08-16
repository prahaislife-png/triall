"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Locale = "en" | "cs";

const MOVES = ["les", "oheň", "klíč", "houba", "rosa", "ticho", "dřevo", "neděle", "cesta", "kouř"];

const COORDS = [
  { t: "les", l: "8%", y: "12rem", r: "-6deg" },
  { t: "oheň", l: "72%", y: "28rem", r: "8deg" },
  { t: "klíč", l: "18%", y: "64rem", r: "4deg" },
  { t: "houba", l: "81%", y: "88rem", r: "-5deg" },
  { t: "rosa", l: "12%", y: "140rem", r: "7deg" },
  { t: "ticho", l: "64%", y: "168rem", r: "-8deg" },
  { t: "dřevo", l: "22%", y: "240rem", r: "3deg" },
  { t: "cesta", l: "78%", y: "310rem", r: "-4deg" },
  { t: "kouř", l: "40%", y: "380rem", r: "6deg" },
  { t: "neděle", l: "70%", y: "450rem", r: "-7deg" },
];

function copy(locale: Locale) {
  const cs = locale === "cs";
  return {
    edition: cs ? "Vydání 2026" : "2026 Edition",
    navIntro: cs ? "Úvod" : "Intro",
    navBook: cs ? "Kniha" : "The book",
    navAuthor: cs ? "Autor" : "About the Author",
    buy: cs ? "Koupit teď!" : "Buy it now!",
    price: cs ? "249 Kč" : "€9.99",
    kicker: cs ? "CHATA  Vydání 2026" : "CHATA  2026 Edition",
    line1: "CHA",
    line2: "TA",
    byLead: cs ? "Terénní kniha od " : "A field book by ",
    byName: "Marek Holub",
    metaBrand: "CHATA.",
    metaTheme: cs ? "Rituál odchodu z města" : "The ritual of leaving the city",
    metaPlace: cs ? "Šumava, CZ" : "Šumava, CZ",
    p1: cs
      ? "Většina lidí bere víkend jako zbytek týdne z kanceláře: bez správného klíče, bez správného pytle, s vírou, že odpočinek přijede sám, když auto ujede dost kilometrů."
      : "Most people treat the weekend as leftover hours from the office: without the right key, without the right bag, believing rest will arrive on its own if the car simply goes far enough.",
    p2a: cs ? "Chata má svou logiku, své pasti, tresty i odměny. Tahle kniha je návod, jak odejít z města " : "A cabin has its logic, its traps, its punishments and its rewards. This book is how to leave the city ",
    p2b: cs
      ? " a vrátit se s rezervou: s tichým ohněm, se stołem, který stačí, a se dny, které si vyberete vy — ne kalendář."
      : " and come back with margin: a quiet fire, a table that is enough, and days you choose — not the calendar.",
    bookMeta: cs ? "Kniha. Čeština a angličtina. 3 formáty. Jedna chata." : "The Book. Czech & English. 3 formats. One cabin.",
    formats: cs
      ? [
          ["Digitální pole (PDF)", "249 Kč"],
          ["Paperback", "399 Kč"],
          ["Hardcover", "549 Kč"],
          ["Audiokniha", "Brzy"],
        ]
      : [
          ["Digital field book (PDF)", "€9.99"],
          ["Paperback", "€15.99"],
          ["Hardcover", "€22.99"],
          ["Audiobook", "Soon"],
        ],
    buyAmazon: cs ? "Koupit digitální vydání" : "Buy the digital edition",
    note: cs ? "(*) Stažení ihned po zaplacení." : "(*) Instant download after payment.",
    claim: cs
      ? "Není to katalog chat.\nNení to další hygge deník.\nJe to kniha, která vás naučí,\njak Češi opravdu odcházejí."
      : "Not a cabin catalog.\nNot another hygge diary.\nA book that teaches you\nhow Czechs actually leave.",
    syn1: cs
      ? "V pátek večer naložíte auto, jako byste utíkali. V kufru je víc věcí, než unese stůl. V hlavě pořád město. Chata na to čeká — ne jako pohlednice, ale jako pravidla: voda, dřevo, tma, soused, který vás nechce bavit."
      : "Friday night you load the car as if you were fleeing. The trunk holds more than the table can take. The city is still in your head. The cabin is waiting — not as a postcard, but as a set of rules: water, wood, dark, a neighbor who does not want to entertain you.",
    syn2: cs
      ? "Marek Holub strávil dětství na Šumavě a dospělost v Praze. CHATA je terénní kniha o tom, jak znovu umět odejít: co balit, co vařit, kdy zatopit, kdy mlčet, a proč je neděle v lese dražší než sobota ve městě."
      : "Marek Holub spent a childhood in Šumava and an adulthood in Prague. CHATA is a field book on how to leave again: what to pack, what to cook, when to light the stove, when to be quiet, and why a Sunday in the woods is worth more than a Saturday in town.",
    chapter: cs ? "Přečtěte si 1. kapitolu zdarma" : "Read Chapter 1 for free",
    email: cs ? "Váš e-mail" : "Your email",
    send: cs ? "Odeslat" : "Send",
    consent: cs
      ? "(*) Přihlášením souhlasíte s občasnými novinkami o knize."
      : "(*) By subscribing, you agree to receive occasional updates about the book.",
    thanks: cs ? "Hotovo. Otevřete kapitolu." : "Done. Open the chapter.",
    authorH: cs ? "Autor" : "The Author",
    origin: cs ? "VOLARY, ČESKO. 1987" : "VOLARY, CZECHIA. 1987",
    bio: cs
      ? "Marek Holub vyrůstal mezi Prahou a chatou pod Boubínem. Pracoval v redakcích a v lese. Naučil se, že odpočinek není dovolená — je to řemeslo: voda, dřevo, stůl, a odvaha nenechat město rozhodovat o víkendu."
      : "Marek Holub grew up between Prague and a cabin under Boubín. He has worked in newsrooms and in the woods. He learned that rest is not a holiday — it is a craft: water, wood, a table, and the nerve to stop letting the city decide the weekend.",
    role: cs ? "Autor, CHATA" : "Author, CHATA",
    claimA: cs ? "Les, stůl i město sdílejí jednu pravdu:" : "Forest, table, and city share one truth:",
    claimB: cs ? "všechno se změní, když odejdete." : "everything changes when you leave.",
    follow: cs ? "Sledujte autora" : "Follow the author",
    langKicker: cs ? "Vyberte jazyk" : "Select your language",
    boxTitle: cs ? "Získejte výtisk CHATA" : "Get Your Copy Of CHATA",
    boxSub: cs ? "Digitální vydání ihned. Print připravíme." : "Digital edition instantly. Print when you are ready.",
    copy: `© ${new Date().getFullYear()} CHATA. ${cs ? "Všechna práva vyhrazena." : "All rights reserved."}`,
    credit: "Site",
  };
}

export function HomeExperience({ locale }: { locale: Locale }) {
  const c = copy(locale);
  const [loader, setLoader] = useState(true);
  const [move, setMove] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [buyOpen, setBuyOpen] = useState(false);
  const [zoom, setZoom] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dim, setDim] = useState(false);
  const date = useMemo(
    () =>
      new Date().toLocaleString(locale === "cs" ? "cs-CZ" : "en-GB", {
        dateStyle: "long",
        timeStyle: "short",
      }),
    [locale],
  );

  useEffect(() => {
    document.body.classList.add("editorial-body");
    return () => document.body.classList.remove("editorial-body");
  }, []);

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setMove(i);
      if (i > MOVES.length + 2) {
        window.clearInterval(id);
        setLoader(false);
      }
    }, 220);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setDim(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prefix = locale === "cs" ? "/cs" : "";

  return (
    <div className="mic">
      <div className="grid-bg" />

      {loader ? (
        <div className="loader">
          <div className="loader__grid" />
          {MOVES.map((word, i) => (
            <span
              key={word}
              className={"loader__move" + (move === i + 1 ? " is-in" : "")}
              style={
                {
                  "--x": `${(i % 5) * 8 - 16}rem`,
                  "--y": `${(i % 3) * 6 - 6}rem`,
                  "--r": `${(i % 2 === 0 ? -1 : 1) * (4 + i)}deg`,
                } as React.CSSProperties
              }
            >
              {word}
            </span>
          ))}
        </div>
      ) : null}

      <header className="hdr">
        <a className="hdr__logo" href={prefix || "/"}>
          CHATA
        </a>
        <span className="hdr__edition">{c.edition}</span>
        <nav className="hdr__nav">
          <a className="hdr__link" href="#intro">
            {c.navIntro}
          </a>
          <a className="hdr__link" href="#book">
            {c.navBook}
          </a>
          <a className="hdr__link" href="#author">
            {c.navAuthor}
          </a>
          <button className="hdr__lang" type="button" onClick={() => setLangOpen(true)}>
            {locale === "cs" ? "Cs" : "En"} ▾
          </button>
        </nav>
        <div className="hdr__actions">
          <button className="hdr__buy" type="button" onClick={() => setBuyOpen(true)}>
            {c.buy}
          </button>
          <span className="hdr__price">{c.price}</span>
        </div>
      </header>

      <section className="section hero" id="top">
        <p className="hero__kicker">{c.kicker}</p>
        <h1 className="hero__title">
          <span className="hero__title-line hero__title-line--1">{c.line1}</span>
          <span className="hero__title-line hero__title-line--2">{c.line2}</span>
        </h1>
        <img className="hero__object" src="/images/hero-mug.png" alt="Enamel mug" />
        <p className="hero__byline">
          <em>{c.byLead}</em>
          {c.byName}
        </p>
        <div className="hero__scroll" aria-hidden>
          {["S", "C", "R", "O", "l", "l"].map((ch, i) => (
            <span className="hero__scroll-letter" key={`${ch}-${i}`}>
              {ch}
            </span>
          ))}
          <div className="hero__mouse" />
        </div>
      </section>

      <div className="coords" aria-hidden>
        {COORDS.map((x) => (
          <span key={x.t + x.y} className="coord" style={{ left: x.l, top: x.y, transform: `rotate(${x.r})` }}>
            {x.t}
          </span>
        ))}
      </div>
      <img className="prop prop--key" src="/images/prop-key.png" alt="" />
      <img className="prop prop--mush" src="/images/prop-mushroom.png" alt="" />
      <img className="prop prop--pine" src="/images/prop-pinecone.png" alt="" />

      <section className="section intro" id="intro">
        <p className="intro__meta">
          <span className="intro__meta-brand">{c.metaBrand}</span>
          <span>{c.metaTheme}</span>
          <time className="intro__meta-date">{date}</time>
          <span className="intro__meta-place">{c.metaPlace}</span>
        </p>
        <div className="intro__manifesto">
          <p className={"intro__p" + (dim ? " is-dim" : "")}>{c.p1}</p>
          <p className="intro__p">
            {c.p2a}
            <img className="doodle" src="/images/doodle-walk.png" alt="" />
            <img className="doodle" src="/images/doodle-pine.png" alt="" />
            <img className="doodle" src="/images/doodle-kettle.png" alt="" />
            {c.p2b}
            <img className="doodle" src="/images/doodle-mushroom.png" alt="" />
            <img className="doodle" src="/images/doodle-bike.png" alt="" />
          </p>
        </div>
      </section>

      <section className="section book" id="book">
        <p className="book__meta">
          <b>{locale === "cs" ? "Kniha" : "The Book"}</b> {c.bookMeta.replace(/^[^.]+\.\s/, "")}
        </p>
        <div className="book__slider">
          {[
            ["/images/cover-chata.png", "cover"],
            ["/images/cover-in-hands.png", "hands"],
            ["/images/book-interior.png", "inside"],
          ].map(([src, key]) => (
            <img
              key={key}
              className={"book__slide" + (key === "cover" ? " book__slide--cover" : "")}
              src={src}
              alt=""
              onClick={() => setZoom(src)}
            />
          ))}
        </div>
        <div className="book__layout">
          <div>
            <div className="book__pricing">
              <div className="book__pricing-h">
                <span>{locale === "cs" ? "Formáty" : "Formats"}</span>
                <span>{locale === "cs" ? "Cena" : "Price (EUR / Kč)"}</span>
              </div>
              {c.formats.map(([n, p]) => (
                <div className="book__row" key={n}>
                  <span>{n}</span>
                  <span>{p}</span>
                </div>
              ))}
              <button className="book__buy" type="button" onClick={() => setBuyOpen(true)}>
                {c.buyAmazon}
              </button>
            </div>
            <p className="book__note">{c.note}</p>
          </div>
          <div>
            <p className="book__claim" style={{ whiteSpace: "pre-line" }}>
              {c.claim}
            </p>
            <div className="book__syn">
              <p>{c.syn1}</p>
              <p>
                <em>{c.syn2}</em>
              </p>
            </div>
            <p className="book__cta">{c.chapter}</p>
            {sent ? (
              <p className="book__note">
                {c.thanks}{" "}
                <a href={`${prefix}/sample/`} style={{ textDecoration: "underline" }}>
                  →
                </a>
              </p>
            ) : (
              <form
                className="book__form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <input className="book__input" type="email" required placeholder={c.email} />
                <button className="book__send" type="submit">
                  {c.send}
                </button>
              </form>
            )}
            <p className="book__consent">{c.consent}</p>
          </div>
        </div>
      </section>

      <section className="section author" id="author">
        <img className="author__photo" src="/images/author-chata.png" alt={c.byName} />
        <h2 className="author__h">{c.authorH}</h2>
        <p className="author__origin">{c.origin}</p>
        <p className="author__bio">
          <em>{c.bio}</em>
        </p>
        <p className="author__name">{c.byName}</p>
        <p className="author__role">{c.role}</p>
        <div className="polaroids">
          {[
            ["/images/polaroid-cabin.png", csCap(locale, "Boubín", "The cabin, Boubín"), "2019"],
            ["/images/polaroid-fire.png", csCap(locale, "Kamna", "The stove"), "2021"],
            ["/images/polaroid-table.png", csCap(locale, "Nedělní stůl", "Sunday table"), "2022"],
            ["/images/polaroid-path.png", csCap(locale, "Po dešti", "After rain"), "2023"],
            ["/images/polaroid-kettle.png", csCap(locale, "Venkovní čaj", "Tea outside"), "2024"],
            ["/images/polaroid-bike.png", csCap(locale, "Kolo u stěny", "Bike by the wall"), "2018"],
          ].map(([src, cap, year]) => (
            <figure className="polaroid" key={src}>
              <img src={src} alt="" />
              <figcaption>
                {cap}
                <strong>{year}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section claim">
        <p className="claim__a">{c.claimA}</p>
        <p className="claim__b">{c.claimB}</p>
      </section>

      <section className="section strip" aria-hidden>
        <img src="/images/strip-forest.png" alt="" />
      </section>

      <footer className="ftr" id="footer">
        <div>
          <p className="ftr__brand">CHATA.</p>
          <p>
            <a href="#book">{c.navBook}</a>
          </p>
          <p>
            <a href="#author">{c.navAuthor}</a>
          </p>
          <p>
            <button type="button" onClick={() => setBuyOpen(true)}>
              {c.buy}
            </button>
          </p>
        </div>
        <div>
          <p>{c.copy}</p>
          <p>
            {c.credit}{" "}
            <a href={`${prefix}/how-to-sell/`}>{locale === "cs" ? "jak prodávat" : "how to sell"}</a>
          </p>
        </div>
        <div>
          <p>{c.follow}</p>
          <p>
            <a href={`${prefix}/privacy/`}>{locale === "cs" ? "Soukromí" : "Privacy"}</a>
          </p>
        </div>
      </footer>

      <div className="compass" aria-hidden>
        <span className="n">N</span>
        <div className="compass__line">
          <div className="compass__fill" style={{ transform: `scaleY(${progress})` }} />
        </div>
        <span className="s">S</span>
      </div>

      <div className="lang" hidden={!langOpen}>
        <div className="lang__inner">
          <img className="lang__bill" src="/images/prop-key.png" alt="" />
          <p className="lang__kicker">{c.langKicker}</p>
          <ul className="lang__list">
            <li>
              <Link className={locale === "en" ? "is-on" : "is-ghost"} href="/">
                English
              </Link>
            </li>
            <li>
              <Link className={locale === "cs" ? "is-on" : "is-ghost"} href="/cs/">
                Česky
              </Link>
            </li>
            <li>
              <button className="is-ghost" type="button" onClick={() => setLangOpen(false)}>
                {locale === "cs" ? "Zavřít" : "Close"}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="box" hidden={!buyOpen}>
        <button className="box__back" aria-label="Close" type="button" onClick={() => setBuyOpen(false)} />
        <div className="box__card">
          <button className="box__x" type="button" onClick={() => setBuyOpen(false)}>
            ×
          </button>
          <h2>{c.boxTitle}</h2>
          <p style={{ fontStyle: "italic", marginTop: "1rem" }}>{c.boxSub}</p>
          <h3>{locale === "cs" ? "Digitální vydání" : "Digital edition"}</h3>
          <p>
            {c.price} · PDF
            <br />
            {locale === "cs"
              ? "Platební odkaz doplníte v NEXT_PUBLIC_PAYMENT_LINK. Zatím si přečtěte ukázku a celou knihu na /playbook/."
              : "Add a Stripe or Gumroad link in NEXT_PUBLIC_PAYMENT_LINK. For now read the sample and the full book at /playbook/."}
          </p>
          <p style={{ marginTop: "2rem" }}>
            <a href={`${prefix}/sample/`} style={{ textDecoration: "underline" }}>
              {locale === "cs" ? "Číst kapitolu 1" : "Read chapter 1"}
            </a>
          </p>
        </div>
      </div>

      <div className="zoom" hidden={!zoom} onClick={() => setZoom(null)}>
        {zoom ? <img src={zoom} alt="" /> : null}
      </div>
    </div>
  );
}

function csCap(locale: Locale, cs: string, en: string) {
  return locale === "cs" ? cs : en;
}
