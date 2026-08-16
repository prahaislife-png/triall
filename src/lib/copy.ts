import { site } from "./site";

export type Locale = "en" | "cs";

export function t(locale: Locale) {
  const isCs = locale === "cs";
  const prefix = isCs ? "/cs" : "";

  return {
    locale,
    prefix,
    otherLocale: isCs ? "en" : "cs",
    otherLabel: isCs ? "En" : "Česky",
    otherHref: isCs ? "/" : "/cs",
    htmlLang: isCs ? "cs" : "en",
    nav: {
      intro: isCs ? "Úvod" : "Intro",
      book: isCs ? "Kniha" : "The book",
      author: isCs ? "Autorka" : "About the Author",
    },
    buyNow: isCs ? "Koupit teď" : "Buy it now!",
    priceTag: isCs ? `${site.priceCzk} Kč` : `€${site.priceEur}`,
    heroKicker: isCs ? site.nameCs : site.name,
    heroEdition: isCs ? site.editionCs : site.edition,
    heroTitle: isCs ? "Praha v šachu" : "Prague in Check",
    heroBy: isCs ? "Průvodce od" : "A playbook by",
    scroll: isCs ? "S c r o l l" : "S c r o l l",
    masthead: isCs
      ? "Praha v šachu. Pravidla města. Praha, Česká republika."
      : "Prague in Check. The rules of the city. Prague, Czechia.",
    manifesto: isCs
      ? "Většina lidí přijede do Prahy, jako by si sedali k šachovnici poprvé: neznají pravidla, nepoznají, které figury opravdu táhnou, a věří, že stačí jít tam, kam ukazuje dav."
      : "Most people arrive in Prague as if they were sitting down at a chessboard for the first time: they do not know the rules, they cannot tell which pieces actually matter, and they believe the crowd will be enough to stay in the game.",
    manifesto2: isCs
      ? "Město má svou logiku, své pasti, tresty i odměny. Praha v šachu je hra naučená zevnitř — a pozvánka zjistit, že svoboda tady není o tom mít víc, ale o tom žít s rezervou: jíst tam, kde se opravdu vaří, platit férovou cenu a umět si vybrat den, který chcete, bez strachu, že vás město obehrálo."
      : "The city has its own logic, its traps, its punishments, and its rewards. Prague in Check is a game learned from the inside — and an invitation to discover that freedom here is not about having more, but about living with margin: eating where food is actually cooked, paying a fair price, and choosing the day you want without fear that the city played you.",
    bookLabel: isCs ? "Kniha" : "The Book",
    bookMeta: isCs
      ? "Čeština a angličtina. 3 formáty. Jedna hra."
      : "Czech and English. 3 formats. One game.",
    formatsTitle: isCs ? "Formáty" : "Formats",
    formats: [
      {
        name: isCs ? "Digitální playbook (PDF + mapy)" : "Digital playbook (PDF + maps)",
        price: isCs ? `${site.priceCzk} Kč` : `€${site.priceEur}`,
      },
      {
        name: isCs ? "Paperback (brzy / print on demand)" : "Paperback (soon / print on demand)",
        price: isCs ? `${site.pricePaperbackCzk} Kč` : "€15.99",
      },
      {
        name: isCs ? "Hardcover" : "Hardcover",
        price: isCs ? `${site.priceHardcoverCzk} Kč` : "€22.99",
      },
      {
        name: isCs ? "Audiokniha" : "Audiobook",
        price: isCs ? "Brzy" : "Soon",
      },
    ],
    buyCta: isCs ? "Koupit digitální vydání" : "Buy the digital edition",
    notTextbook: isCs
      ? "Není to katalog restaurací.\nNení to další seznam „top 10“.\nJe to příběh, který vás naučí,\njak Praha opravdu hraje."
      : "Not a restaurant list.\nNot another top-10 roundup.\nA story that teaches you\nhow Prague actually plays.",
    storyP1: isCs
      ? "Přijíždíte s kufrem, mapou v telefonu a pocitem, že vstupujete do města, které už viděli všichni. Hrad, most, pivo. Fronta. Účet, který bolí víc, než by měl. A ten zvláštní pocit, že jste byli ve městě, ale ne v Praze."
      : "You arrive with a suitcase, a map in your phone, and the feeling that you are entering a city everyone has already seen. Castle, bridge, beer. A queue. A bill that hurts more than it should. And the odd sense that you were in the city, but not in Prague.",
    storyP2: isCs
      ? "Praha, stejně jako šachy, má neviditelná pravidla: nevyhrává ten, kdo se pohybuje nejrychleji nebo fotí nejvíc, ale ten, kdo pochopí pozici, než udělá další tah. Tento playbook je o penězích, chuti, čase a důstojnosti. Není to manuál. Je to partie, kterou můžete hrát za víkend — a pak celý život, pokud tady zůstanete."
      : "Prague, like chess, has invisible rules: the winner is not the one who moves fastest or photographs the most, but the one who understands the position before making the next move. This playbook is about money, taste, time, and dignity. It is not a manual. It is a game you can play in a weekend — and for a lifetime, if you stay.",
    chapterTitle: isCs
      ? "Přečtěte si 1. kapitolu zdarma"
      : "Read Chapter 1 for free",
    emailPlaceholder: isCs ? "Váš e-mail" : "Your email",
    send: isCs ? "Odeslat" : "Send",
    emailFine: isCs
      ? "(*) Přihlášením souhlasíte s občasnými novinkami o knize. Kapitolu pošleme hned."
      : "(*) By subscribing, you agree to receive occasional updates about the book. Chapter 1 arrives immediately.",
    authorTitle: isCs ? "Autorka" : "The Author",
    authorPlace: isCs ? "PRAHA, ČESKO. 1984" : "PRAGUE, CZECHIA. 1984",
    authorBio: isCs
      ? "Lenka Vávrová vyrostla mezi Vinohrady a Žižkovem, roky vodila kamarády z ciziny městem a sledovala, jak stejné ulice jedněm dají víkend, na který nezapomenou — a druhým účet, hanbu a pocit, že „Praha je drahá a plná turistů“. Pracovala v kavárnách, v cestovním ruchu i v produkci. Zjistila, že rozdíl není ve štěstí. Je v pravidlech, která nikdo nenapíše na ceduli u mostu."
      : "Lenka Vávrová grew up between Vinohrady and Žižkov, spent years walking friends from abroad through the city, and watched the same streets give some people a weekend they never forget — and others a bill, a bruise of embarrassment, and the idea that “Prague is expensive and full of tourists.” She has worked in cafés, in tourism, and in production. She learned the difference is not luck. It is rules nobody writes on a sign by the bridge.",
    authorClose: isCs
      ? "Tato kniha je tahovník, který by chtěla dát každému, kdo sem přijede s otevřenou peněženkou a zavřenýma očima."
      : "This book is the scoresheet she wanted to hand every person who arrives with an open wallet and closed eyes.",
    chessTruth: isCs
      ? "Šachy, život i Praha sdílejí jednu pravdu:"
      : "Chess, life, and Prague share one truth:",
    chessTruth2: isCs
      ? "všechno se změní, když pochopíte pravidla."
      : "everything changes when you understand the rules.",
    footerBuy: isCs ? "Koupit teď" : "Buy Now",
    copyright: `© ${new Date().getFullYear()} ${site.brand}. ${isCs ? "Všechna práva vyhrazena." : "All rights reserved."}`,
    needed: isCs ? "Co potřebujete k prodeji" : "What you need to sell",
    privacy: isCs ? "Soukromí" : "Privacy",
    terms: isCs ? "Obchodní podmínky" : "Terms",
    sample: isCs ? "Ukázka" : "Sample",
    buyTitle: isCs ? "Získejte Praha v šachu" : "Get Your Copy Of Prague In Check",
    buyLead: isCs
      ? "Digitální vydání stáhnete ihned po zaplacení. Paperback připravíme na Amazon KDP, až budete chtít tisk."
      : "The digital edition downloads right after payment. Paperback can go to Amazon KDP when you want print.",
    vatNote: isCs
      ? "Ceny včetně DPH, pokud jste plátce. Digitální obsah: vzdáváte se 14denního odstoupení po stažení."
      : "Prices include VAT where applicable. Digital goods: you waive the 14-day withdrawal after download.",
    introTitle: isCs ? "Úvod" : "Intro",
  };
}
