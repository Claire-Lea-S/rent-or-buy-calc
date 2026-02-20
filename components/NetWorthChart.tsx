"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { CalculatorResults } from "@/lib/types";
import { formatCurrencyCompact } from "@/lib/formatters";
import { TranslationStrings } from "@/lib/translations";

interface NetWorthChartProps {
  results: CalculatorResults;
  currency: string;
  t: TranslationStrings;
}

export default function NetWorthChart({ results, currency, t }: NetWorthChartProps) {
  const data = results.yearlyData.map((d) => ({
    year: `${t.yrPrefix} ${d.year}`,
    yearNum: d.year,
    Buy: Math.round(d.buyerNetWorth),
    Rent: Math.round(d.renterNetWorth),
  }));

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-4">{t.netWorthOverTime}</h2>
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="year"
            tick={{ fontSize: 12, fill: "#6b7280" }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatCurrencyCompact(v, currency)}
            tick={{ fontSize: 12, fill: "#6b7280" }}
            tickLine={false}
            axisLine={false}
            width={60}
          />
          <Tooltip
            formatter={(value, name) => [
              formatCurrencyCompact(Number(value), currency),
              name === "Buy" ? t.buying : t.renting,
            ]}
            labelFormatter={(label) => label}
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              fontSize: "13px",
            }}
          />
          <Legend
            formatter={(value) => (value === "Buy" ? t.buying : t.renting)}
            wrapperStyle={{ fontSize: "13px" }}
          />
          {results.breakevenYear && (
            <ReferenceLine
              x={`${t.yrPrefix} ${results.breakevenYear}`}
              stroke="#9ca3af"
              strokeDasharray="4 4"
              label={{
                value: t.breakevenLabel,
                position: "top",
                fill: "#6b7280",
                fontSize: 11,
              }}
            />
          )}
          <Line
            type="monotone"
            dataKey="Buy"
            stroke="#0d9488"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="Rent"
            stroke="#ea580c"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
