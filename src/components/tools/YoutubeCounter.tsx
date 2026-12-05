"use client";

import { useMemo, useState } from "react";

const TITLE_LIMIT = 100;
const DESC_LIMIT = 5000;

// YouTube typically shows about 60-70 characters of a title before
// truncating in search results and suggested videos, and the
// description shows roughly the first 125-150 characters before
// the "Show more" link
const TITLE_SEARCH_PREVIEW = 70;
const DESC_PREVIEW = 140;

function countHashtags(text: string) {
  const matches = text.match(/#[\w]+/g);
  return matches ? matches.length : 0;
}

function truncate(text: string, limit: number) {
  if (text.length <= limit) return null;
  let cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > limit - 12) cut = cut.slice(0, lastSpace);
  return cut;
}

export default function YoutubeCounter() {
  const [title, setTitle] = useState("Free GPA Calculator Tutorial, How to Track Your Grades in 2 Minutes");
  const [description, setDescription] = useState(
    "Learn how to calculate your GPA instantly with this free online tool. In this video, I walk through entering courses, credits and grades, and show how the planning tab tells you exactly what GPA you need in future courses to hit your target. No account required.\n\nTry the calculator here: elvyy.com/tools/gpa-calculator\n\n#gpacalculator #studytips #college"
  );

  const titleChars = title.length;
  const descChars = description.length;
  const descWords = description.trim() === "" ? 0 : description.trim().split(/\s+/).length;
  const hashtags = countHashtags(description);

  const titleOver = titleChars > TITLE_LIMIT;
  const descOver = descChars > DESC_LIMIT;

  const titlePreview = useMemo(() => truncate(title, TITLE_SEARCH_PREVIEW), [title]);
  const descPreview = useMemo(() => truncate(description.replace(/\n+/g, " "), DESC_PREVIEW), [description]);

  const tooManyHashtags = hashtags > 15;
  const hashtagHeavy = hashtags > 3 && !tooManyHashtags;

  return (
    <div>
      <div>
        <label className="block text-xs text-ink-soft">
          Video title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Type your video title here"
            className="mt-1 w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </label>
        <div className="mt-2 flex items-baseline gap-3">
          <p className={`font-mono text-sm ${titleOver ? "text-red-700" : "text-ink-soft"}`}>
            {titleChars} / {TITLE_LIMIT} characters
          </p>
          {titleOver && (
            <span className="text-xs text-ink">{titleChars - TITLE_LIMIT} over the limit</span>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-xs text-ink-soft">
          Video description
          <textarea
            rows={8}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Type your video description here"
            className="mt-1 w-full rounded border border-line bg-card px-3 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </label>
        <div className="mt-2 flex flex-wrap items-baseline gap-3">
          <p className={`font-mono text-sm ${descOver ? "text-red-700" : "text-ink-soft"}`}>
            {descChars} / {DESC_LIMIT} characters
          </p>
          {descOver && (
            <span className="text-xs text-ink">{descChars - DESC_LIMIT} over the limit</span>
          )}
          <span className="text-xs text-ink-soft">{descWords} words</span>
          <span className={`text-xs ${tooManyHashtags ? "text-red-700" : "text-ink-soft"}`}>
            {hashtags} hashtags
          </span>
        </div>
      </div>

      {titleOver && (
        <p className="mt-4 text-sm text-ink">
          Your title is {titleChars - TITLE_LIMIT} characters over the 100 character limit. YouTube will not save it until you shorten it.
        </p>
      )}
      {descOver && (
        <p className="mt-2 text-sm text-ink">
          Your description is {descChars - DESC_LIMIT} characters over the 5000 character limit.
        </p>
      )}
      {tooManyHashtags && (
        <p className="mt-2 text-sm text-ink">
          You are using {hashtags} hashtags. YouTube only displays the first 3 hashtags above your video title, and treats more than 15 in a description as spam.
        </p>
      )}
      {hashtagHeavy && (
        <p className="mt-2 text-sm text-ink-soft">
          You are using {hashtags} hashtags. Only the first 3 show above your title, so put your most important ones early in the description.
        </p>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-line bg-paper-dim p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Title in search results and suggested videos
          </p>
          <div className="mt-3 flex gap-3 rounded-lg border border-line bg-card p-3">
            <div className="h-16 w-28 shrink-0 rounded bg-[--color-sage-light,theme(colors.sage.100)] opacity-60" />
            <div className="min-w-0">
              <p className="text-sm font-medium leading-snug text-ink">
                {titlePreview !== null ? (
                  <>
                    {titlePreview}
                    <span className="text-ink-soft">...</span>
                  </>
                ) : (
                  title || "Your video title"
                )}
              </p>
              <p className="mt-1 text-xs text-ink-soft">Channel name · 12K views · 3 days ago</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-ink-soft">
            YouTube typically shows about the first {TITLE_SEARCH_PREVIEW} characters of a title before truncating, though this varies slightly by screen size.
          </p>
        </div>

        <div className="rounded-lg border border-line bg-paper-dim p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Description before &quot;Show more&quot;
          </p>
          <div className="mt-3 rounded-lg border border-line bg-card p-3">
            <p className="text-sm text-ink">
              {descPreview !== null ? (
                <>
                  {descPreview}
                  <span className="text-ink-soft"> ...Show more</span>
                </>
              ) : (
                description.replace(/\n+/g, " ") || "Your video description"
              )}
            </p>
          </div>
          <p className="mt-3 text-xs text-ink-soft">
            Only the first {DESC_PREVIEW} characters or so show before viewers have to click &quot;Show more&quot;. Put links and key information early.
          </p>
        </div>
      </div>
    </div>
  );
}
