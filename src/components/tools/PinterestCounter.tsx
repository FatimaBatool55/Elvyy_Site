"use client";

import { useMemo, useState } from "react";

const TITLE_LIMIT = 100;
const DESC_LIMIT = 500;

// Pinterest typically truncates titles around 40 to 42 characters and
// descriptions around 50 to 60 characters in the main feed grid view
const TITLE_FEED_PREVIEW = 40;
const DESC_FEED_PREVIEW = 55;

function countHashtags(text: string) {
  const matches = text.match(/#[\w]+/g);
  return matches ? matches.length : 0;
}

function truncate(text: string, limit: number) {
  if (text.length <= limit) return null;
  let cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > limit - 10) cut = cut.slice(0, lastSpace);
  return cut;
}

export default function PinterestCounter() {
  const [title, setTitle] = useState("Free GPA Calculator for College Students, No Login Needed");
  const [description, setDescription] = useState(
    "Calculate your GPA instantly with this free online tool. Enter your courses, credits and grades to see your grade point average and plan what you need in future courses. No account required, unlimited use. #gpacalculator #collegetips #studytools"
  );

  const titleChars = title.length;
  const descChars = description.length;
  const descWords = description.trim() === "" ? 0 : description.trim().split(/\s+/).length;
  const hashtags = countHashtags(description);

  const titleOver = titleChars > TITLE_LIMIT;
  const descOver = descChars > DESC_LIMIT;

  const titlePreview = useMemo(() => truncate(title, TITLE_FEED_PREVIEW), [title]);
  const descPreview = useMemo(() => truncate(description, DESC_FEED_PREVIEW), [description]);

  const tooManyHashtags = hashtags > 20;
  const hashtagHeavy = hashtags > 10 && !tooManyHashtags;

  return (
    <div>
      <div>
        <label className="block text-xs text-ink-soft">
          Pin title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Type your pin title here"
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
          Pin description
          <textarea
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Type your pin description here"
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
          Your title is {titleChars - TITLE_LIMIT} characters over the 100 character limit. Pinterest will cut it off at save.
        </p>
      )}
      {descOver && (
        <p className="mt-2 text-sm text-ink">
          Your description is {descChars - DESC_LIMIT} characters over the 500 character limit.
        </p>
      )}
      {tooManyHashtags && (
        <p className="mt-2 text-sm text-ink">
          You are using {hashtags} hashtags. Pinterest recommends keeping hashtags focused, and more than 20 rarely helps reach.
        </p>
      )}
      {hashtagHeavy && (
        <p className="mt-2 text-sm text-ink-soft">
          You are using {hashtags} hashtags. Many creators find 2 to 5 specific, relevant hashtags work as well as a long list.
        </p>
      )}

      <div className="mt-8 rounded-lg border border-line bg-paper-dim p-4">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          How this looks in the Pinterest grid
        </p>
        <div className="mt-3 max-w-xs rounded-lg border border-line bg-card p-3">
          <div className="aspect-[2/3] w-full rounded bg-[--color-sage-light,theme(colors.sage.100)] opacity-60" />
          <p className="mt-2 text-sm font-medium text-ink">
            {titlePreview !== null ? (
              <>
                {titlePreview}
                <span className="text-ink-soft">...</span>
              </>
            ) : (
              title || "Your pin title"
            )}
          </p>
          <p className="mt-1 text-xs text-ink-soft">
            {descPreview !== null ? (
              <>
                {descPreview}
                <span>...</span>
              </>
            ) : (
              description || "Your pin description"
            )}
          </p>
        </div>
        <p className="mt-3 text-xs text-ink-soft">
          Pinterest typically shows only the first 40 or so characters of a title and about 55 characters of a description in the main grid, before someone clicks into the pin. Put your clearest, most specific words first.
        </p>
      </div>
    </div>
  );
}
