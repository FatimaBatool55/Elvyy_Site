import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import FiverrFeeCalculator from "@/components/tools/FiverrFeeCalculator";
import { getTool } from "@/lib/tools";

const title = "Fiverr Fee Calculator, PKR Net Earnings, Free";
const description =
  "Free Fiverr fee calculator. See exactly how much you take home in PKR after Fiverr's 20% seller fee and withdrawal fees. Find out what to charge for a target amount.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/fiverr-fee-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/fiverr-fee-calculator",
  },
};

const faqs = [
  {
    q: "How much does Fiverr take from sellers?",
    a: "Fiverr takes a flat 20% service fee on every completed order. This applies to every seller level, including Top Rated and Pro sellers, with no volume discounts.",
  },
  {
    q: "Does the 20% fee apply to tips too?",
    a: "Yes. Fiverr's 20% seller fee applies to the full order payment, including any tips a buyer adds.",
  },
  {
    q: "How do I convert my Fiverr earnings to PKR?",
    a: "Multiply your net USD earnings, after Fiverr's 20% fee and any withdrawal fee from your payment provider, by the current USD to PKR exchange rate. Exchange rates change daily, so check a live rate before relying on the number for budgeting.",
  },
  {
    q: "Why is my actual take-home lower than 80% of the order?",
    a: "The 20% Fiverr fee only covers the platform's cut. Withdrawing your earnings through Payoneer, a bank transfer or another provider usually adds a separate fee and sometimes a currency conversion markup on top of that.",
  },
];

export default function Page() {
  const tool = getTool("fiverr-fee-calculator")!;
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

      <FiverrFeeCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Fiverr's seller fee explained</h2>
          <p className="mt-2">Fiverr charges every seller a flat 20 percent fee on completed orders. This rate does not change based on seller level, lifetime earnings, or how long you have been on the platform. A new seller and a Top Rated seller with years of history both lose exactly 20 percent of each order to Fiverr. On a $100 order, $20 goes to Fiverr and $80 reaches the seller's Fiverr balance.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">The second fee most sellers forget</h2>
          <p className="mt-2">The 20 percent Fiverr fee is not the final deduction. Moving money from your Fiverr balance to a bank account in Pakistan, usually through Payoneer, typically involves a withdrawal fee and sometimes a currency conversion markup. These fees vary by provider and change over time, so this calculator lets you enter your own withdrawal fee percentage rather than assuming a fixed number.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A client pays $100 for an order. Fiverr takes its 20 percent fee of $20, leaving $80 in the seller's balance. If the withdrawal provider charges a 2 percent fee, that takes another $1.60, leaving $78.40. At an exchange rate of 280 PKR per dollar, the seller actually receives roughly PKR 21,952, not the PKR 28,000 a simple 100 times 280 calculation would suggest.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why exchange rates matter for pricing</h2>
          <p className="mt-2">Because Fiverr prices everything in USD, a seller in Pakistan is exposed to currency fluctuation on top of platform fees. The same $100 order can be worth meaningfully more or less in PKR depending on when the withdrawal happens. Checking a current exchange rate before accepting large orders, rather than assuming a fixed conversion, avoids unpleasant surprises.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Pricing backward from a target income</h2>
          <p className="mt-2">If you have a specific monthly income target in PKR, use the reverse calculator above. It works backward through the withdrawal fee and Fiverr's 20 percent cut to tell you exactly what to charge in USD to actually net that amount. This is more reliable than guessing a round number and hoping the fees do not eat too much into it.</p>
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
          <Link href="/tools/freelance-rate-calculator" className="text-sage-deep hover:underline">
            freelance rate calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
