import Link from "next/link";
import type { Metadata } from "next";
import ToolShell from "@/components/ToolShell";
import ImageKbCompressor from "@/components/tools/ImageKbCompressor";
import { getTool } from "@/lib/tools";

const title = "Compress Image to Exact KB (20, 50, 100 KB), Free";
const description =
  "Free image compressor that targets an exact file size like 20 KB, 50 KB or 100 KB for forms and uploads. Works entirely in your browser, nothing is uploaded.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/image-kb-compressor" },
  openGraph: {
    title,
    description,
    url: "https://www.elvyy.com/tools/image-kb-compressor",
  },
};

const faqs = [
  {
    q: "How do I compress an image to exactly 20 KB or 50 KB?",
    a: "Upload your image, choose the 20 KB or 50 KB preset, and the tool automatically finds the highest quality setting that keeps the file under that size, then lets you download it.",
  },
  {
    q: "Does this upload my photo to a server?",
    a: "No. The image is loaded and compressed entirely inside your browser using the Canvas API. Nothing is sent anywhere, which also means it works without an internet connection once the page is loaded.",
  },
  {
    q: "Why do some forms require a specific file size like 100 KB?",
    a: "Many government and exam application forms set a strict maximum file size for photo and signature uploads to keep their systems fast and storage costs predictable. A photo straight from a phone camera is often several megabytes, far above these limits.",
  },
  {
    q: "What happens if the image cannot be compressed small enough?",
    a: "If even the lowest quality setting is still too large, the tool automatically reduces the image dimensions slightly and tries again. If a very small target like 20 KB still cannot be reached, try starting with a smaller or simpler image.",
  },
];

export default function Page() {
  const tool = getTool("image-kb-compressor")!;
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

      <ImageKbCompressor />

      <div className="mt-12 max-w-2xl space-y-6 border-t border-line pt-10 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-display text-xl text-ink">Why forms ask for an exact file size</h2>
          <p className="mt-2">Government applications, exam registration portals and job application forms frequently cap photo or signature uploads at a strict size, commonly 20 KB, 50 KB or 100 KB. These limits exist to keep upload systems fast and predictable at scale, but a photo taken directly on a modern phone can easily be 3 to 5 megabytes, far larger than any of these limits allow.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">How this tool finds the right compression level</h2>
          <p className="mt-2">Rather than guessing a quality percentage and checking the result manually, this tool tests a range of JPEG quality levels automatically and finds the highest one that still keeps the file under your target size. This usually produces a noticeably clearer image than simply picking a low quality setting at random and hoping it is small enough.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">What happens for very small targets</h2>
          <p className="mt-2">A target as small as 20 KB is demanding for a high resolution photo, since even heavy JPEG compression has a floor below which quality degrades sharply without shrinking the file much further. When quality reduction alone cannot reach the target, the tool also reduces the image's pixel dimensions in small steps and retries, which is usually necessary to hit very small targets like 20 KB from a full size photo.</p>
        </section>

        <section>
          <h2 className="font-display text-xl text-ink">Everything happens in your browser</h2>
          <p className="mt-2">This tool uses the Canvas API built into every modern browser to resize and re-encode the image locally. The file is never uploaded to a server, which means a photo ID, signature or any other sensitive document stays entirely on your own device throughout the process.</p>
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
          <Link href="/tools/qr-code-generator" className="text-sage-deep hover:underline">
            QR code generator
          </Link>
          .
        </p>
      </div>
    </ToolShell>
  );
}
