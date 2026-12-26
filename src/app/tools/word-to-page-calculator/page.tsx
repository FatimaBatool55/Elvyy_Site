import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import WordToPageCalculator from "@/components/tools/WordToPageCalculator";
import { getTool } from "@/lib/tools";

const title = "Word Count to Page Count Calculator, Free, No Login";
const description =
  "Free word count to page count calculator. Convert words to pages or pages to words for any font, size and spacing. Unlimited free, no account needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/word-to-page-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/word-to-page-calculator",
  },
};

const faqs = [
  {
    q: "How many words is one page?",
    a: "Double spaced in Times New Roman 12pt, one page is about 250 words. Single spaced, the same font fits about 500 words on a page.",
  },
  {
    q: "How many pages is 1000 words?",
    a: "Double spaced, 1000 words is about 4 pages. Single spaced, it is about 2 pages, depending on font and margins.",
  },
  {
    q: "How many pages is 1500 words?",
    a: "Double spaced, 1500 words is about 6 pages. Single spaced, it is about 3 pages.",
  },
  {
    q: "Does font choice change the page count?",
    a: "Yes. Arial and Calibri are narrower fonts and fit more words per page than Times New Roman at the same size. Changing the font can shift your page count by 10 to 15 percent.",
  },
];

export default function Page() {
  const tool = getTool("word-to-page-calculator")!;
  return (
    <ToolShell tool={tool}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      <WordToPageCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">How many words fit on a page?</h2>
          <p className="mt-2">The number of words on a page depends on three things: font, font size, and line spacing. The most common academic standard is Times New Roman at 12 point, double spaced, with 1 inch margins. Under these settings, a page holds roughly 250 words. Single spacing nearly doubles that to about 500 words per page.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why this matters for assignments</h2>
          <p className="mt-2">Many assignments specify a page count rather than a word count, or the reverse. A professor asking for a 5 page essay is really asking for roughly 1250 words if double spaced in the standard format. Knowing this conversion in advance helps you plan your writing and avoid submitting something far too short or too long.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How font choice changes the count</h2>
          <p className="mt-2">Not all fonts take up the same space. Arial and Calibri are narrower than Times New Roman, so they fit more words into the same page. At 12 point double spaced, Times New Roman gives about 250 words per page, while Arial at the same settings can fit closer to 235 words per page because of its wider letterforms. These differences compound across longer documents.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Single, 1.5 and double spacing</h2>
          <p className="mt-2">Single spacing fits the most text on a page. Double spacing, which is standard for academic essays and manuscripts, fits roughly half as much because of the extra vertical space between lines. 1.5 spacing sits in between, holding about two thirds of what single spacing fits. Switching from single to double spacing is the single biggest factor in page count, bigger than font choice.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why the result is an estimate</h2>
          <p className="mt-2">This calculator gives a reliable estimate assuming standard 1 inch margins and no large headings, images or block quotes. A document with chapter titles, bullet points or embedded images will use more pages than this estimate because those elements take up space without adding proportional word count. Treat the result as a solid planning number rather than an exact guarantee.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Frequently asked questions</h2>
          <div className="mt-3 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-display text-lg text-ink">{f.q}</h3>
                <p className="mt-1">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <p>
          Also useful:{" "}
          <Link href="/tools/readability-checker" className="text-sage-deep hover:underline">
            readability checker
          </Link>{" "}
          and{" "}
          <Link href="/tools/final-grade-calculator" className="text-sage-deep hover:underline">
            final grade calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
