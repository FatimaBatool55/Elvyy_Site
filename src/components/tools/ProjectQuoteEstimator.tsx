"use client";

import { useState } from "react";

type Task = { id: number; name: string; hours: string; rate: string };

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-2 py-1.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

let nextId = 4;

export default function ProjectQuoteEstimator() {
  const [currency, setCurrency] = useState("$");
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, name: "Discovery and planning", hours: "3", rate: "40" },
    { id: 2, name: "Design", hours: "6", rate: "40" },
    { id: 3, name: "Build and revisions", hours: "10", rate: "40" },
  ]);
  const [bufferPercent, setBufferPercent] = useState("20");
  const [depositPercent, setDepositPercent] = useState("50");

  const buf = num(bufferPercent);
  const dep = num(depositPercent);
  const bufOk = Number.isFinite(buf) && buf >= 0;
  const depOk = Number.isFinite(dep) && dep >= 0 && dep <= 100;

  const rows = tasks.map((t) => {
    const h = num(t.hours);
    const r = num(t.rate);
    const valid = Number.isFinite(h) && h >= 0 && Number.isFinite(r) && r >= 0;
    return { ...t, hoursNum: valid ? h : 0, rateNum: valid ? r : 0, valid };
  });

  const allValid = rows.every((r) => r.valid) && bufOk && depOk && rows.length > 0;

  const baseHours = rows.reduce((s, r) => s + r.hoursNum, 0);
  const baseCost = rows.reduce((s, r) => s + r.hoursNum * r.rateNum, 0);
  const bufferHours = baseHours * (buf / 100);
  const bufferCost = baseCost * (buf / 100);
  const totalHours = baseHours + bufferHours;
  const totalQuote = baseCost + bufferCost;
  const depositAmount = (totalQuote * dep) / 100;
  const remainingAmount = totalQuote - depositAmount;

  function updateTask(id: number, key: keyof Task, value: string) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, [key]: value } : t)));
  }

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <label className="block text-xs text-ink-soft">
          Currency symbol
          <input
            type="text"
            value={currency}
            onChange={(e) => setCurrency(e.target.value.slice(0, 3))}
            className={`${inputCls} mt-1 w-20`}
          />
        </label>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Task</th>
              <th className="pb-2 pr-3 font-normal">Estimated hours</th>
              <th className="pb-2 pr-3 font-normal">Hourly rate</th>
              <th className="pb-2 pr-3 font-normal">Subtotal</th>
              <th className="pb-2 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((t) => (
              <tr key={t.id} className="border-b border-line">
                <td className="py-2 pr-3">
                  <input className={inputCls} value={t.name} onChange={(e) => updateTask(t.id, "name", e.target.value)} />
                </td>
                <td className="py-2 pr-3">
                  <input type="number" min="0" className={inputCls} value={t.hours} onChange={(e) => updateTask(t.id, "hours", e.target.value)} />
                </td>
                <td className="py-2 pr-3">
                  <input type="number" min="0" className={inputCls} value={t.rate} onChange={(e) => updateTask(t.id, "rate", e.target.value)} />
                </td>
                <td className="py-2 pr-3 text-ink">
                  {t.valid ? `${currency}${(t.hoursNum * t.rateNum).toFixed(2)}` : "—"}
                </td>
                <td className="py-2">
                  {tasks.length > 1 && (
                    <button
                      onClick={() => setTasks((prev) => prev.filter((x) => x.id !== t.id))}
                      aria-label="Remove task"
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

      {tasks.length < 20 && (
        <button
          onClick={() =>
            setTasks((prev) => [
              ...prev,
              { id: nextId++, name: `Task ${prev.length + 1}`, hours: "", rate: prev[prev.length - 1]?.rate ?? "40" },
            ])
          }
          className="mt-3 font-mono text-xs uppercase tracking-wide text-sage-deep hover:underline"
        >
          + Add task
        </button>
      )}
      <p className="mt-2 text-xs text-ink-soft">These are example tasks. Replace them with your own project breakdown.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block text-xs text-ink-soft">
          Buffer
          <span className="ml-1 opacity-60">(% extra for revisions and surprises)</span>
          <input
            type="number"
            min="0"
            value={bufferPercent}
            onChange={(e) => setBufferPercent(e.target.value)}
            className={`${inputCls} mt-1`}
          />
        </label>
        <label className="block text-xs text-ink-soft">
          Deposit required
          <span className="ml-1 opacity-60">(% upfront before starting)</span>
          <input
            type="number"
            min="0"
            max="100"
            value={depositPercent}
            onChange={(e) => setDepositPercent(e.target.value)}
            className={`${inputCls} mt-1`}
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        A buffer of 15 to 30 percent is common since almost every project takes longer than the first estimate once revisions and client feedback are included.
      </p>

      <div className="mt-8">
        {!allValid ? (
          <p className="text-sm text-ink-soft">Enter valid hours and rates for every task, plus a buffer and deposit percentage.</p>
        ) : (
          <>
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Quote the client</p>
              <p className="mt-1 font-display text-5xl text-ink">
                {currency}
                {totalQuote.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                {totalHours.toFixed(1)} total hours, including {bufferHours.toFixed(1)} hours of buffer
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Base estimate</p>
                <p className="mt-1 font-display text-2xl text-ink">
                  {currency}
                  {baseCost.toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{baseHours} hours before buffer</p>
              </div>
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Buffer added</p>
                <p className="mt-1 font-display text-2xl text-ink">
                  {currency}
                  {bufferCost.toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-ink-soft">{buf}% on top of base</p>
              </div>
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Effective hourly rate</p>
                <p className="mt-1 font-display text-2xl text-ink">
                  {currency}
                  {(totalQuote / totalHours).toFixed(2)}
                </p>
              </div>
            </div>

            {dep > 0 && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-paper-dim p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                    Deposit due upfront ({dep}%)
                  </p>
                  <p className="mt-1 font-display text-2xl text-ink">
                    {currency}
                    {depositAmount.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-paper-dim p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                    Remaining on completion
                  </p>
                  <p className="mt-1 font-display text-2xl text-ink">
                    {currency}
                    {remainingAmount.toFixed(2)}
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
