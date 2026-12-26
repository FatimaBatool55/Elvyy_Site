import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import InvoiceLateFeeCalculator from "@/components/tools/InvoiceLateFeeCalculator";
import { getTool } from "@/lib/tools";

const title = "Invoice Due Date and Late Fee Calculator, Free, No Login";
const description =
  "Free invoice due date and late fee calculator. Enter payment terms to find the due date, check if an invoice is overdue, and calculate the exact late fee owed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/invoice-late-fee-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/invoice-late-fee-calculator",
  },
};

const faqs = [
  {
    q: "How do I calculate an invoice due date?",
    a: "Add the payment terms, such as net 30 or net 15, as a number of days to the invoice issue date. An invoice issued on June 1 with net 30 terms is due on July 1.",
  },
  {
    q: "What is a typical late fee for an overdue invoice?",
    a: "A common structure is 1 to 1.5 percent of the invoice amount charged for each 30 day period the invoice remains unpaid. Some businesses use a flat fee instead, often between $25 and $100 depending on the invoice size.",
  },
  {
    q: "What is a grace period on an invoice?",
    a: "A grace period is a number of days after the due date during which no late fee applies, giving the client a short buffer before penalties start. A 5 or 10 day grace period is common for ongoing client relationships.",
  },
  {
    q: "Can I charge interest instead of a flat late fee?",
    a: "Yes. Charging a percentage per period, such as 1.5 percent every 30 days, functions similarly to simple interest and is one of the three fee structures this calculator supports.",
  },
];

export default function Page() {
  const tool = getTool("invoice-late-fee-calculator")!;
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

      <InvoiceLateFeeCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">How an invoice due date is calculated</h2>
          <p className="mt-2">Payment terms, commonly written as net 15, net 30 or net 60, describe how many days after the invoice is issued payment is due. Adding that number of days to the issue date gives the due date. An invoice issued on March 1 with net 30 terms is due on March 31, not April 1, since the count starts from the day after issuing.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why a grace period matters</h2>
          <p className="mt-2">Many freelancers and small businesses build in a short grace period, often 5 to 10 days past the due date, before any late fee applies. This avoids penalizing a client whose payment is processing through normal banking delays, while still enforcing a clear boundary once that buffer has passed.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Three common late fee structures</h2>
          <p className="mt-2">A flat fee charges a fixed amount once an invoice becomes late, regardless of how overdue it eventually becomes, which is simple but does not scale with invoice size or how long payment is delayed. A one-time percentage charges a single percentage of the invoice amount the moment it becomes late. A percentage per period, the most common structure for ongoing freelance and consulting work, charges that percentage again for every additional period the invoice remains unpaid, which functions similarly to simple interest.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">An invoice for $1,200 is issued with net 30 terms and no grace period. Using a 1.5 percent fee charged every 30 days, an invoice that is 45 days late has passed through 2 full 30 day periods, since the calculation rounds up any partial period. The late fee is 1,200 times 0.015 times 2, which equals $36, bringing the total owed to $1,236.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Setting late fee terms that hold up</h2>
          <p className="mt-2">A late fee is only enforceable if it was clearly stated in the original invoice or contract before the work began. Adding a late fee retroactively to an invoice a client has already received is generally not valid. State the payment terms, grace period and late fee structure plainly on every invoice from the start, so there is no ambiguity if payment is delayed.</p>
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
          </Link>{" "}
          and{" "}
          <Link href="/tools/fiverr-fee-calculator" className="text-sage-deep hover:underline">
            Fiverr fee calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
