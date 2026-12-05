"use client";

import { useMemo, useState } from "react";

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

const FIVERR_FEE_PERCENT = 20;

export default function FiverrFeeCalculator() {
  const [orderAmount, setOrderAmount] = useState("100");
  const [exchangeRate, setExchangeRate] = useState("280");
  const [withdrawalFeePercent, setWithdrawalFeePercent] = useState("2");
  const [targetTakeHome, setTargetTakeHome] = useState("5000");

  const amount = num(orderAmount);
  const rate = num(exchangeRate);
  const wFee = num(withdrawalFeePercent);

  const amountOk = Number.isFinite(amount) && amount >= 0;
  const rateOk = Number.isFinite(rate) && rate > 0;
  const wFeeOk = Number.isFinite(wFee) && wFee >= 0 && wFee <= 100;

  const result = useMemo(() => {
    if (!amountOk || !rateOk || !wFeeOk) return null;
    const fiverrFee = (amount * FIVERR_FEE_PERCENT) / 100;
    const afterFiverr = amount - fiverrFee;
    const withdrawalFeeUsd = (afterFiverr * wFee) / 100;
    const netUsd = afterFiverr - withdrawalFeeUsd;
    return {
      fiverrFee,
      afterFiverr,
      withdrawalFeeUsd,
      netUsd,
      netPkr: netUsd * rate,
      afterFiverrPkr: afterFiverr * rate,
    };
  }, [amount, rate, wFee, amountOk, rateOk, wFeeOk]);

  const target = num(targetTakeHome);
  const targetOk = Number.isFinite(target) && target >= 0 && rateOk && wFeeOk;
  const neededGrossUsd = targetOk
    ? target / rate / (1 - FIVERR_FEE_PERCENT / 100) / (1 - wFee / 100)
    : null;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Order amount" hint="USD, before fees" value={orderAmount} onChange={setOrderAmount} />
        <Field label="USD to PKR exchange rate" value={exchangeRate} onChange={setExchangeRate} />
        <Field label="Withdrawal fee" hint="% charged by Payoneer, bank, etc" value={withdrawalFeePercent} onChange={setWithdrawalFeePercent} />
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Fiverr charges a flat 20% seller fee on every order, regardless of seller level. Check the current USD to PKR rate and your withdrawal provider&apos;s fee before relying on this number for pricing decisions.
      </p>

      <div className="mt-8">
        {!result ? (
          <p className="text-sm text-ink-soft">Enter a valid order amount, exchange rate and withdrawal fee percentage.</p>
        ) : (
          <>
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">You take home</p>
              <p className="mt-1 font-display text-5xl text-ink">
                PKR {result.netPkr.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                ${result.netUsd.toFixed(2)} after Fiverr and withdrawal fees
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Order amount</p>
                <p className="mt-1 font-display text-2xl text-ink">${amount.toFixed(2)}</p>
              </div>
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Fiverr fee (20%)</p>
                <p className="mt-1 font-display text-2xl text-ink">-${result.fiverrFee.toFixed(2)}</p>
                <p className="mt-1 text-xs text-ink-soft">Leaves ${result.afterFiverr.toFixed(2)}</p>
              </div>
              <div className="rounded-lg border border-line bg-card p-4">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Withdrawal fee</p>
                <p className="mt-1 font-display text-2xl text-ink">-${result.withdrawalFeeUsd.toFixed(2)}</p>
                <p className="mt-1 text-xs text-ink-soft">{wFee}% on the amount after Fiverr</p>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                    <th className="pb-2 pr-3 font-normal">Stage</th>
                    <th className="pb-2 pr-3 font-normal">USD</th>
                    <th className="pb-2 font-normal">PKR</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Order amount</td>
                    <td className="py-2 pr-3 text-ink">${amount.toFixed(2)}</td>
                    <td className="py-2 text-ink">PKR {(amount * rate).toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">After Fiverr&apos;s 20% fee</td>
                    <td className="py-2 pr-3 text-ink">${result.afterFiverr.toFixed(2)}</td>
                    <td className="py-2 text-ink">PKR {result.afterFiverrPkr.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">After withdrawal fee</td>
                    <td className="py-2 pr-3 text-ink">${result.netUsd.toFixed(2)}</td>
                    <td className="py-2 text-ink">PKR {result.netPkr.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="mt-10 border-t border-line pt-8">
        <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          How much should I charge for a target take-home?
        </p>
        <div className="mt-3 max-w-xs">
          <Field label="Target take-home" hint="PKR, after all fees" value={targetTakeHome} onChange={setTargetTakeHome} />
        </div>
        <div className="mt-4">
          {!targetOk || neededGrossUsd === null ? (
            <p className="text-sm text-ink-soft">Enter a valid target amount, exchange rate and withdrawal fee.</p>
          ) : (
            <div className="rounded-lg border border-line bg-card p-5 sm:max-w-md">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Charge the client</p>
              <p className="mt-1 font-display text-3xl text-ink">${neededGrossUsd.toFixed(2)}</p>
              <p className="mt-1 text-xs text-ink-soft">
                to net PKR {target.toLocaleString()} after Fiverr&apos;s 20% fee and a {wFee}% withdrawal fee
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
