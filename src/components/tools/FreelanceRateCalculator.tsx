"use client";

import { useState } from "react";

type Mode = "quote" | "perWordToHourly" | "takeHome";

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

function Field({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block text-xs text-ink-soft">
      {label}
      {hint && <span className="ml-1 opacity-60">({hint})</span>}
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

const PLATFORM_FEES: Record<string, { label: string; rate: number }> = {
  none: { label: "No platform, direct client", rate: 0 },
  upwork: { label: "Upwork (10%)", rate: 10 },
  fiverr: { label: "Fiverr (20%)", rate: 20 },
  freelancer: { label: "Freelancer.com (10%)", rate: 10 },
  custom: { label: "Custom fee", rate: 0 },
};

export default function FreelanceRateCalculator() {
  const [mode, setMode] = useState<Mode>("quote");

  const [hourlyRate, setHourlyRate] = useState("25");
  const [estHours, setEstHours] = useState("8");
  const [buffer, setBuffer] = useState("20");

  const [wordRate, setWordRate] = useState("0.05");
  const [wordsPerHour, setWordsPerHour] = useState("500");

  const [takeHomeAmount, setTakeHomeAmount] = useState("500");
  const [platform, setPlatform] = useState("upwork");
  const [customFee, setCustomFee] = useState("15");

  const hr = num(hourlyRate), eh = num(estHours), buf = num(buffer);
  const quoteOk = Number.isFinite(hr) && hr > 0 && Number.isFinite(eh) && eh > 0 && Number.isFinite(buf) && buf >= 0;
  const bufferedHours = quoteOk ? eh * (1 + buf / 100) : null;
  const quoteTotal = quoteOk ? bufferedHours! * hr : null;

  const wr = num(wordRate), wph = num(wordsPerHour);
  const wordOk = Number.isFinite(wr) && wr > 0 && Number.isFinite(wph) && wph > 0;
  const equivalentHourly = wordOk ? wr * wph : null;

  const amt = num(takeHomeAmount);
  const feeRate = platform === "custom" ? num(customFee) : PLATFORM_FEES[platform].rate;
  const takeHomeOk = Number.isFinite(amt) && amt >= 0 && Number.isFinite(feeRate) && feeRate >= 0;
  const feeAmount = takeHomeOk ? (amt * feeRate) / 100 : null;
  const netAmount = takeHomeOk ? amt - feeAmount! : null;
  const neededGross = takeHomeOk && feeRate < 100 ? amt / (1 - feeRate / 100) : null;

  const modes: { key: Mode; label: string }[] = [
    { key: "quote", label: "Project quote from hourly rate" },
    { key: "perWordToHourly", label: "Per-word rate to hourly equivalent" },
    { key: "takeHome", label: "Take-home after platform fees" },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {modes.map((m) => (
          <button
            key={m.key}
            onClick={() => setMode(m.key)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
              mode === m.key
                ? "border-sage-deep bg-sage-deep text-paper"
                : "border-line text-ink-soft hover:border-sage"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "quote" && (
        <div className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Your hourly rate" hint="USD" value={hourlyRate} onChange={setHourlyRate} />
            <Field label="Estimated hours" value={estHours} onChange={setEstHours} />
            <Field label="Buffer" hint="% extra for surprises" value={buffer} onChange={setBuffer} />
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Add a buffer for revisions, client calls and the unexpected. Most freelancers underestimate hours by 20 to 40 percent.
          </p>
          <div className="mt-8">
            {!quoteOk ? (
              <p className="text-sm text-ink-soft">Enter a positive hourly rate and estimated hours.</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-line bg-card p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Quote the client</p>
                  <p className="mt-1 font-display text-5xl text-ink">${quoteTotal!.toFixed(2)}</p>
                </div>
                <div className="rounded-lg border border-line bg-card p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Hours with buffer</p>
                  <p className="mt-1 font-display text-3xl text-ink">{bufferedHours!.toFixed(1)}</p>
                  <p className="mt-1 text-xs text-ink-soft">{eh} estimated plus {buf}% buffer</p>
                </div>
                <div className="rounded-lg border border-line bg-card p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Without buffer</p>
                  <p className="mt-1 font-display text-3xl text-ink">${(eh * hr).toFixed(2)}</p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Buffer adds ${(quoteTotal! - eh * hr).toFixed(2)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {mode === "perWordToHourly" && (
        <div className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Rate per word" hint="USD" value={wordRate} onChange={setWordRate} />
            <Field label="Your typical words per hour" value={wordsPerHour} onChange={setWordsPerHour} />
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Words per hour includes research and editing time, not just typing speed. Most writers manage 300 to 600 words per hour for well-researched content.
          </p>
          <div className="mt-8">
            {!wordOk ? (
              <p className="text-sm text-ink-soft">Enter a positive rate per word and words per hour.</p>
            ) : (
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                  Equivalent hourly rate
                </p>
                <p className="mt-1 font-display text-5xl text-ink">${equivalentHourly!.toFixed(2)}</p>
                <p className="mt-1 text-xs text-ink-soft">
                  ${wr} per word at {wph} words per hour
                </p>
              </div>
            )}
          </div>
          <div className="mt-4 overflow-x-auto">
            <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              Common per-word rates at {wordOk ? wph : 500} words per hour
            </p>
            <table className="w-full min-w-[320px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                  <th className="pb-2 pr-3 font-normal">Per word</th>
                  <th className="pb-2 font-normal">Hourly equivalent</th>
                </tr>
              </thead>
              <tbody>
                {[0.02, 0.05, 0.1, 0.15, 0.25, 0.5].map((rate) => (
                  <tr key={rate} className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">${rate.toFixed(2)}</td>
                    <td className="py-2 text-ink">
                      ${(rate * (wordOk ? wph : 500)).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {mode === "takeHome" && (
        <div className="mt-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Project amount" hint="USD, before fees" value={takeHomeAmount} onChange={setTakeHomeAmount} />
            <label className="block text-xs text-ink-soft">
              Platform
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className={`${inputCls} mt-1`}
              >
                {Object.entries(PLATFORM_FEES).map(([key, p]) => (
                  <option key={key} value={key}>{p.label}</option>
                ))}
              </select>
            </label>
            {platform === "custom" && (
              <Field label="Fee percentage" value={customFee} onChange={setCustomFee} />
            )}
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            Fee rates are approximate and can change. Upwork and Freelancer.com typically charge a flat rate per client relationship, while Fiverr takes a flat 20 percent on every order. Always check the current fee on your platform.
          </p>
          <div className="mt-8">
            {!takeHomeOk ? (
              <p className="text-sm text-ink-soft">Enter a project amount of zero or more and a valid fee percentage.</p>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-lg border border-line bg-card p-6">
                    <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">You take home</p>
                    <p className="mt-1 font-display text-5xl text-ink">${netAmount!.toFixed(2)}</p>
                  </div>
                  <div className="rounded-lg border border-line bg-card p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Platform fee</p>
                    <p className="mt-1 font-display text-3xl text-ink">${feeAmount!.toFixed(2)}</p>
                    <p className="mt-1 text-xs text-ink-soft">{feeRate}% of ${amt.toFixed(2)}</p>
                  </div>
                  <div className="rounded-lg border border-line bg-card p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">To net this amount</p>
                    <p className="mt-1 font-display text-3xl text-ink">
                      ${neededGross !== null ? neededGross.toFixed(2) : "—"}
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">charge this instead to actually receive ${amt.toFixed(2)}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
