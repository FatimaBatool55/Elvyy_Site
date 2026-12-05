"use client";

import { useEffect, useRef, useState } from "react";

type Attendee = { id: number; label: string; annualSalary: string; count: string };

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-xs text-ink-soft">
      {label}
      <input
        type="number"
        inputMode="decimal"
        min="0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} mt-1`}
      />
    </label>
  );
}

const HOURS_PER_YEAR = 2080; // 40 hours/week x 52 weeks, the standard convention

let nextId = 3;

function formatMoney(n: number, currency: string) {
  return `${currency}${n.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

export default function MeetingCostCalculator() {
  const [currency, setCurrency] = useState("$");
  const [groups, setGroups] = useState<Attendee[]>([
    { id: 1, label: "Managers", annualSalary: "90000", count: "2" },
    { id: 2, label: "Team members", annualSalary: "60000", count: "5" },
  ]);
  const [durationMinutes, setDurationMinutes] = useState("30");
  const [overheadPercent, setOverheadPercent] = useState("30");

  const [running, setRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds((s) => s + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const overhead = num(overheadPercent);
  const overheadOk = Number.isFinite(overhead) && overhead >= 0;

  const groupRates = groups.map((g) => {
    const salary = num(g.annualSalary);
    const count = num(g.count);
    const valid = Number.isFinite(salary) && salary >= 0 && Number.isInteger(count) && count >= 0;
    const baseHourly = valid ? salary / HOURS_PER_YEAR : 0;
    const loadedHourly = valid && overheadOk ? baseHourly * (1 + overhead / 100) : baseHourly;
    return { ...g, valid, baseHourly, loadedHourly, count: valid ? count : 0 };
  });

  const allValid = groupRates.every((g) => g.valid) && overheadOk && groups.length > 0;
  const totalPeople = groupRates.reduce((s, g) => s + g.count, 0);
  const costPerMinute = groupRates.reduce((s, g) => s + (g.loadedHourly * g.count) / 60, 0);
  const costPerSecond = costPerMinute / 60;

  const duration = num(durationMinutes);
  const durationOk = Number.isFinite(duration) && duration > 0;
  const plannedCost = allValid && durationOk ? costPerMinute * duration : null;

  const liveCost = allValid ? costPerSecond * elapsedSeconds : 0;

  function updateGroup(id: number, key: keyof Attendee, value: string) {
    setGroups((prev) => prev.map((g) => (g.id === id ? { ...g, [key]: value } : g)));
  }

  function formatTimer(totalSeconds: number) {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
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
        <Field label="Overhead" value={overheadPercent} onChange={setOverheadPercent} />
        <p className="max-w-xs text-xs text-ink-soft">
          Overhead accounts for benefits, taxes and office costs on top of salary, commonly estimated at 25 to 35%.
        </p>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Role or group</th>
              <th className="pb-2 pr-3 font-normal">Average annual salary</th>
              <th className="pb-2 pr-3 font-normal">Number of people</th>
              <th className="pb-2 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => (
              <tr key={g.id} className="border-b border-line">
                <td className="py-2 pr-3">
                  <input
                    className={inputCls}
                    value={g.label}
                    onChange={(e) => updateGroup(g.id, "label", e.target.value)}
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="0"
                    className={inputCls}
                    value={g.annualSalary}
                    onChange={(e) => updateGroup(g.id, "annualSalary", e.target.value)}
                  />
                </td>
                <td className="py-2 pr-3">
                  <input
                    type="number"
                    min="0"
                    className={inputCls}
                    value={g.count}
                    onChange={(e) => updateGroup(g.id, "count", e.target.value)}
                  />
                </td>
                <td className="py-2">
                  {groups.length > 1 && (
                    <button
                      onClick={() => setGroups((prev) => prev.filter((x) => x.id !== g.id))}
                      aria-label="Remove group"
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

      {groups.length < 10 && (
        <button
          onClick={() =>
            setGroups((prev) => [
              ...prev,
              { id: nextId++, label: `Group ${prev.length + 1}`, annualSalary: "60000", count: "1" },
            ])
          }
          className="mt-3 font-mono text-xs uppercase tracking-wide text-sage-deep hover:underline"
        >
          + Add role or group
        </button>
      )}
      <p className="mt-2 text-xs text-ink-soft">These are example salaries. Replace them with your own figures.</p>

      <div className="mt-8">
        {!allValid ? (
          <p className="text-sm text-ink-soft">Enter a positive salary and a whole number of people for every row.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Cost per minute</p>
              <p className="mt-1 font-display text-4xl text-ink">{formatMoney(costPerMinute, currency)}</p>
              <p className="mt-1 text-xs text-ink-soft">{totalPeople} people combined</p>
            </div>
            <div className="rounded-lg border border-line bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Cost per hour</p>
              <p className="mt-1 font-display text-3xl text-ink">{formatMoney(costPerMinute * 60, currency)}</p>
            </div>
            <div className="rounded-lg border border-line bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Planned meeting cost</p>
              <div className="mt-1 flex items-baseline gap-2">
                <input
                  type="number"
                  min="0"
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(e.target.value)}
                  className="w-16 rounded border border-line bg-card px-2 py-1 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage"
                />
                <span className="text-xs text-ink-soft">minutes</span>
              </div>
              <p className="mt-1 font-display text-2xl text-ink">
                {plannedCost !== null ? formatMoney(plannedCost, currency) : "—"}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          Live meeting timer
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="rounded-lg border border-line bg-card px-6 py-4">
            <p className="font-mono text-4xl text-ink">{formatTimer(elapsedSeconds)}</p>
          </div>
          <div className="rounded-lg border border-line bg-card px-6 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Running cost</p>
            <p className="font-display text-3xl text-ink">{formatMoney(liveCost, currency)}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setRunning((r) => !r)}
              disabled={!allValid}
              className="rounded-lg bg-sage-deep px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-paper hover:opacity-90 disabled:opacity-40"
            >
              {running ? "Pause" : "Start"}
            </button>
            <button
              onClick={() => {
                setRunning(false);
                setElapsedSeconds(0);
              }}
              className="rounded-lg border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wide text-ink-soft hover:border-sage"
            >
              Reset
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-ink-soft">
          Start this timer when the meeting begins to watch the real cost add up, based on the people and salaries entered above.
        </p>
      </div>
    </div>
  );
}
