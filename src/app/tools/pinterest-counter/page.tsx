import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import PinterestCounter from "@/components/tools/PinterestCounter";
import { getTool } from "@/lib/tools";

const title = "Pinterest Pin Title and Description Length Checker, Free";
const description =
  "Free Pinterest pin title and description checker. Check character limits, hashtag count, and preview how your pin looks before it gets cut off in the grid.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/pinterest-counter" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/pinterest-counter",
  },
};

const faqs = [
  {
    q: "What is the Pinterest pin title character limit?",
    a: "Pinterest pin titles have a maximum of 100 characters. Titles longer than this get cut off when the pin is saved.",
  },
  {
    q: "What is the Pinterest pin description character limit?",
    a: "Pinterest pin descriptions have a maximum of 500 characters, including any hashtags typed within the text.",
  },
  {
    q: "How much of my pin title shows in the feed?",
    a: "Pinterest typically displays only the first 40 characters or so of a title in the main grid view before truncating it. The rest is visible only after someone clicks into the pin.",
  },
  {
    q: "How many hashtags should I use on a Pinterest pin?",
    a: "Pinterest does not enforce a strict hashtag limit, but using more than 20 rarely improves reach. Many creators find that 2 to 5 specific, relevant hashtags perform just as well as a longer list.",
  },
];

export default function Page() {
  const tool = getTool("pinterest-counter")!;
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

      <PinterestCounter />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Pinterest character limits explained</h2>
          <p className="mt-2">Pinterest enforces two limits that matter for every pin. A title is capped at 100 characters. A description is capped at 500 characters, which includes any hashtags typed directly in the text. Both limits are generous compared to platforms like Instagram, but going over either one gets the extra text cut off automatically when the pin saves.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Why the first few words matter most</h2>
          <p className="mt-2">Pinterest is a visual search engine, and most people scroll through the grid view without clicking into individual pins. In that grid, Pinterest shows only the first 40 characters or so of a title and about 55 characters of a description before truncating with an ellipsis. If your most specific keyword or benefit is buried at the end of a long title, most viewers never see it.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Writing titles that work within the preview</h2>
          <p className="mt-2">Front-load your title with the exact words someone would search for. A title like "Free GPA Calculator for College Students" shows its full value within the first 40 characters, while a title that opens with a vague hook and saves the keyword for the end loses that advantage entirely in the grid view.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How many hashtags actually help</h2>
          <p className="mt-2">Pinterest does not cap hashtags the way Instagram does, but piling on dozens rarely improves reach and can make a description look cluttered. A smaller set of specific, relevant hashtags, typically 2 to 5, tends to perform comparably while keeping the description readable for someone who clicks through.</p>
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
          </Link>{" "}
          and{" "}
          <Link href="/tools/blog-title-generator" className="text-sage-deep hover:underline">
            blog title generator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
