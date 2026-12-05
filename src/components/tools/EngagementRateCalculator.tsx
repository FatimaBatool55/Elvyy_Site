"use client";

import { useState } from "react";

type Mode = "followers" | "reach" | "impressions";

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

function benchmarkLabel(rate: number) {
  if (rate >= 6) return { label: "Excellent", desc: "Well above typical benchmarks for most platforms." };
  if (rate >= 3) return { label: "Good", desc: "Above the average range most creators see." };
  if (rate >= 1) return { label: "Average", desc: "Within the typical range for established accounts." };
  if (rate >= 0.5) return { label: "Below average", desc: "Lower than the typical range, but not unusual for larger accounts." };
  return { label: "Low", desc: "Well below the typical range. Larger accounts often see this naturally." };
}

export default function EngagementRateCalculator() {
  const [mode, setMode] = useState<Mode>("followers");

  const [likes, setLikes] = useState("450");
  const [comments, setComments] = useState("32");
  const [shares, setShares] = useState("18");
  const [saves, setSaves] = useState("25");

  const [followers, setFollowers] = useState("10000");
  const [reach, setReach] = useState("6500");
  const [impressions, setImpressions] = useState("9200");

  const l = num(likes), c = num(comments), s = num(shares), sv = num(saves);
  const engagementsValid =
    Number.isFinite(l) && l >= 0 &&
    Number.isFinite(c) && c >= 0 &&
    Number.isFinite(s) && s >= 0 &&
    Number.isFinite(sv) && sv >= 0;
  const totalEngagements = engagementsValid ? l + c + s + sv : null;

  const f = num(followers), r = num(reach), i = num(impressions);

  const denominator =
    mode === "followers" ? f : mode === "reach" ? r : i;
  const denominatorOk = Number.isFinite(denominator) && denominator > 0;

  const rate =
    totalEngagements !== null && denominatorOk
      ? (totalEngagements / denominator) * 100
      : null;

  const benchmark = rate !== null ? benchmarkLabel(rate) : null;

  const modes: { key: Mode; label: string; field: string }[] = [
    { key: "followers", label: "By followers", field: "Total followers" },
    { key: "reach", label: "By reach", field: "Reach (unique accounts)" },
    { key: "impressions", label: "By impressions", field: "Impressions (total views)" },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Likes" value={likes} onChange={setLikes} />
        <Field label="Comments" value={comments} onChange={setComments} />
        <Field label="Shares" value={shares} onChange={setShares} />
        <Field label="Saves" hint="optional, use 0 if not tracked" value={saves} onChange={setSaves} />
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        These are example numbers. Replace them with your own post data.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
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

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {mode === "followers" && (
          <Field label="Total followers" value={followers} onChange={setFollowers} />
        )}
        {mode === "reach" && (
          <Field label="Reach" hint="unique accounts reached" value={reach} onChange={setReach} />
        )}
        {mode === "impressions" && (
          <Field label="Impressions" hint="total views, repeats included" value={impressions} onChange={setImpressions} />
        )}
      </div>

      <div className="mt-8">
        {!engagementsValid ? (
          <p className="text-sm text-ink-soft">Enter whole numbers of zero or more for likes, comments, shares and saves.</p>
        ) : !denominatorOk ? (
          <p className="text-sm text-ink-soft">Enter a value above zero for the selected denominator.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Engagement rate</p>
                <p className="mt-1 font-display text-5xl text-ink">{rate!.toFixed(2)}%</p>
                <p className="mt-1 text-xs text-ink-soft">
                  {totalEngagements} total engagements divided by{" "}
                  {mode === "followers" ? "followers" : mode === "reach" ? "reach" : "impressions"} ({denominator})
                </p>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">How this compares</p>
                <p className="mt-1 font-display text-3xl text-ink">{benchmark!.label}</p>
                <p className="mt-1 text-xs text-ink-soft">{benchmark!.desc}</p>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                    <th className="pb-2 pr-3 font-normal">Metric</th>
                    <th className="pb-2 font-normal">Share of total engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Likes", value: l },
                    { name: "Comments", value: c },
                    { name: "Shares", value: s },
                    { name: "Saves", value: sv },
                  ].map((row) => (
                    <tr key={row.name} className="border-b border-line">
                      <td className="py-2 pr-3 text-ink">{row.name}</td>
                      <td className="py-2 text-ink">
                        {row.value} ({totalEngagements! > 0 ? ((row.value / totalEngagements!) * 100).toFixed(1) : "0.0"}%)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 overflow-x-auto">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          General engagement rate benchmarks
        </p>
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Rate</th>
              <th className="pb-2 font-normal">General rating</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["6% and above", "Excellent"],
              ["3% to 6%", "Good"],
              ["1% to 3%", "Average"],
              ["0.5% to 1%", "Below average"],
              ["Below 0.5%", "Low"],
            ].map(([range, label]) => (
              <tr key={range} className="border-b border-line">
                <td className="py-2 pr-3 text-ink">{range}</td>
                <td className="py-2 text-ink-soft">{label}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-ink-soft">
          These ranges are a general guide and vary by platform, niche and account size. Larger accounts naturally see lower rates than smaller, highly engaged ones.
        </p>
      </div>
    </div>
  );
}
