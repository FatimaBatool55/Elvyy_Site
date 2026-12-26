import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import MeetingCostCalculator from "@/components/tools/MeetingCostCalculator";
import { getTool } from "@/lib/tools";

const title = "Meeting Cost Calculator, Free, No Login";
const description =
  "Free meeting cost calculator. Enter attendee salaries to see the real cost per minute and hour, plus a live timer that counts the cost as your meeting runs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/meeting-cost-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/meeting-cost-calculator",
  },
};

const faqs = [
  {
    q: "How is meeting cost calculated from salary?",
    a: "Divide each attendee's annual salary by 2080, the standard number of working hours in a year (40 hours a week for 52 weeks), to get an hourly rate. Multiply that by the number of attendees and by the meeting length in hours.",
  },
  {
    q: "Why does the calculator include an overhead percentage?",
    a: "Salary alone understates the true cost of an employee's time. Benefits, payroll taxes, office space and equipment typically add another 25 to 35 percent on top of base salary, which this calculator lets you include.",
  },
  {
    q: "What counts as a typical meeting cost?",
    a: "A 30 minute meeting with 5 people earning an average of $70,000 a year, with 30 percent overhead, costs roughly $142. The same meeting held weekly for a year costs over $7,000 in combined time.",
  },
  {
    q: "Does this account for part-time or hourly staff?",
    a: "Enter an estimated annual equivalent salary for hourly or part-time staff by multiplying their hourly rate by 2080, or by their actual annual hours if that figure is more accurate for your team.",
  },
];

export default function Page() {
  const tool = getTool("meeting-cost-calculator")!;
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

      <MeetingCostCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why meetings cost more than they feel like</h2>
          <p className="mt-2">A meeting with no visible price tag is easy to schedule without thinking twice. But every attendee's time has a real cost, calculated from their salary, and a room full of people multiplies that cost quickly. A one hour meeting with eight people each earning a reasonable salary can easily cost several hundred dollars in combined time, a number that rarely gets considered when the invite goes out.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How the hourly rate is calculated</h2>
          <p className="mt-2">This calculator divides each person's annual salary by 2080, which is the standard convention for a full time work year: 40 hours a week multiplied by 52 weeks. A $75,000 annual salary works out to roughly $36 an hour using this method. Grouping attendees by role, rather than entering each person individually, makes the calculation faster when several people share a similar salary band.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why overhead matters</h2>
          <p className="mt-2">Base salary is only part of what an employee actually costs a company. Health benefits, payroll taxes, retirement contributions, office space and equipment typically add another 25 to 35 percent on top of salary. Including an overhead percentage in this calculator gives a more honest figure for the true cost of a meeting, rather than understating it by using take-home salary alone.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A meeting includes 2 managers earning $90,000 a year and 5 team members earning $60,000 a year, with 30 percent overhead added. The managers' loaded hourly rate is about $56.25 each, and the team members' loaded rate is about $37.50 each. Combined, that group costs roughly $300 an hour, or $150 for a 30 minute meeting, before counting any preparation or follow up time.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Using the live timer</h2>
          <p className="mt-2">Start the timer when a meeting begins to watch its running cost in real time. This can be a useful, concrete way to notice when a meeting is running long, or to build a habit of ending meetings closer to their scheduled time. The timer uses the same per minute rate calculated from the attendees entered above.</p>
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
