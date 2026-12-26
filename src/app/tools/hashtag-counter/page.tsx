import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import HashtagCounter from "@/components/tools/HashtagCounter";
import { getTool } from "@/lib/tools";

const title = "Hashtag Counter and Platform Limits, Free, No Login";
const description =
  "Free hashtag counter that checks your post against Instagram, TikTok, X, YouTube, LinkedIn, Pinterest, Facebook and Threads limits in one place.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/hashtag-counter" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/hashtag-counter",
  },
};

const faqs = [
  {
    q: "How many hashtags does Instagram allow now?",
    a: "Instagram now limits posts and Reels to a maximum of 5 hashtags, down from the previous limit of 30.",
  },
  {
    q: "How many hashtags does TikTok allow?",
    a: "TikTok has no specific hashtag count limit, but the entire caption is capped at 2200 characters, which hashtags count toward.",
  },
  {
    q: "How many hashtags should I use on LinkedIn?",
    a: "LinkedIn has no hard limit, but most posts perform better with 3 to 5 relevant hashtags rather than a long list that looks cluttered.",
  },
  {
    q: "Does Threads support hashtags?",
    a: "Threads currently supports only 1 hashtag or topic tag per post, which is far more restrictive than most other platforms.",
  },
];

export default function Page() {
  const tool = getTool("hashtag-counter")!;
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

      <HashtagCounter />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why hashtag limits differ by platform</h2>
          <p className="mt-2">Every social platform treats hashtags differently, and the rules change more often than most creators expect. A caption built for Instagram rarely works unchanged on Threads or YouTube, because the hard limits and what actually gets seen by viewers vary significantly from one platform to the next.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Instagram's reduced hashtag limit</h2>
          <p className="mt-2">Instagram now caps posts and Reels at 5 hashtags, a sharp reduction from the previous limit of 30. Posts that exceed this count will not publish until the extras are removed. This makes hashtag selection far more deliberate than it used to be, since there is no longer room for a broad, scattershot approach.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Platforms with no hard limit</h2>
          <p className="mt-2">TikTok, X, LinkedIn, Pinterest and Facebook do not enforce a specific hashtag count, but they all cap the total characters in a caption or description, which hashtags count toward. On these platforms, the practical limit is reaching the character cap before running out of hashtags, and using too many still tends to look cluttered and hurt readability even without a hard rule against it.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">YouTube's visible hashtag limit</h2>
          <p className="mt-2">YouTube pulls hashtags from your description and shows the first 3 directly above your video title, making them visible before anyone even opens the video. You can include more in the description for search purposes, but anything beyond 15 total is treated as spam and can affect how the video ranks.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Threads' single hashtag rule</h2>
          <p className="mt-2">Threads is the most restrictive platform for hashtags, currently supporting only 1 tag per post. This is a significant departure from Instagram, which owns Threads, and catches many creators off guard when cross-posting the same caption to both platforms.</p>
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
          <Link href="/tools/instagram-counter" className="text-sage-deep hover:underline">
            Instagram bio and caption counter
          </Link>
          ,{" "}
          <Link href="/tools/pinterest-counter" className="text-sage-deep hover:underline">
            Pinterest title and description checker
          </Link>{" "}
          and{" "}
          <Link href="/tools/youtube-counter" className="text-sage-deep hover:underline">
            YouTube title and description checker
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
