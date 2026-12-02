"use client";

import { useState } from "react";

type Mode = "wordsToPages" | "pagesToWords";
type Font = "times12" | "arial12" | "arial11" | "calibri11" | "times11";
type Spacing = "double" | "single" | "1.5";

const FONT_WPP: Record<Font, { label: string; single: number }> = {
  times12: { label: "Times New Roman, 12pt", single: 500 },
  arial12: { label: "Arial, 12pt", single: 470 },
  arial11: { label: "Arial, 11pt", single: 550 },
  calibri11: { label: "Calibri, 11pt", single: 560 },
  times11: { label: "Times New Roman, 11pt", single: 580 },
};

const SPACING_FACTOR: Record<Spacing, number> = {
  single: 1,
  "1.5": 0.67,
  double: 0.5,
};

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

export default function WordToPageCalculator() {
  const [mode, setMode] = useState<Mode>("wordsToPages");
  const [words, setWords] = useState("1500");
  const [pages, setPages] = useState("3");
  const [font, setFont] = useState<Font>("times12");
  const [spacing, setSpacing] = useState<Spacing>("double");

  const wordsPerPage = FONT_WPP[font].single * SPACING_FACTOR[spacing];

  const w = num(words);
  const p = num(pages);
  const wordsOk = Number.isFinite(w) && w >= 0;
  const pagesOk = Number.isFinite(p) && p >= 0;

  const pagesResult = wordsOk ? w / wordsPerPage : null;
  const wordsResult = pagesOk ? p * wordsPerPage : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["wordsToPages", "Words to pages"],
            ["pagesToWords", "Pages to words"],
          ] as [Mode, string][]
        ).map(([value, label]) => (
          <button
            key={value}
            onClick={() => setMode(value)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              mode === value
                ? "border-sage-deep bg-sage-deep text-paper"
                : "border-line text-ink-soft hover:border-sage"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {mode === "wordsToPages" ? (
          <label className="block text-xs text-ink-soft">
            Word count
            <input
              type="number"
              min="0"
              value={words}
              onChange={(e) => setWords(e.target.value)}
              className={`${inputCls} mt-1`}
            />
          </label>
        ) : (
          <label className="block text-xs text-ink-soft">
            Number of pages
            <input
              type="number"
              min="0"
              step="0.1"
              value={pages}
              onChange={(e) => setPages(e.target.value)}
              className={`${inputCls} mt-1`}
            />
          </label>
        )}

        <label className="block text-xs text-ink-soft">
          Font and size
          <select
            value={font}
            onChange={(e) => setFont(e.target.value as Font)}
            className={`${inputCls} mt-1`}
          >
            {(Object.keys(FONT_WPP) as Font[]).map((f) => (
              <option key={f} value={f}>
                {FONT_WPP[f].label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs text-ink-soft">
          Line spacing
          <select
            value={spacing}
            onChange={(e) => setSpacing(e.target.value as Spacing)}
            className={`${inputCls} mt-1`}
          >
            <option value="single">Single spaced</option>
            <option value="1.5">1.5 spaced</option>
            <option value="double">Double spaced</option>
          </select>
        </label>
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        These are estimates based on typical margins of 1 inch. Actual page count can vary with headings, images and paragraph breaks.
      </p>

      <div className="mt-8">
        {mode === "wordsToPages" ? (
          !wordsOk ? (
            <p className="text-sm text-ink-soft">Enter a word count of zero or more.</p>
          ) : (
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Estimated pages
              </p>
              <p className="mt-1 font-display text-5xl text-ink">
                {pagesResult!.toFixed(1)}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                {w} words at about {Math.round(wordsPerPage)} words per page
              </p>
            </div>
          )
        ) : !pagesOk ? (
          <p className="text-sm text-ink-soft">Enter a page count of zero or more.</p>
        ) : (
          <div className="rounded-lg border border-line bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              Estimated word count
            </p>
            <p className="mt-1 font-display text-5xl text-ink">
              {Math.round(wordsResult!)}
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              {p} pages at about {Math.round(wordsPerPage)} words per page
            </p>
          </div>
        )}
      </div>

      <div className="mt-8 overflow-x-auto">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          Quick reference, double spaced, Times New Roman 12pt
        </p>
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Pages</th>
              <th className="pb-2 font-normal">Words</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 5, 10, 15, 20].map((pg) => (
              <tr key={pg} className="border-b border-line">
                <td className="py-2 pr-3 text-ink">{pg}</td>
                <td className="py-2 text-ink">{Math.round(pg * 250)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
