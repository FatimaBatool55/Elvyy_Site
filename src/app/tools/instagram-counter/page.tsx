import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import InstagramCounter from "@/components/tools/InstagramCounter";
import { getTool } from "@/lib/tools";

const title = "Instagram Bio and Caption Character Counter, Free, No Login";
const description =
  "Free Instagram bio and caption counter. Check character limits, hashtag count, and see exactly what gets cut off before the more button. Unlimited free, no account needed.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/instagram-counter" },
  openGraph: {
    title,
    description,
    url: "https://elvyy.com/tools/instagram-counter",
  },
};

const faqs = [
  {
    q: "What is the Instagram bio character limit?",
    a: "Instagram bios have a maximum of 150 characters, including spaces, emoji and line breaks.",
  },
  {
    q: "What is the Instagram caption character limit?",
    a: "Instagram captions have a maximum of 2200 characters, including hashtags and mentions within the caption text.",
  },
  {
    q: "How many hashtags can I use on Instagram?",
    a: "Instagram allows a maximum of 30 hashtags per post. Posts with more than 30 will fail to publish. Many creators use far fewer, often between 3 and 8, for a cleaner look.",
  },
  {
    q: "How much of my caption shows before 'more' in the feed?",
    a: "Instagram typically shows the first 125 characters or so before cutting the caption and showing a 'more' link. Anything important should go in that first line or two.",
  },
];

export default function Page() {
  const tool = getTool("instagram-counter")!;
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

      <InstagramCounter />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Instagram character limits explained</h2>
          <p className="mt-2">Instagram enforces two separate character limits. A bio is capped at 150 characters, which includes every space, emoji and line break. A caption is capped at 2200 characters, which is far more generous but still catches people off guard when writing longer captions with multiple hashtags and mentions included in the count.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why the first line of your caption matters most</h2>
          <p className="mt-2">Instagram only shows roughly the first 125 characters of a caption in the main feed before cutting it off with a "more" link. Anyone scrolling past will only read that first line or two unless something makes them tap to expand it. Put your hook, question, or strongest sentence first, and save hashtags and extra context for after the cutoff point.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">The 30 hashtag limit</h2>
          <p className="mt-2">Instagram technically allows up to 30 hashtags per post, and exceeding that limit will prevent the post from publishing at all. In practice, using all 30 often looks cluttered and can read as spammy to viewers. Many creators find that 3 to 8 well chosen, relevant hashtags perform just as well for reach, with a cleaner looking caption.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Making the most of a 150 character bio</h2>
          <p className="mt-2">A bio has to do a lot in very little space: say who you are, what you offer, and give a reason to follow or click the link. Cutting filler words and using line breaks to separate ideas, rather than full sentences, usually fits more useful information into the same character count.</p>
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
          <Link href="/tools/blog-title-generator" className="text-sage-deep hover:underline">
            blog title generator
          </Link>{" "}
          and{" "}
          <Link href="/tools/meta-description-generator" className="text-sage-deep hover:underline">
            meta description generator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
