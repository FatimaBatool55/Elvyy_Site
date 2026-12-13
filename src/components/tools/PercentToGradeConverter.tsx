"use client";

import { useMemo, useState } from "react";

type Band = { id: number; grade: string; min: string };

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-2 py-1.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

let nextId = 100;

const DEFAULT_BANDS: Band[] = [
  { id: 1, grade: "A+", min: "97" },
  { id: 2, grade: "A", min: "93" },
  { id: 3, grade: "A-", min: "90" },
  { id: 4, grade: "B+", min: "87" },
  { id: 5, grade: "B", min: "83" },
  { id: 6, grade: "B-", min: "80" },
  { id: 7, grade: "C+", min: "77" },
  { id: 8, grade: "C", min: "73" },
  { id: 9, grade: "C-", min: "70" },
  { id: 10, grade: "D+", min: "67" },
  { id: 11, grade: "D", min: "63" },
  { id: 12, grade: "D-", min: "60" },
  { id: 13, grade: "F", min: "0" },
];

const PRESETS: { key: string; label: string; bands: Omit<Band, "id">[] }[] = [
  {
    key: "us-plusminus",
    label: "US scale with + / -",
    bands: DEFAULT_BANDS.map(({ grade, min }) => ({ grade, min })),
  },
  {
    key: "us-simple",
    label: "US simple scale",
    bands: [
      { grade: "A", min: "90" },
      { grade: "B", min: "80" },
      { grade: "C", min: "70" },
      { grade: "D", min: "60" },
      { grade: "F", min: "0" },
    ],
  },
  {
    key: "uk",
    label: "UK degree classification",
    bands: [
      { grade: "First", min: "70" },
      { grade: "Upper Second (2:1)", min: "60" },
      { grade: "Lower Second (2:2)", min: "50" },
      { grade: "Third", min: "40" },
      { grade: "Fail", min: "0" },
    ],
  },
];

function parseBands(bands: Band[]) {
  return bands
    .map((b) => ({ ...b, minNum: num(b.min) }))
    .filter((b) => Number.isFinite(b.minNum))
    .sort((a, b) => b.minNum - a.minNum);
}

export default function PercentToGradeConverter() {
  const [bands, setBands] = useState<Band[]>(DEFAULT_BANDS);
  const [percent, setPercent] = useState("88.5");

  const sorted = useMemo(() => parseBands(bands), [bands]);
  const p = num(percent);
  const pOk = Number.isFinite(p);

  const matched = useMemo(() => {
    if (!pOk || sorted.length === 0) return null;
    return sorted.find((b) => p >= b.minNum) ?? sorted[sorted.length - 1];
  }, [pOk, p, sorted]);

  const nextUp = useMemo(() => {
    if (!matched) return null;
    const idx = sorted.findIndex((b) => b.id === matched.id);
    return idx > 0 ? sorted[idx - 1] : null;
  }, [matched, sorted]);

  function updateBand(id: number, key: "grade" | "min", value: string) {
    setBands((prev) => prev.map((b) => (b.id === id ? { ...b, [key]: value } : b)));
  }

  function applyPreset(key: string) {
    const preset = PRESETS.find((p) => p.key === key);
    if (preset) {
      setBands(preset.bands.map((b) => ({ ...b, id: nextId++ })));
    }
  }

  return (
    <div>
      <label className="block max-w-xs text-xs text-ink-soft">
        Percent score
        <input
          type="number"
          inputMode="decimal"
          min="0"
          max="100"
          value={percent}
          onChange={(e) => setPercent(e.target.value)}
          className={`${inputCls} mt-1`}
        />
      </label>

      <div className="mt-8">
        {!matched ? (
          <p className="text-sm text-ink-soft">Enter a percent score and at least one grade band below.</p>
        ) : (
          <div className="rounded-lg border border-line bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Letter grade</p>
            <p className="mt-1 font-display text-5xl text-ink">{matched.grade}</p>
            <p className="mt-1 text-xs text-ink-soft">
              {percent}% falls at or above the {matched.minNum}% threshold for {matched.grade}
            </p>
            {nextUp && (
              <p className="mt-2 border-t border-line pt-2 text-sm text-ink">
                {(nextUp.minNum - p).toFixed(1)} more percentage points reaches {nextUp.grade}.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Grade scale</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((p) => (
              <button
                key={p.key}
                onClick={() => applyPreset(p.key)}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs uppercase tracking-wide text-ink-soft hover:border-sage"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[320px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                <th className="pb-2 pr-3 font-normal">Grade label</th>
                <th className="pb-2 pr-3 font-normal">Minimum percent</th>
                <th className="pb-2 font-normal"></th>
              </tr>
            </thead>
            <tbody>
              {bands.map((b) => (
                <tr key={b.id} className="border-b border-line">
                  <td className="py-2 pr-3">
                    <input className={inputCls} value={b.grade} onChange={(e) => updateBand(b.id, "grade", e.target.value)} />
                  </td>
                  <td className="py-2 pr-3">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      className={inputCls}
                      value={b.min}
                      onChange={(e) => updateBand(b.id, "min", e.target.value)}
                    />
                  </td>
                  <td className="py-2">
                    {bands.length > 1 && (
                      <button
                        onClick={() => setBands((prev) => prev.filter((x) => x.id !== b.id))}
                        aria-label="Remove grade"
                        className="text-ink-soft transition-colors hover:text-ink"
                      >
                        ✕
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {bands.length < 20 && (
          <button
            onClick={() => setBands((prev) => [...prev, { id: nextId++, grade: "New grade", min: "0" }])}
            className="mt-3 font-mono text-xs uppercase tracking-wide text-sage-deep hover:underline"
          >
            + Add grade band
          </button>
        )}
        <p className="mt-2 text-xs text-ink-soft">
          Edit any label or threshold to match your school, country or custom scale. Bands are automatically sorted by threshold, so the order you type them in does not matter.
        </p>
      </div>
    </div>
  );
}
