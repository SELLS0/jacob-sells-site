"use client";

import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";
import {
  kiteStocks,
  MAX_HOLDINGS,
  STARTING_VALUE,
  PROJECTION_YEARS,
} from "@/data/kiteStocks";

const currency = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function KiteDemo() {
  const [selected, setSelected] = useState<string[]>(["VTI", "NVDA", "SCHD"]);

  const holdings = kiteStocks.filter((s) => selected.includes(s.ticker));

  const toggle = (ticker: string) => {
    setSelected((prev) => {
      if (prev.includes(ticker)) return prev.filter((t) => t !== ticker);
      if (prev.length >= MAX_HOLDINGS) return prev;
      return [...prev, ticker];
    });
  };

  const blendedReturn = holdings.length
    ? holdings.reduce((sum, s) => sum + s.expectedReturn, 0) / holdings.length
    : 0;

  const projection = useMemo(() => {
    const rows = [];
    for (let year = 0; year <= PROJECTION_YEARS; year++) {
      rows.push({
        year,
        value: STARTING_VALUE * Math.pow(1 + blendedReturn / 100, year),
      });
    }
    return rows;
  }, [blendedReturn]);

  const finalValue = projection[projection.length - 1]?.value ?? STARTING_VALUE;
  const fundName = holdings.length
    ? `${holdings.map((h) => h.ticker[0]).join("")} Growth Fund`
    : "Your Growth Fund";

  const pieData = holdings.length
    ? holdings.map((h) => ({ name: h.ticker, value: 1, color: h.color }))
    : [{ name: "Empty", value: 1, color: "#e7e3db" }];

  return (
    <div className="grid gap-0 bg-white sm:grid-cols-[1fr_1.1fr]">
      <div className="border-b border-border p-5 sm:border-b-0 sm:border-r">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
          Pick up to {MAX_HOLDINGS} holdings
        </p>
        <p className="mb-4 text-[11px] text-muted">
          {selected.length}/{MAX_HOLDINGS} selected
        </p>
        <div className="grid grid-cols-2 gap-2">
          {kiteStocks.map((s) => {
            const active = selected.includes(s.ticker);
            const disabled = !active && selected.length >= MAX_HOLDINGS;
            return (
              <button
                key={s.ticker}
                disabled={disabled}
                onClick={() => toggle(s.ticker)}
                className={`rounded-lg border p-3 text-left transition-all disabled:opacity-35 ${
                  active
                    ? "border-transparent bg-green-50 ring-1 ring-green-500"
                    : "border-border hover:border-green-400"
                }`}
              >
                <p className="text-sm font-semibold">{s.ticker}</p>
                <p className="text-[11px] text-muted">{s.sector}</p>
                <p className="mt-1 text-[11px] font-medium text-green-600">
                  ~{s.expectedReturn}%/yr
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-4">
          <div className="h-24 w-24 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  innerRadius={28}
                  outerRadius={44}
                  paddingAngle={holdings.length > 1 ? 3 : 0}
                  stroke="none"
                >
                  {pieData.map((d, i) => (
                    <Cell key={i} fill={d.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div>
            <p className="text-sm font-semibold">{fundName}</p>
            <p className="text-[11px] text-muted">
              Equal-weight · {holdings.length || 0} holding{holdings.length === 1 ? "" : "s"}
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Blended est. return:{" "}
              <span className="font-medium text-green-600">
                {blendedReturn.toFixed(1)}%/yr
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-border p-4">
          <p className="text-[11px] font-medium uppercase tracking-wide text-muted">
            {currency(STARTING_VALUE)} projected over {PROJECTION_YEARS} years
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">
            {currency(finalValue)}
          </p>
          <div className="mt-3 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projection} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="kiteFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" hide />
                <Tooltip
                  formatter={(v) => currency(Number(v))}
                  labelFormatter={(l) => `Year ${l}`}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#22c55e"
                  strokeWidth={2}
                  fill="url(#kiteFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
