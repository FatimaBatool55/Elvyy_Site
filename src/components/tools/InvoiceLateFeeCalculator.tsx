"use client";

import { useEffect, useMemo, useState } from "react";

const num = (s: string) => (s.trim() === "" ? NaN : Number(s));

const inputCls =
  "w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

function Field({
  label,
  hint,
  value,
  onChange,
  type = "number",
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block text-xs text-ink-soft">
      {label}
      {hint && <span className="ml-1 opacity-60">({hint})</span>}
      <input
        type={type}
        inputMode={type === "number" ? "decimal" : undefined}
        min={type === "number" ? "0" : undefined}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${inputCls} mt-1`}
      />
    </label>
  );
}

function parseISO(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

function toISO(d: Date) {
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

function diffDays(a: Date, b: Date) {
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

const fmt = (d: Date) =>
  d.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });

type FeeMode = "flat" | "percentOnce" | "percentPerPeriod";

export default function InvoiceLateFeeCalculator() {
  const [currency, setCurrency] = useState("$");
  const [invoiceAmount, setInvoiceAmount] = useState("1200");
  const [issueDate, setIssueDate] = useState("");
  const [termsDays, setTermsDays] = useState("30");
  const [asOfDate, setAsOfDate] = useState("");

  const [feeMode, setFeeMode] = useState<FeeMode>("percentPerPeriod");
  const [flatFee, setFlatFee] = useState("50");
  const [feePercent, setFeePercent] = useState("1.5");
  const [periodDays, setPeriodDays] = useState("30");
  const [gracePeriod, setGracePeriod] = useState("0");

  useEffect(() => {
    const t = new Date();
    const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    setIssueDate(toISO(addDays(today, -45)));
    setAsOfDate(toISO(today));
  }, []);

  const amount = num(invoiceAmount);
  const terms = num(termsDays);
  const grace = num(gracePeriod);
  const issue = parseISO(issueDate);
  const asOf = parseISO(asOfDate);

  const baseValid =
    Number.isFinite(amount) && amount >= 0 &&
    Number.isInteger(terms) && terms >= 0 &&
    Number.isInteger(grace) && grace >= 0 &&
    issue !== null && asOf !== null;

  const dueDate = baseValid ? addDays(issue!, terms) : null;
  const graceEndDate = dueDate && grace > 0 ? addDays(dueDate, grace) : dueDate;

  const daysLate = baseValid && graceEndDate ? diffDays(graceEndDate, asOf!) : null;
  const isLate = daysLate !== null && daysLate > 0;

  const flat = num(flatFee);
  const pct = num(feePercent);
  const period = num(periodDays);

  const feeInputsOk =
    feeMode === "flat"
      ? Number.isFinite(flat) && flat >= 0
      : feeMode === "percentOnce"
      ? Number.isFinite(pct) && pct >= 0
      : Number.isFinite(pct) && pct >= 0 && Number.isInteger(period) && period > 0;

  const result = useMemo(() => {
    if (!baseValid || !isLate || daysLate === null || !feeInputsOk) return null;
    if (feeMode === "flat") {
      return { fee: flat, periodsElapsed: null as number | null };
    }
    if (feeMode === "percentOnce") {
      return { fee: (amount * pct) / 100, periodsElapsed: null as number | null };
    }
    const periodsElapsed = Math.ceil(daysLate / period);
    return { fee: amount * (pct / 100) * periodsElapsed, periodsElapsed };
  }, [baseValid, isLate, daysLate, feeInputsOk, feeMode, flat, pct, amount, period]);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block text-xs text-ink-soft">
          Currency symbol
          <input
            type="text"
            value={currency}
            onChange={(e) => setCurrency(e.target.value.slice(0, 3))}
            className={`${inputCls} mt-1`}
          />
        </label>
        <Field label="Invoice amount" value={invoiceAmount} onChange={setInvoiceAmount} />
        <Field label="Invoice issue date" type="date" value={issueDate} onChange={setIssueDate} />
        <Field label="Payment terms" hint="days from issue date" value={termsDays} onChange={setTermsDays} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Grace period" hint="days after due date before fees start" value={gracePeriod} onChange={setGracePeriod} />
        <Field label="Calculate as of" type="date" value={asOfDate} onChange={setAsOfDate} />
      </div>
      <p className="mt-2 text-xs text-ink-soft">These are example values. Replace them with your own invoice details.</p>

      <div className="mt-8">
        {!baseValid ? (
          <p className="text-sm text-ink-soft">Enter a valid amount, issue date, terms and the date to calculate from.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Due date</p>
              <p className="mt-1 font-display text-2xl text-ink">{fmt(dueDate!)}</p>
            </div>
            {grace > 0 && (
              <div className="rounded-lg border border-line bg-card p-5">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Late fees start</p>
                <p className="mt-1 font-display text-2xl text-ink">{fmt(graceEndDate!)}</p>
              </div>
            )}
            <div className="rounded-lg border border-line bg-card p-5">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Status</p>
              <p className="mt-1 font-display text-2xl text-ink">
                {isLate ? `${daysLate} days late` : daysLate === 0 ? "Due today" : "Not yet due"}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Late fee structure</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(
            [
              ["flat", "One-time flat fee"],
              ["percentOnce", "One-time percentage"],
              ["percentPerPeriod", "Percentage per period"],
            ] as [FeeMode, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setFeeMode(value)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-wide transition-colors ${
                feeMode === value
                  ? "border-sage-deep bg-sage-deep text-paper"
                  : "border-line text-ink-soft hover:border-sage"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {feeMode === "flat" && (
            <Field label="Flat late fee" value={flatFee} onChange={setFlatFee} />
          )}
          {feeMode === "percentOnce" && (
            <Field label="Fee" hint="% of invoice amount" value={feePercent} onChange={setFeePercent} />
          )}
          {feeMode === "percentPerPeriod" && (
            <>
              <Field label="Fee" hint="% of invoice amount" value={feePercent} onChange={setFeePercent} />
              <Field label="Charged every" hint="days late" value={periodDays} onChange={setPeriodDays} />
            </>
          )}
        </div>

        <div className="mt-6">
          {!baseValid || !feeInputsOk ? (
            <p className="text-sm text-ink-soft">Enter valid fee settings above.</p>
          ) : !isLate ? (
            <p className="text-sm text-ink">
              This invoice is not late as of the selected date, so no late fee applies yet.
            </p>
          ) : (
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Late fee owed</p>
              <p className="mt-1 font-display text-5xl text-ink">
                {currency}
                {result!.fee.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                {result!.periodsElapsed !== null
                  ? `${result!.periodsElapsed} period${result!.periodsElapsed === 1 ? "" : "s"} of ${period} days elapsed since late fees started`
                  : `Applied once, ${daysLate} days after the grace period ended`}
              </p>
              <p className="mt-3 border-t border-line pt-3 text-sm text-ink">
                Total owed:{" "}
                <strong>
                  {currency}
                  {(amount + result!.fee).toLocaleString(undefined, { maximumFractionDigits: 2 })}
                </strong>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
