import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import ProjectQuoteEstimator from "@/components/tools/ProjectQuoteEstimator";
import { getTool } from "@/lib/tools";

const title = "Project Quote Estimator, Hours, Rate and Buffer, Free";
const description =
  "Free project quote estimator. Break a project into tasks with hours and rates, add a buffer for revisions, and get a client-ready quote with deposit split.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/project-quote-estimator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/project-quote-estimator",
  },
};

const faqs = [
  {
    q: "How do I estimate a project quote from hours and a rate?",
    a: "Break the project into its main tasks, estimate hours for each, and multiply by your hourly rate. Add a buffer of 15 to 30 percent on top to cover revisions and unexpected work, since almost every project takes longer than the first estimate.",
  },
  {
    q: "Why should I break a project into tasks instead of quoting one lump number?",
    a: "A task breakdown makes the estimate more accurate because small tasks are easier to estimate correctly than a whole project at once. It also gives the client a clear view of where their money goes, which reduces disputes later.",
  },
  {
    q: "How much buffer should I add to a quote?",
    a: "A buffer of 15 to 30 percent is common. Smaller, well-defined projects can use a smaller buffer, while projects with vague scope or an unfamiliar client benefit from a larger one.",
  },
  {
    q: "Should I ask for a deposit before starting a project?",
    a: "Many freelancers ask for 30 to 50 percent upfront before starting work, with the remainder due on completion or delivery. This protects against non-payment and signals that the client is committed to the project.",
  },
];

export default function Page() {
  const tool = getTool("project-quote-estimator")!;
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

      <ProjectQuoteEstimator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why breaking a project into tasks improves accuracy</h2>
          <p className="mt-2">Estimating an entire project as one number tends to produce rough guesses, because the mind struggles to account for every small piece of work at once. Breaking a project into its components, such as discovery, design, build and revisions, makes each estimate easier to get right, and the sum of several accurate small estimates is usually more reliable than one large guess.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why almost every quote needs a buffer</h2>
          <p className="mt-2">Client feedback rounds, scope clarifications and small unplanned tasks are the norm on almost any project, not the exception. A buffer of 15 to 30 percent added to the base estimate accounts for this reality without needing to renegotiate the price partway through the work. Projects with a clearly defined scope and a returning client can often use a smaller buffer, while new clients or loosely defined work benefit from a larger one.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A project includes 3 hours of discovery, 6 hours of design and 10 hours of build work, all at $40 an hour, for a base estimate of $760. Adding a 20 percent buffer brings the total hours to 22.8 and the quote to $912. A 50 percent deposit means $456 is due before work starts, with the remaining $456 due on completion.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why the effective hourly rate matters</h2>
          <p className="mt-2">The effective hourly rate shown here divides the total quote, including buffer, by the total hours, including buffer. This number is useful for comparing quotes across different projects, since it reflects what the project actually pays per hour of total time committed, not just the headline rate used in the calculation.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Structuring payment with a deposit</h2>
          <p className="mt-2">Requesting a portion of the total upfront, commonly 30 to 50 percent, protects against a client disappearing after work has started and signals that both sides are committed to the project. The remainder is typically due on delivery or completion. This calculator splits the total quote into these two payments automatically.</p>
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
          <Link href="/tools/invoice-late-fee-calculator" className="text-sage-deep hover:underline">
            invoice late fee calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
