import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import PercentToGradeConverter from "@/components/tools/PercentToGradeConverter";
import { getTool } from "@/lib/tools";

const title = "Percent to Letter Grade Converter, Custom Scale, Free";
const description =
  "Free percent to letter grade converter with a fully customizable scale. Edit every threshold to match your school's grading system, or use a built-in preset.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/percent-to-grade-converter" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/percent-to-grade-converter",
  },
};

const faqs = [
  {
    q: "What percent is an A grade?",
    a: "On the most common US scale, an A starts at 93 percent, with A+ at 97 percent and A- at 90 percent. Many schools use a simpler scale where A starts at 90 percent with no plus or minus grades.",
  },
  {
    q: "Why do grading scales differ between schools?",
    a: "Each institution sets its own thresholds for letter grades, and some countries use entirely different systems, such as UK degree classifications instead of A to F letters. There is no single universal standard.",
  },
  {
    q: "Can I use this for a non-letter grading system?",
    a: "Yes. Every grade label in this tool is a text field, so you can rename them to anything, including classifications like First, Upper Second or Distinction, and set the percent threshold for each.",
  },
  {
    q: "How many points do I need for the next grade up?",
    a: "Enter your current percent score and the tool shows exactly how many more percentage points are needed to reach the next grade band above your current one.",
  },
];

export default function Page() {
  const tool = getTool("percent-to-grade-converter")!;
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

      <PercentToGradeConverter />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why there is no single correct percent to grade scale</h2>
          <p className="mt-2">Unlike a fixed mathematical conversion, turning a percent score into a letter grade depends entirely on the thresholds a specific school, department or country has chosen. A 90 percent might be an A- at one university and a B+ at another, or might map to a completely different labeling system such as UK degree classifications. This tool starts with a common US scale but lets every threshold and label be changed freely.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">The default scale used here</h2>
          <p className="mt-2">The built-in default follows a widely used US scale: A+ at 97 percent, A at 93, A- at 90, B+ at 87, B at 83, B- at 80, and so on down through the C, D and F ranges in three point increments. Many schools use a simpler version without plus and minus grades, where A starts at 90, B at 80, C at 70, D at 60, and anything below is a fail. Both presets are available with one click.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Customizing the scale for your own school</h2>
          <p className="mt-2">Every grade label and every minimum percent threshold in the table can be edited directly. Change A+ to Distinction, adjust the minimum for a pass from 60 to 50, or add an entirely new band between two existing ones. The table automatically sorts by threshold, so the row order does not need to be entered from highest to lowest manually.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Seeing how close you are to the next grade</h2>
          <p className="mt-2">Beyond just showing the current letter grade, the tool calculates exactly how many more percentage points are needed to reach the next grade band up. A score of 88.5 percent on the default scale sits in the B+ range, and the tool shows it needs 4.5 more points to reach A-, which is often more useful than the letter grade alone when deciding how much more effort to put into a course.</p>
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
          <Link href="/tools/gpa-calculator" className="text-sage-deep hover:underline">
            GPA calculator
          </Link>{" "}
          and{" "}
          <Link href="/tools/class-rank-calculator" className="text-sage-deep hover:underline">
            class rank and percentile calculator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
