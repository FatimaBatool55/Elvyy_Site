"use client";

import { useMemo, useState } from "react";

type Platform = {
  key: string;
  name: string;
  limit: number | null;
  recommended: string;
  note: string;
};

const PLATFORMS: Platform[] = [
  {
    key: "instagram",
    name: "Instagram",
    limit: 5,
    recommended: "3 to 5",
    note: "Instagram now limits posts and Reels to a maximum of 5 hashtags, down from the previous limit of 30.",
  },
  {
    key: "tiktok",
    name: "TikTok",
    limit: null,
    recommended: "3 to 5",
    note: "TikTok has no strict hashtag count limit, but the caption itself is capped at 2200 characters, which hashtags count toward.",
  },
  {
    key: "twitter",
    name: "X (Twitter)",
    limit: null,
    recommended: "1 to 2",
    note: "X has no specific hashtag limit, but each hashtag counts toward the post character limit, and more than 2 tends to reduce engagement.",
  },
  {
    key: "youtube",
    name: "YouTube",
    limit: 15,
    recommended: "3 to 5",
    note: "YouTube shows only the first 3 hashtags above your title. Using more than 15 in a description is treated as spam.",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    limit: null,
    recommended: "3 to 5",
    note: "LinkedIn has no hard limit, but posts with more than 5 hashtags often look cluttered and can reduce readability.",
  },
  {
    key: "pinterest",
    name: "Pinterest",
    limit: null,
    recommended: "2 to 5",
    note: "Pinterest has no hashtag count limit, but descriptions are capped at 500 characters, which hashtags count toward.",
  },
  {
    key: "facebook",
    name: "Facebook",
    limit: null,
    recommended: "1 to 3",
    note: "Facebook has no official hashtag limit, but using more than a few generally lowers engagement compared to a focused caption.",
  },
  {
    key: "threads",
    name: "Threads",
    limit: 1,
    recommended: "1",
    note: "Threads currently supports only 1 hashtag or topic tag per post.",
  },
];

function countHashtags(text: string) {
  const matches = text.match(/#[\w]+/g);
  return matches ? matches : [];
}

export default function HashtagCounter() {
  const [text, setText] = useState(
    "#gpacalculator #studytips #college #freetools #productivity"
  );
  const [platform, setPlatform] = useState("instagram");

  const tags = useMemo(() => countHashtags(text), [text]);
  const uniqueTags = useMemo(() => Array.from(new Set(tags.map((t) => t.toLowerCase()))), [tags]);
  const duplicates = tags.length - uniqueTags.length;

  const active = PLATFORMS.find((p) => p.key === platform)!;
  const overLimit = active.limit !== null && tags.length > active.limit;

  return (
    <div>
      <label className="block text-xs text-ink-soft">
        Paste your caption or hashtag list
        <textarea
          rows={5}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste your hashtags here, e.g. #studytips #college"
          className="mt-1 w-full rounded border border-line bg-card px-3 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </label>

      <div className="mt-4 flex flex-wrap gap-3">
        <div className="rounded-lg border border-line bg-card p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Hashtags found</p>
          <p className="mt-1 font-display text-3xl text-ink">{tags.length}</p>
        </div>
        {duplicates > 0 && (
          <div className="rounded-lg border border-line bg-card p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Duplicates</p>
            <p className="mt-1 font-display text-3xl text-ink">{duplicates}</p>
          </div>
        )}
      </div>

      <div className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Check against a platform</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.key}
              onClick={() => setPlatform(p.key)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                platform === p.key
                  ? "border-sage-deep bg-sage-deep text-paper"
                  : "border-line text-ink-soft hover:border-sage"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-line bg-paper-dim p-4">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">{active.name}</p>
        <p className="mt-2 text-sm text-ink">
          {active.limit !== null ? (
            <>
              You are using <strong>{tags.length}</strong> of a maximum{" "}
              <strong>{active.limit}</strong> hashtags.
            </>
          ) : (
            <>
              {active.name} has no strict hashtag limit. You are using{" "}
              <strong>{tags.length}</strong> hashtags.
            </>
          )}
        </p>
        {overLimit && (
          <p className="mt-2 text-sm text-ink">
            This is {tags.length - active.limit!} over the limit for {active.name}. Remove{" "}
            {tags.length - active.limit!} hashtag{tags.length - active.limit! === 1 ? "" : "s"} before posting.
          </p>
        )}
        <p className="mt-2 text-xs text-ink-soft">
          Recommended range: {active.recommended} hashtags. {active.note}
        </p>
      </div>

      {tags.length > 0 && (
        <div className="mt-6">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Hashtags detected</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag, i) => (
              <span
                key={i}
                className="rounded-full border border-line bg-card px-3 py-1 text-xs text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 overflow-x-auto">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          Hashtag limits across platforms
        </p>
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Platform</th>
              <th className="pb-2 pr-3 font-normal">Hard limit</th>
              <th className="pb-2 font-normal">Recommended</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORMS.map((p) => (
              <tr key={p.key} className="border-b border-line">
                <td className="py-2 pr-3 text-ink">{p.name}</td>
                <td className="py-2 pr-3 text-ink">{p.limit !== null ? p.limit : "No hard limit"}</td>
                <td className="py-2 text-ink-soft">{p.recommended}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
