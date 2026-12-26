import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import TimezoneOverlapFinder from "@/components/tools/TimezoneOverlapFinder";
import { getTool } from "@/lib/tools";

const title = "Timezone Overlap Finder for Remote Teams, Free, No Login";
const description =
  "Free timezone overlap finder. Enter working hours for two timezones to find the exact window when both teams are online, adjusted for daylight saving automatically.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/timezone-overlap-finder" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/timezone-overlap-finder",
  },
};

const faqs = [
  {
    q: "How do I find overlapping working hours between two timezones?",
    a: "Convert each timezone's working hours into a common reference, such as UTC, then find the hours where both ranges intersect. This tool does that conversion automatically using each location's current time, including daylight saving adjustments.",
  },
  {
    q: "Does this account for daylight saving time?",
    a: "Yes. The calculation uses today's date, so if either location is currently observing daylight saving time, the overlap reflects that. The result can shift by an hour around the specific dates when clocks change in March, April, October or November.",
  },
  {
    q: "What if there is no overlap at all?",
    a: "Some timezone pairs, especially ones roughly 12 hours apart with standard 9 to 5 working hours, have no overlap. Teams in this situation typically rely on asynchronous communication or rotate occasional early or late calls.",
  },
  {
    q: "Can I use this for more than two timezones?",
    a: "This tool compares two zones at a time. For a team spread across three or more locations, run the comparison between each pair to find a time that works across all of them.",
  },
];

export default function Page() {
  const tool = getTool("timezone-overlap-finder")!;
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

      <TimezoneOverlapFinder />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why timezone overlap matters for remote teams</h2>
          <p className="mt-2">Scheduling a meeting across timezones usually means guessing with a mental time difference, then double checking it is not the middle of someone's night. For teams that work together regularly, knowing the exact window when both locations are inside normal working hours removes that guesswork and makes recurring meetings easier to plan.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How the overlap is calculated</h2>
          <p className="mt-2">Each timezone's working hours are converted hour by hour into a shared reference point using today's actual date. This matters because the offset between two timezones is not always fixed. Daylight saving time shifts some locations forward or back by an hour at different points in the year, which can shrink, grow or shift an overlap window without the working hours themselves changing.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A team member in Karachi works 9am to 5pm Pakistan Standard Time, which is UTC plus 5. A colleague in London works 9am to 5pm UK time, which is UTC plus 0 outside daylight saving and UTC plus 1 during it. Outside daylight saving, the overlap falls between 2pm and 5pm Karachi time, which is 9am to noon in London, giving a three hour window each working day.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">When there is no overlap</h2>
          <p className="mt-2">Some timezone pairs simply do not share standard working hours. A team split between the US West Coast and South Asia, for example, often has no overlap if both sides keep a strict 9 to 5 schedule. In these cases, teams typically shift one side's hours slightly earlier or later, rely on asynchronous updates, or schedule occasional calls outside normal hours rather than trying to force a daily overlap that does not exist.</p>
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
          <Link href="/tools/meeting-cost-calculator" className="text-sage-deep hover:underline">
            meeting cost calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
