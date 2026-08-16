export const site = {
  name: "Prague in Check",
  nameCs: "Praha v šachu",
  tagline: "The Invisible Rules of the City",
  taglineCs: "Neviditelná pravidla města",
  edition: "2026 Edition",
  editionCs: "Vydání 2026",
  cityLine: "Prague, Czechia",
  brand: "Praha is Life",
  author: "Lenka V.",
  authorFull: "Lenka Vávrová",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@pragueincheck.cz",
  priceCzk: 249,
  priceEur: "9.99",
  pricePaperbackCzk: 399,
  priceHardcoverCzk: 549,
  paymentLink: process.env.NEXT_PUBLIC_PAYMENT_LINK || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://pragueincheck.cz",
};

export const chessLine =
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O a6 a4 h6 Re1 O-O h3 a5 Nbd2 Be6 Bb5 Na7 d4 ed4 cd4 Bb4 Bd3 d5 e5 Nd7 Re2 c5 Nf1 cd4 Bc2 Nc5 Nd4 Nc6 Ng3 Nd4 Qd4 f5 ef6 Qf6 Be3 Qd4 Bd4 Bd7 Rd1 Rae8 Re8 Be8 b3 b5 ab5 Bb5 Be3 Bc6 Nf5 Ne4 Nd4";
