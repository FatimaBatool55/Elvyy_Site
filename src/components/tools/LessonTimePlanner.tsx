"use client";

import { useState } from "react";

type Segment = { id: number; name: string; minutes: string };

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-2 py-1.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

let nextId = 6;

const DEFAULT_SEGMENTS: Segment[] = [
  { id: 1, name: "Warm-up and review", minutes: "5" },
  { id: 2, name: "Introduce new concept", minutes: "15" },
  { id: 3, name: "Guided practice", minutes: "15" },
  { id: 4, name: "Independent work", minutes: "10" },
  { id: 5, name: "Wrap-up and recap", minutes: "5" },
];

export default function LessonTimePlanner() {
  const [segments, setSegments] = useState<Segment[]>(DEFAULT_SEGMENTS);
  const [periodLength, setPeriodLength] = useState("50");

  const period = num(periodLength);
  const periodOk = Number.isFinite(period) && period > 0;

  const rows = segments.map((s) => {
    const m = num(s.minutes);
    const valid = Number.isFinite(m) && m >= 0;
    return { ...s, minutesNum: valid ? m : 0, valid };
  });

  const allValid = rows.every((r) => r.valid) && rows.length > 0;
  const totalMinutes = rows.reduce((s, r) => s + r.minutesNum, 0);
  const diff = periodOk ? period - totalMinutes : null;

  function updateSegment(id: number, key: "name" | "minutes", value: string) {
    setSegments((prev) => prev.map((s) => (s.id === id ? { ...s, [key]: value } : s)));
  }

  function scaleToFit() {
    if (!periodOk || totalMinutes <= 0) return;
    const factor = period / totalMinutes;
    setSegments((prev) =>
      prev.map((s) => {
        const m = num(s.minutes);
        if (!Number.isFinite(m) || m <= 0) return s;
        return { ...s, minutes: String(Math.round(m * factor)) };
      })
    );
  }

  return (
    <div>
      <label className="block max-w-xs text-xs text-ink-soft">
        Total class period length
        <span className="ml-1 opacity-60">(minutes)</span>
        <input
          type="number"
          min="0"
          value={periodLength}
          onChange={(e) => setPeriodLength(e.target.value)}
          className={`${inputCls} mt-1`}
        />
      </label>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Segment</th>
              <th className="pb-2 pr-3 font-normal">Minutes</th>
              <th className="pb-2 pr-3 font-normal">Share of period</th>
              <th className="pb-2 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s.id} className="border-b border-line">
                <td className="py-2 pr-3">
                  <input className={inputCls} value={s.name} onChange={(e) => updateSegment(s.id, "name", e.target.value)} />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="0"
                    className={inputCls}
                    value={s.minutes}
                    onChange={(e) => updateSegment(s.id, "minutes", e.target.value)}
                  />
                </td>
                <td className="py-2 pr-3 text-ink-soft">
                  {periodOk && totalMinutes > 0 ? `${((s.minutesNum / period) * 100).toFixed(0)}%` : "—"}
                </td>
                <td className="py-2">
                  {segments.length > 1 && (
                    <button
                      onClick={() => setSegments((prev) => prev.filter((x) => x.id !== s.id))}
                      aria-label="Remove segment"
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

      {segments.length < 15 && (
        <button
          onClick={() =>
            setSegments((prev) => [...prev, { id: nextId++, name: `Segment ${prev.length + 1}`, minutes: "5" }])
          }
          className="mt-3 font-mono text-xs uppercase tracking-wide text-sage-deep hover:underline"
        >
          + Add segment
        </button>
      )}
      <p className="mt-2 text-xs text-ink-soft">These are example segments. Replace them with your own lesson plan.</p>

      <div className="mt-8">
        {!allValid || !periodOk ? (
          <p className="text-sm text-ink-soft">Enter a valid period length and minutes for every segment.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Total planned</p>
                <p className="mt-1 font-display text-5xl text-ink">{totalMinutes} min</p>
                <p className="mt-1 text-xs text-ink-soft">out of {period} minute period</p>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                  {diff! > 0 ? "Time remaining" : diff! < 0 ? "Over the period" : "Exact fit"}
                </p>
                <p className={`mt-1 font-display text-5xl ${diff! < 0 ? "text-red-700" : "text-ink"}`}>
                  {Math.abs(diff!)} min
                </p>
              </div>
            </div>

            {diff! !== 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-paper-dim p-4">
                <p className="text-sm text-ink">
                  {diff! > 0
                    ? `You have ${diff} unplanned minutes left in the period.`
                    : `Your plan runs ${Math.abs(diff!)} minutes over the period length.`}
                </p>
                <button
                  onClick={scaleToFit}
                  className="rounded-lg border border-line px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-ink-soft hover:border-sage"
                >
                  Scale segments to fit exactly
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
