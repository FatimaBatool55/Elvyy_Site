import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import YoutubeCounter from "@/components/tools/YoutubeCounter";
import { getTool } from "@/lib/tools";

const title = "YouTube Title and Description Checker, Free, No Login";
const description =
  "Free YouTube title and description checker. Check character limits, hashtag count, and preview exactly where your title and description get cut off.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/youtube-counter" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/youtube-counter",
  },
};

const faqs = [
  {
    q: "What is the YouTube title character limit?",
    a: "YouTube video titles have a maximum of 100 characters. Titles longer than this will not save.",
  },
  {
    q: "What is the YouTube description character limit?",
    a: "YouTube video descriptions have a maximum of 5000 characters, including any hashtags typed within the text.",
  },
  {
    q: "How much of my title shows in search results?",
    a: "YouTube typically shows around the first 60 to 70 characters of a title in search results and suggested videos before truncating with an ellipsis. The exact cutoff varies slightly depending on screen size and device.",
  },
  {
    q: "How many hashtags show above my video title?",
    a: "YouTube displays only the first 3 hashtags from your description above your video title. Additional hashtags still work for search but will not appear in that prominent spot.",
  },
];

export default function Page() {
  const tool = getTool("youtube-counter")!;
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

      <YoutubeCounter />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">YouTube character limits explained</h2>
          <p className="mt-2">YouTube enforces a 100 character limit on video titles and a 5000 character limit on descriptions. The title limit is strict and short, which means every word has to earn its place. The description limit is generous, but almost none of it is visible until a viewer actively clicks to expand it.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why most of your title gets cut off</h2>
          <p className="mt-2">Even though YouTube allows 100 characters, search results and the suggested videos sidebar typically display only the first 60 to 70 characters before truncating with an ellipsis. A title that reads perfectly in the upload screen can lose its most important word if that word sits past the 65 character mark. Put your keyword and your strongest hook in the first half of the title.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">The "Show more" cutoff in descriptions</h2>
          <p className="mt-2">Viewers see only a short preview of your description, typically around the first 140 characters, before a "Show more" link appears. Anything after that point, including links, timestamps and calls to action, is invisible unless someone taps to expand it. The first two lines of your description do more work than the rest of it combined.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How hashtags work on YouTube</h2>
          <p className="mt-2">YouTube pulls hashtags from anywhere in your description and displays the first 3 directly above your video title, which makes them visible even before someone opens the video. Additional hashtags beyond the first 3 still help with search and discovery but will not appear in that prominent position. Using more than 15 hashtags in a single description is treated as spam and can affect how the video is ranked.</p>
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
          <Link href="/tools/instagram-counter" className="text-sage-deep hover:underline">
            Instagram bio and caption counter
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
