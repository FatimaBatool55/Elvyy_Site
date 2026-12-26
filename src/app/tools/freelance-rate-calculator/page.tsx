import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import FreelanceRateCalculator from "@/components/tools/FreelanceRateCalculator";
import { getTool } from "@/lib/tools";

const title = "Freelance Writer Rate Calculator, Free, No Login";
const description =
  "Free freelance rate calculator. Turn your hourly rate into a project quote, convert per-word rates to hourly equivalents, and see your take-home after platform fees.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/freelance-rate-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/freelance-rate-calculator",
  },
};

const faqs = [
  {
    q: "How do I turn my hourly rate into a project quote?",
    a: "Estimate the hours the project will take, add a buffer of 15 to 30 percent for revisions and unexpected work, then multiply the total hours by your hourly rate.",
  },
  {
    q: "Is $0.05 per word a good rate?",
    a: "At 500 words an hour, $0.05 per word equals $25 an hour, which is a reasonable starting rate for many writers. At $0.10 per word, the same pace gives $50 an hour, which is considered a strong rate for experienced freelance writers.",
  },
  {
    q: "How much does Fiverr take from my earnings?",
    a: "Fiverr charges a flat 20 percent service fee on every order. If a client pays $100, you receive $80 before any other deductions.",
  },
  {
    q: "How much does Upwork take from my earnings?",
    a: "Upwork charges a flat 10 percent service fee on freelancer earnings as of its current fee structure. Always check Upwork's official fee page, since rates have changed in the past.",
  },
];

export default function Page() {
  const tool = getTool("freelance-rate-calculator")!;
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

      <FreelanceRateCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why freelancers need more than one rate</h2>
          <p className="mt-2">Freelance writing work gets priced in different ways depending on the client. Some pay hourly, some pay per word, and some pay a flat project fee. Comparing offers across these formats requires converting everything into the same unit, which is usually an effective hourly rate. This calculator handles the three most common conversions freelancers need.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Turning an hourly rate into a project quote</h2>
          <p className="mt-2">Multiply your estimated hours by your hourly rate to get a base quote. Then add a buffer, because almost every project takes longer than the first estimate once revisions, client calls and research are included. A buffer of 20 percent is a reasonable default. At a $25 hourly rate and 8 estimated hours, the base quote is $200. With a 20 percent buffer, the hours become 9.6 and the quote becomes $240.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Converting per-word rates to an hourly equivalent</h2>
          <p className="mt-2">A per-word rate only tells half the story. The other half is how many words you actually produce per hour, including research, drafting and editing time, not just typing speed. A $0.05 per word rate sounds low until you calculate that at 500 words an hour it equals $25 an hour. The same $0.05 rate at only 200 words an hour, perhaps for a heavily researched technical piece, equals just $10 an hour.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">What platform fees actually cost you</h2>
          <p className="mt-2">Freelance platforms take a cut before you see your earnings. Fiverr charges a flat 20 percent on every order. Upwork and Freelancer.com typically charge around 10 percent. If a client pays $500 through Fiverr, you take home $400. To actually net $500 after a 20 percent fee, you would need to charge the client $625 instead. This calculator works out that reverse number for you.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Setting rates that account for the real cost of freelancing</h2>
          <p className="mt-2">An hourly rate that looks competitive before fees, taxes and unpaid admin time can end up far lower in practice. Many freelancers target a nominal hourly rate 30 to 50 percent higher than an equivalent salaried wage, specifically to cover platform fees, self-employment taxes, and the unbilled hours spent on proposals and client communication.</p>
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
          <Link href="/tools/word-to-page-calculator" className="text-sage-deep hover:underline">
            word to page calculator
          </Link>{" "}
          and{" "}
          <Link href="/tools/ai-blog-generator" className="text-sage-deep hover:underline">
            AI blog generator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
