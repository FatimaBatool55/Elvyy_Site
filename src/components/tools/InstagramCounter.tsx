"use client";

import { useMemo, useState } from "react";

type Mode = "bio" | "caption";

const LIMITS: Record<Mode, { chars: number; label: string }> = {
  bio: { chars: 150, label: "Instagram bio" },
  caption: { chars: 2200, label: "Instagram caption" },
};

function countHashtags(text: string) {
  const matches = text.match(/#[\w]+/g);
  return matches ? matches.length : 0;
}

function countMentions(text: string) {
  const matches = text.match(/@[\w.]+/g);
  return matches ? matches.length : 0;
}

function countEmojis(text: string) {
  const matches = text.match(
    /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu
  );
  return matches ? matches.length : 0;
}

// Instagram truncates captions after roughly 125 characters in feed view,
// showing "... more" after that point
const FEED_PREVIEW_CHARS = 125;

export default function InstagramCounter() {
  const [mode, setMode] = useState<Mode>("caption");
  const [text, setText] = useState(
    "Starting the week with a plan ✨ New free tools are live, no account needed. Link in bio to try the GPA calculator and more. #studytips #freetools #productivity"
  );

  const limit = LIMITS[mode];
  const chars = text.length;
  const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const hashtags = countHashtags(text);
  const mentions = countMentions(text);
  const emojis = countEmojis(text);
  const lines = text === "" ? 0 : text.split("\n").length;

  const overLimit = chars > limit.chars;
  const remaining = limit.chars - chars;

  const previewText = useMemo(() => {
    if (mode !== "caption" || chars <= FEED_PREVIEW_CHARS) return null;
    let cut = text.slice(0, FEED_PREVIEW_CHARS);
    const lastSpace = cut.lastIndexOf(" ");
    if (lastSpace > FEED_PREVIEW_CHARS - 15) cut = cut.slice(0, lastSpace);
    return cut;
  }, [text, mode, chars]);

  const tooManyHashtags = hashtags > 30;
  const hashtagWarning = hashtags > 5 && mode === "caption";

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(["caption", "bio"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              mode === m
                ? "border-sage-deep bg-sage-deep text-paper"
                : "border-line text-ink-soft hover:border-sage"
            }`}
          >
            {LIMITS[m].label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <textarea
          rows={mode === "bio" ? 4 : 8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={`Type or paste your ${limit.label.toLowerCase()} here`}
          className="w-full rounded border border-line bg-card px-3 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-line bg-card p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Characters</p>
          <p className={`mt-1 font-display text-3xl ${overLimit ? "text-red-700" : "text-ink"}`}>
            {chars} / {limit.chars}
          </p>
          <p className="mt-1 text-xs text-ink-soft">
            {overLimit ? `${Math.abs(remaining)} over the limit` : `${remaining} characters left`}
          </p>
        </div>
        <div className="rounded-lg border border-line bg-card p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Words</p>
          <p className="mt-1 font-display text-3xl text-ink">{words}</p>
        </div>
        <div className="rounded-lg border border-line bg-card p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Hashtags</p>
          <p className={`mt-1 font-display text-3xl ${tooManyHashtags ? "text-red-700" : "text-ink"}`}>
            {hashtags} / 30
          </p>
        </div>
        <div className="rounded-lg border border-line bg-card p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Mentions and emoji</p>
          <p className="mt-1 font-display text-3xl text-ink">{mentions} / {emojis}</p>
          <p className="mt-1 text-xs text-ink-soft">mentions / emoji</p>
        </div>
      </div>

      {mode === "bio" && lines > 4 && (
        <p className="mt-3 text-sm text-ink">
          Instagram bios typically show up to 4 lines before wrapping differently on some devices. You are using {lines} lines.
        </p>
      )}

      {tooManyHashtags && (
        <p className="mt-3 text-sm text-ink">
          Instagram allows a maximum of 30 hashtags per caption. Captions with more than this will fail to post.
        </p>
      )}

      {hashtagWarning && !tooManyHashtags && (
        <p className="mt-3 text-sm text-ink-soft">
          You are using {hashtags} hashtags. Many creators find 3 to 8 relevant hashtags perform as well as a long list, with less visual clutter.
        </p>
      )}

      {mode === "caption" && previewText !== null && (
        <div className="mt-6 rounded-lg border border-line bg-paper-dim p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            What shows before &quot;more&quot; in the feed
          </p>
          <p className="mt-2 text-sm text-ink">
            {previewText}
            <span className="text-ink-soft">... more</span>
          </p>
          <p className="mt-2 text-xs text-ink-soft">
            Instagram cuts captions to roughly the first {FEED_PREVIEW_CHARS} characters in feed view before showing &quot;more&quot;. Put your strongest line first.
          </p>
        </div>
      )}

      {overLimit && (
        <p className="mt-4 text-sm text-ink">
          This {limit.label.toLowerCase()} is {Math.abs(remaining)} characters over the {limit.chars} character limit. Instagram will not save it until you shorten it.
        </p>
      )}
    </div>
  );
}
