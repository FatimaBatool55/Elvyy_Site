import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import LessonTimePlanner from "@/components/tools/LessonTimePlanner";
import { getTool } from "@/lib/tools";

const title = "Lesson Time Planner, Minutes Per Segment, Free";
const description =
  "Free lesson time planner. Break a class period into segments with minutes for each, check it fits your period length, and scale to fit automatically.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/lesson-time-planner" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/lesson-time-planner",
  },
};

const faqs = [
  {
    q: "How do I plan the timing of a lesson?",
    a: "Break the class period into segments, such as warm-up, instruction, guided practice, independent work and wrap-up, and assign a number of minutes to each. Add up the minutes and compare the total to your actual period length.",
  },
  {
    q: "What is a typical time breakdown for a 50 minute class?",
    a: "A common structure gives roughly 5 minutes to a warm-up, 15 minutes to new instruction, 15 minutes to guided practice, 10 minutes to independent work and 5 minutes to wrap-up, though this varies by subject and grade level.",
  },
  {
    q: "What happens if my planned segments add up to more than the period?",
    a: "This means the lesson as planned will not fit in the available time, and something needs to be cut, shortened or moved to the next class. Scaling every segment down proportionally is one quick way to fit the plan back into the period.",
  },
  {
    q: "Should wrap-up time always be included?",
    a: "Yes. A dedicated wrap-up segment, even just 5 minutes, helps reinforce the lesson's main point and gives a natural signal that class is ending, rather than cutting off abruptly when time runs out.",
  },
];

export default function Page() {
  const tool = getTool("lesson-time-planner")!;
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

      <LessonTimePlanner />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why lesson timing is harder than it looks</h2>
          <p className="mt-2">A lesson plan can look complete on paper and still run over or under the actual class period once it is taught. Breaking the lesson into named segments with an estimated number of minutes each, then checking the total against the real period length, catches timing problems before they happen in front of a class rather than during it.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A common structure for a standard period</h2>
          <p className="mt-2">A frequently used breakdown for a 45 to 50 minute class gives a short warm-up or review at the start, a block for introducing new material, a guided practice segment where the teacher and students work through examples together, independent work time, and a brief wrap-up. The exact proportions shift depending on subject, grade level and whether the lesson introduces new material or reviews for an assessment.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">What to do when a plan runs over</h2>
          <p className="mt-2">When planned segments add up to more minutes than the actual period, something has to give. Independent work time is often the easiest segment to trim without losing instructional value, since students can finish remaining work as homework. The scale to fit option reduces every segment proportionally, which is a reasonable starting point before deciding which specific segments matter most to protect.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why a wrap-up segment is easy to skip and costly to lose</h2>
          <p className="mt-2">When a lesson runs long, the wrap-up is often the first thing cut, since it feels less essential than the main teaching content. In practice, a short wrap-up that restates the main point of the lesson meaningfully improves what students retain. Planning it in from the start, rather than hoping time remains for it, keeps it from being the casualty of an overrun lesson.</p>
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
          <Link href="/tools/study-plan-spreader" className="text-sage-deep hover:underline">
            study plan spreader
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
