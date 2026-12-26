import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import DarazProfitCalculator from "@/components/tools/DarazProfitCalculator";
import { getTool } from "@/lib/tools";

const title = "Daraz Seller Commission and Profit Calculator, Free";
const description =
  "Free Daraz seller profit calculator. Enter your selling price, cost, commission and fees to see your real payout and profit per unit in PKR.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/daraz-profit-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/daraz-profit-calculator",
  },
};

const faqs = [
  {
    q: "How much commission does Daraz charge sellers?",
    a: "Daraz commission varies by product category, commonly ranging from around 4 percent for fashion items to 10 to 12 percent for electronics and appliances. The exact rate for each listing is shown in the category rate card inside Daraz Seller Center.",
  },
  {
    q: "What other fees does Daraz deduct besides commission?",
    a: "Beyond category commission, sellers commonly see shipping fees, payment gateway fees for online payments, and withholding tax deducted at source. Some sellers also pay for campaign placements or promotional fees.",
  },
  {
    q: "Why is my Daraz payout lower than my selling price minus commission?",
    a: "Commission is only one deduction. Shipping fees, payment processing fees and withholding tax are typically subtracted as well, which is why the amount that reaches a seller's account is often noticeably lower than selling price minus commission alone.",
  },
  {
    q: "Does Daraz charge the same commission in every country it operates?",
    a: "Daraz operates in multiple countries including Pakistan, Bangladesh, Sri Lanka, Nepal and Myanmar, and commission structures can differ between them. Always check the rate card for your specific country and category in Seller Center.",
  },
];

export default function Page() {
  const tool = getTool("daraz-profit-calculator")!;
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

      <DarazProfitCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why Daraz commission is not one flat number</h2>
          <p className="mt-2">Unlike platforms with a single published fee, Daraz charges commission based on product category, and the exact percentage differs significantly between categories. Fashion and apparel generally sit toward the lower end, often 4 to 6 percent, while electronics and large appliances sit much higher, commonly 10 to 12 percent. There is no single correct number to plug into a calculator, which is why this tool asks for your specific rate rather than assuming one.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Where to find your exact commission rate</h2>
          <p className="mt-2">Daraz Seller Center publishes a category rate card that lists the commission percentage for every product category and subcategory. This is the only reliable source for your exact rate, since blog posts and general guides, including this one, can only describe typical ranges rather than guarantee a current figure.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">The other deductions beyond commission</h2>
          <p className="mt-2">Commission is rarely the only cost. Shipping fees apply depending on who absorbs them in a given order. Payment gateway fees apply to orders paid by card or online transfer rather than cash on delivery. Withholding tax is deducted at source under applicable tax law. Sellers running promotional campaigns may also see additional charges. Adding all of these together, rather than looking at commission alone, gives a realistic picture of what actually reaches a seller's account.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A seller lists an item at PKR 2,500 with a cost price of PKR 1,400. At an 8 percent commission, Daraz takes PKR 200. A PKR 150 shipping fee and a 2 percent payment gateway fee of PKR 50 are also deducted, along with 1 percent withholding tax of PKR 25. Total deductions reach PKR 425, leaving a payout of PKR 2,075. After subtracting the PKR 1,400 cost price, the profit per unit is PKR 675, a margin of roughly 27 percent on the selling price.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Pricing products so they stay profitable</h2>
          <p className="mt-2">Before listing a new product, run the numbers with your actual category commission rather than estimating. A product that looks profitable using a rough guess at commission can turn out to lose money once the real rate, shipping and tax are accounted for. Checking this before setting a price avoids selling at a loss without realizing it until the payout arrives.</p>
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
          <Link href="/tools/fiverr-fee-calculator" className="text-sage-deep hover:underline">
            Fiverr fee calculator
          </Link>{" "}
          and{" "}
          <Link href="/tools/freelance-rate-calculator" className="text-sage-deep hover:underline">
            freelance rate calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
