"use client";

import { CalculatorResults } from "@/lib/types";
import { formatCurrency, formatBreakeven, formatMonthly } from "@/lib/formatters";

interface ResultsSummaryProps {
  results: CalculatorResults;
  currency: string;
}

function Card({
  title,
  value,
  subtitle,
  accent,
}: {
  title: string;
  value: string;
  subtitle: string;
  accent: "teal" | "orange" | "gray";
}) {
  const colors = {
    teal: "border-teal-200 bg-teal-50",
    orange: "border-orange-200 bg-orange-50",
    gray: "border-gray-200 bg-gray-50",
  };
  const textColors = {
    teal: "text-teal-700",
    orange: "text-orange-700",
    gray: "text-gray-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${colors[accent]}`}>
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{title}</p>
      <p className={`text-2xl font-bold mt-1 ${textColors[accent]}`}>{value}</p>
      <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
    </div>
  );
}

export default function ResultsSummary({ results, currency }: ResultsSummaryProps) {
  const buyWins = results.finalBuyerNetWorth > results.finalRenterNetWorth;
  const diff = Math.abs(results.finalBuyerNetWorth - results.finalRenterNetWorth);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Card
        title="Breakeven"
        value={formatBreakeven(results.breakevenYear)}
        subtitle={
          results.breakevenYear
            ? `Buying wins after year ${results.breakevenYear}`
            : "Renting wins for this horizon"
        }
        accent={results.breakevenYear ? "teal" : "orange"}
      />
      <Card
        title="Net Worth Advantage"
        value={formatCurrency(diff, currency)}
        subtitle={buyWins ? "Buying builds more wealth" : "Renting builds more wealth"}
        accent={buyWins ? "teal" : "orange"}
      />
      <Card
        title="Monthly Costs (Yr 1)"
        value={formatMonthly(results.monthlyBuyerCost, currency)}
        subtitle={`vs ${formatMonthly(results.monthlyRenterCost, currency)} renting`}
        accent="gray"
      />
    </div>
  );
}
