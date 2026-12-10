"use client";

import { useEffect, useMemo, useState } from "react";

const ZONES = [
  { tz: "Pacific/Auckland", label: "Auckland" },
  { tz: "Australia/Sydney", label: "Sydney" },
  { tz: "Asia/Tokyo", label: "Tokyo" },
  { tz: "Asia/Shanghai", label: "Shanghai / Beijing" },
  { tz: "Asia/Singapore", label: "Singapore" },
  { tz: "Asia/Jakarta", label: "Jakarta" },
  { tz: "Asia/Dhaka", label: "Dhaka" },
  { tz: "Asia/Kolkata", label: "Mumbai / Delhi" },
  { tz: "Asia/Karachi", label: "Karachi / Lahore / Islamabad" },
  { tz: "Asia/Dubai", label: "Dubai" },
  { tz: "Africa/Nairobi", label: "Nairobi" },
  { tz: "Europe/Moscow", label: "Moscow" },
  { tz: "Africa/Johannesburg", label: "Johannesburg" },
  { tz: "Europe/Berlin", label: "Berlin / Paris" },
  { tz: "Europe/London", label: "London" },
  { tz: "Africa/Lagos", label: "Lagos" },
  { tz: "America/Sao_Paulo", label: "Sao Paulo" },
  { tz: "America/New_York", label: "New York" },
  { tz: "America/Chicago", label: "Chicago" },
  { tz: "America/Denver", label: "Denver" },
  { tz: "America/Los_Angeles", label: "Los Angeles" },
  { tz: "UTC", label: "UTC" },
];

function getLocalHour(date: Date, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz,
    hour: "2-digit",
    hour12: false,
  }).formatToParts(date);
  let hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10);
  if (hour === 24) hour = 0;
  return hour;
}

function formatClock(date: Date, tz: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function inWindow(hour: number, start: number, end: number) {
  if (start === end) return false;
  if (start < end) return hour >= start && hour < end;
  return hour >= start || hour < end; // overnight window
}

const inputCls =
  "w-full rounded border border-line bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-sage";

function ZonePicker({
  label,
  tz,
  onTz,
  start,
  end,
  onStart,
  onEnd,
}: {
  label: string;
  tz: string;
  onTz: (v: string) => void;
  start: number;
  end: number;
  onStart: (v: number) => void;
  onEnd: (v: number) => void;
}) {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  return (
    <div className="rounded-lg border border-line bg-card p-4">
      <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">{label}</p>
      <select value={tz} onChange={(e) => onTz(e.target.value)} className={`${inputCls} mt-2`}>
        {ZONES.map((z) => (
          <option key={z.tz} value={z.tz}>
            {z.label}
          </option>
        ))}
      </select>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="block text-xs text-ink-soft">
          Working hours start
          <select
            value={start}
            onChange={(e) => onStart(Number(e.target.value))}
            className={`${inputCls} mt-1`}
          >
            {hours.map((h) => (
              <option key={h} value={h}>
                {h.toString().padStart(2, "0")}:00
              </option>
            ))}
          </select>
        </label>
        <label className="block text-xs text-ink-soft">
          Working hours end
          <select
            value={end}
            onChange={(e) => onEnd(Number(e.target.value))}
            className={`${inputCls} mt-1`}
          >
            {hours.map((h) => (
              <option key={h} value={h}>
                {h.toString().padStart(2, "0")}:00
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

export default function TimezoneOverlapFinder() {
  const [refDate, setRefDate] = useState<Date | null>(null);
  const [tzA, setTzA] = useState("America/New_York");
  const [startA, setStartA] = useState(9);
  const [endA, setEndA] = useState(17);
  const [tzB, setTzB] = useState("Asia/Karachi");
  const [startB, setStartB] = useState(9);
  const [endB, setEndB] = useState(17);

  useEffect(() => {
    const now = new Date();
    setRefDate(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0)));
  }, []);

  const runs = useMemo(() => {
    if (!refDate) return null;
    const flags: boolean[] = [];
    for (let h = 0; h < 24; h++) {
      const utcHourDate = new Date(refDate.getTime() + h * 3600000);
      const localA = getLocalHour(utcHourDate, tzA);
      const localB = getLocalHour(utcHourDate, tzB);
      flags.push(inWindow(localA, startA, endA) && inWindow(localB, startB, endB));
    }

    if (flags.every((f) => !f)) return [];
    if (flags.every((f) => f)) return [{ startUtc: 0, endUtc: 24 }];

    const firstFalse = flags.findIndex((f) => !f);
    const order = Array.from({ length: 24 }, (_, i) => (firstFalse + 1 + i) % 24);

    const groups: { startUtc: number; endUtc: number }[] = [];
    let curStart: number | null = null;
    let prevIdx = -1;
    for (const idx of order) {
      if (flags[idx]) {
        if (curStart === null) curStart = idx;
        prevIdx = idx;
      } else if (curStart !== null) {
        groups.push({ startUtc: curStart, endUtc: (prevIdx + 1) % 24 });
        curStart = null;
      }
    }
    if (curStart !== null) {
      groups.push({ startUtc: curStart, endUtc: (prevIdx + 1) % 24 });
    }
    return groups;
  }, [refDate, tzA, startA, endA, tzB, startB, endB]);

  const totalOverlapHours = runs
    ? runs.reduce((sum, r) => {
        const len = r.endUtc > r.startUtc ? r.endUtc - r.startUtc : 24 - r.startUtc + r.endUtc;
        return sum + (r.endUtc === 24 && r.startUtc === 0 ? 24 : len);
      }, 0)
    : 0;

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ZonePicker
          label="Timezone A"
          tz={tzA}
          onTz={setTzA}
          start={startA}
          end={endA}
          onStart={setStartA}
          onEnd={setEndA}
        />
        <ZonePicker
          label="Timezone B"
          tz={tzB}
          onTz={setTzB}
          start={startB}
          end={endB}
          onStart={setStartB}
          onEnd={setEndB}
        />
      </div>
      <p className="mt-2 text-xs text-ink-soft">
        Calculated for today&apos;s date, which accounts for daylight saving time automatically. Overlap can shift by an hour around DST transitions in March, April, October and November depending on the zones chosen.
      </p>

      <div className="mt-8">
        {!refDate ? (
          <p className="text-sm text-ink-soft">Loading current date…</p>
        ) : !runs || runs.length === 0 ? (
          <div className="rounded-lg border border-line bg-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Overlap</p>
            <p className="mt-1 font-display text-3xl text-ink">No overlap today</p>
            <p className="mt-2 text-sm text-ink-soft">
              These working hours do not overlap at all with the current timezones selected.
            </p>
          </div>
        ) : (
          <>
            <div className="rounded-lg border border-line bg-card p-6">
              <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">Total overlap</p>
              <p className="mt-1 font-display text-4xl text-ink">
                {totalOverlapHours} {totalOverlapHours === 1 ? "hour" : "hours"} a day
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {runs.map((r, i) => {
                const startUtcDate = new Date(refDate.getTime() + r.startUtc * 3600000);
                const endUtcDate = new Date(refDate.getTime() + r.endUtc * 3600000);
                return (
                  <div key={i} className="rounded-lg border border-line bg-card p-4">
                    <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                      Overlap window {runs.length > 1 ? i + 1 : ""}
                    </p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      <p className="text-sm text-ink">
                        {ZONES.find((z) => z.tz === tzA)?.label}:{" "}
                        <strong>
                          {formatClock(startUtcDate, tzA)} to {formatClock(endUtcDate, tzA)}
                        </strong>
                      </p>
                      <p className="text-sm text-ink">
                        {ZONES.find((z) => z.tz === tzB)?.label}:{" "}
                        <strong>
                          {formatClock(startUtcDate, tzB)} to {formatClock(endUtcDate, tzB)}
                        </strong>
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
