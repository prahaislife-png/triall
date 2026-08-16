# Prague in Check

A sales site in the spirit of [moneyincheck.org](https://moneyincheck.org/): cinematic landing page, sample chapter, author, buy page — selling a **digital Prague playbook** you can actually fulfill.

## What this is

moneyincheck.org sells a finance novel with a chess metaphor. This project sells **Prague in Check / Praha v šachu**: the invisible rules of money, walking, food, and time in Prague. Buyers are mostly **tourists and expats** (they pay). Czechs buy it as a **gift for guests**.

Product files:

- `content/prague-in-check.md` — full playbook (export to PDF via `/playbook` → Print)
- `/sample` — free chapter 1
- `/public/images/` — cover and campaign photos
- English + Czech storefront

## What you still need to make money

The website alone does not collect money. You still need:

1. **A legal seller** — in Czechia typically a živnost / IČO, plus identity on the site (see `/how-to-sell`).
2. **Payments** — Stripe Payment Link, Lemon Squeezy, or Gumroad. Paste the URL into `NEXT_PUBLIC_PAYMENT_LINK`.
3. **File delivery** — do not keep `/playbook` public after launch. Gumroad/Lemon email the PDF for you.
4. **A domain** — e.g. `pragueincheck.cz`, pointed at Vercel.
5. **Email** — optional; `/api/subscribe` currently appends to `data/subscribers.jsonl`.
6. **Ads** — Instagram/TikTok from the bridge, Google for “prague hidden gems”, Airbnb welcome book.

Put your real name in `src/lib/site.ts` (author is a placeholder).

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Czech: `/cs`.

## Deploy

Connect the repo to Vercel. Set env vars from `.env.example`. After payment works, delete or password-protect `/playbook`.
