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

const CATEGORY_GUIDE = [
  { name: "Fashion and apparel", range: "4% to 6%" },
  { name: "Beauty and personal care", range: "6% to 9%" },
  { name: "Home and living", range: "6% to 10%" },
  { name: "Mobile and electronics accessories", range: "8% to 12%" },
  { name: "Large electronics and appliances", range: "10% to 12%" },
];

export default function DarazProfitCalculator() {
  const [sellingPrice, setSellingPrice] = useState("2500");
  const [costPrice, setCostPrice] = useState("1400");
  const [commissionPercent, setCommissionPercent] = useState("8");
  const [shippingFee, setShippingFee] = useState("150");
  const [paymentFeePercent, setPaymentFeePercent] = useState("2");
  const [withholdingTaxPercent, setWithholdingTaxPercent] = useState("1");
  const [otherFees, setOtherFees] = useState("0");
  const [quantitySold, setQuantitySold] = useState("1");

  const sp = num(sellingPrice);
  const cp = num(costPrice);
  const comm = num(commissionPercent);
  const ship = num(shippingFee);
  const pay = num(paymentFeePercent);
  const wht = num(withholdingTaxPercent);
  const other = num(otherFees);
  const qty = num(quantitySold);

  const allValid =
    [sp, cp, comm, ship, pay, wht, other, qty].every(
      (v) => Number.isFinite(v) && v >= 0
    ) && sp > 0;

  const result = useMemo(() => {
    if (!allValid) return null;
    const commissionAmount = (sp * comm) / 100;
    const paymentFeeAmount = (sp * pay) / 100;
    const whtAmount = (sp * wht) / 100;
    const totalFees = commissionAmount + ship + paymentFeeAmount + whtAmount + other;
    const payout = sp - totalFees;
    const profitPerUnit = payout - cp;
    const marginPercent = sp > 0 ? (profitPerUnit / sp) * 100 : 0;
    return {
      commissionAmount,
      paymentFeeAmount,
      whtAmount,
      totalFees,
      payout,
      profitPerUnit,
      marginPercent,
      totalProfit: profitPerUnit * qty,
      totalPayout: payout * qty,
    };
  }, [sp, cp, comm, ship, pay, wht, other, qty, allValid]);

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Selling price on Daraz" hint="PKR" value={sellingPrice} onChange={setSellingPrice} />
        <Field label="Your cost price per unit" hint="PKR" value={costPrice} onChange={setCostPrice} />
        <Field label="Quantity sold" value={quantitySold} onChange={setQuantitySold} />
        <Field label="Daraz commission" hint="% from your Seller Center" value={commissionPercent} onChange={setCommissionPercent} />
        <Field label="Shipping fee" hint="PKR, if you cover it" value={shippingFee} onChange={setShippingFee} />
        <Field label="Payment gateway fee" hint="% for card or online payments" value={paymentFeePercent} onChange={setPaymentFeePercent} />
        <Field label="Withholding tax" hint="% deducted at source" value={withholdingTaxPercent} onChange={setWithholdingTaxPercent} />
        <Field label="Other fees" hint="PKR, campaigns, ads, returns reserve" value={otherFees} onChange={setOtherFees} />
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Commission rates vary by product category and change over time. Check your exact rate in Daraz Seller Center before relying on this for pricing decisions.
      </p>

      <div className="mt-8">
        {!result ? (
          <p className="text-sm text-ink-soft">Enter a selling price above zero and valid values for every field.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Profit per unit</p>
                <p className={`mt-1 font-display text-5xl ${result.profitPerUnit < 0 ? "text-red-700" : "text-ink"}`}>
                  PKR {result.profitPerUnit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
                <p className="mt-1 text-xs text-ink-soft">
                  {result.marginPercent.toFixed(1)}% margin on selling price
                </p>
              </div>
              <div className="rounded-lg border border-line bg-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Total profit, {qty} units</p>
                <p className={`mt-1 font-display text-5xl ${result.totalProfit < 0 ? "text-red-700" : "text-ink"}`}>
                  PKR {result.totalProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </p>
              </div>
            </div>

            {result.profitPerUnit < 0 && (
              <p className="mt-4 text-sm text-ink">
                This product is losing money at the current price after fees and cost. Raise the selling price or reduce fees and cost before listing.
              </p>
            )}

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                    <th className="pb-2 pr-3 font-normal">Line item</th>
                    <th className="pb-2 font-normal">Amount (PKR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Selling price</td>
                    <td className="py-2 text-ink">{sp.toLocaleString()}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Daraz commission ({comm}%)</td>
                    <td className="py-2 text-ink">-{result.commissionAmount.toFixed(0)}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Shipping fee</td>
                    <td className="py-2 text-ink">-{ship.toFixed(0)}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Payment gateway fee ({pay}%)</td>
                    <td className="py-2 text-ink">-{result.paymentFeeAmount.toFixed(0)}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Withholding tax ({wht}%)</td>
                    <td className="py-2 text-ink">-{result.whtAmount.toFixed(0)}</td>
                  </tr>
                  {other > 0 && (
                    <tr className="border-b border-line">
                      <td className="py-2 pr-3 text-ink">Other fees</td>
                      <td className="py-2 text-ink">-{other.toFixed(0)}</td>
                    </tr>
                  )}
                  <tr className="border-b border-line font-medium">
                    <td className="py-2 pr-3 text-ink">You receive (payout)</td>
                    <td className="py-2 text-ink">{result.payout.toFixed(0)}</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="py-2 pr-3 text-ink">Your cost price</td>
                    <td className="py-2 text-ink">-{cp.toFixed(0)}</td>
                  </tr>
                  <tr className="font-medium">
                    <td className="py-2 pr-3 text-ink">Profit per unit</td>
                    <td className="py-2 text-ink">{result.profitPerUnit.toFixed(0)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      <div className="mt-8 overflow-x-auto">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          General commission ranges by category
        </p>
        <table className="w-full min-w-[320px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line text-left font-mono text-[11px] uppercase tracking-wide text-ink-soft">
              <th className="pb-2 pr-3 font-normal">Category</th>
              <th className="pb-2 font-normal">Typical range</th>
            </tr>
          </thead>
          <tbody>
            {CATEGORY_GUIDE.map((c) => (
              <tr key={c.name} className="border-b border-line">
                <td className="py-2 pr-3 text-ink">{c.name}</td>
                <td className="py-2 text-ink-soft">{c.range}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-xs text-ink-soft">
          These ranges are a general guide only and change over time. Your exact commission for each listing is shown in Daraz Seller Center under the category rate card.
        </p>
      </div>
    </div>
  );
}
