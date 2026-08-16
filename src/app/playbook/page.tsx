import { readFile } from "node:fs/promises";
import path from "node:path";

export default async function PlaybookPage() {
  const md = await readFile(
    path.join(process.cwd(), "content/prague-in-check.md"),
    "utf8",
  );

  return (
    <main className="min-h-full bg-[#f4efe6] px-6 py-16 text-[#1a1612] print:bg-white print:px-0 print:py-0">
      <article className="mx-auto max-w-2xl whitespace-pre-wrap font-serif text-lg leading-8">
        <p className="mb-10 text-xs uppercase tracking-[0.25em] text-[#7a6544] print:hidden">
          Print this page to PDF — this is the product file. Do not leave it public after you start
          selling; gate it or remove the route.
        </p>
        {md}
      </article>
    </main>
  );
}
