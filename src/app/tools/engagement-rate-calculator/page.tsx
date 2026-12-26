import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import EngagementRateCalculator from "@/components/tools/EngagementRateCalculator";
import { getTool } from "@/lib/tools";

const title = "Engagement Rate Calculator, Free, No Login";
const description =
  "Free engagement rate calculator. Calculate engagement by followers, reach or impressions from likes, comments, shares and saves. See how your rate compares.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/engagement-rate-calculator" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/engagement-rate-calculator",
  },
};

const faqs = [
  {
    q: "How do I calculate engagement rate by followers?",
    a: "Add up likes, comments, shares and saves, divide by total followers, then multiply by 100. A post with 500 total engagements on an account with 10,000 followers has a 5 percent engagement rate.",
  },
  {
    q: "What is the difference between reach and impressions?",
    a: "Reach counts unique accounts that saw your post. Impressions count total views, including repeat views from the same account. Impressions are always equal to or higher than reach.",
  },
  {
    q: "What is a good engagement rate?",
    a: "As a general guide, 1 to 3 percent is average, 3 to 6 percent is good, and above 6 percent is excellent. These ranges vary significantly by platform, niche and account size.",
  },
  {
    q: "Why do larger accounts often have lower engagement rates?",
    a: "As follower count grows, a smaller percentage of followers typically sees and engages with any single post. This is a well documented pattern and does not necessarily mean content quality has dropped.",
  },
];

export default function Page() {
  const tool = getTool("engagement-rate-calculator")!;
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

      <EngagementRateCalculator />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">What is engagement rate?</h2>
          <p className="mt-2">Engagement rate measures how actively people interact with your content relative to how many people could have seen it. It is one of the most widely used metrics for judging content performance, because raw like counts alone do not account for account size. A post with 1,000 likes means something very different for an account with 5,000 followers than for one with 5 million.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Three ways to calculate it</h2>
          <p className="mt-2">Engagement rate by followers divides total engagements by your total follower count, and is the most common version used for comparing accounts. Engagement rate by reach divides by the number of unique accounts that saw the post, which better reflects how the people who actually saw it responded. Engagement rate by impressions divides by total views including repeats, which is useful for judging how compelling a single piece of content was regardless of how many different people saw it.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">A worked example</h2>
          <p className="mt-2">A post receives 450 likes, 32 comments, 18 shares and 25 saves, for a total of 525 engagements. An account with 10,000 followers calculates engagement by followers as 525 divided by 10,000, multiplied by 100, which equals 5.25 percent. The same post with a reach of 6,500 unique accounts gives a reach based rate of 8.08 percent, which is higher because reach is always smaller than or equal to total followers.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why the three numbers differ</h2>
          <p className="mt-2">Follower based engagement rate is almost always the lowest number, because not every follower sees every post. Reach based rate is higher because it only counts people who were actually shown the content. Impressions based rate can be lower than reach based rate if the same people saw the post multiple times without engaging again. Comparing your own numbers across these three methods over time is more useful than comparing a single number against another account's reported rate.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why benchmarks should be read loosely</h2>
          <p className="mt-2">General benchmarks suggest 1 to 3 percent is average and above 6 percent is excellent, but these figures shift significantly by platform, content type, niche and audience size. A tightly focused niche account with 2,000 engaged followers can easily outperform these benchmarks, while a broad lifestyle account with 500,000 followers often sits below them without anything being wrong.</p>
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
          <Link href="/tools/hashtag-counter" className="text-sage-deep hover:underline">
            hashtag counter
          </Link>{" "}
          and{" "}
          <Link href="/tools/instagram-counter" className="text-sage-deep hover:underline">
            Instagram bio and caption counter
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
