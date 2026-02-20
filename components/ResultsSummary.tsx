"use client";

import { CalculatorResults } from "@/lib/types";
import { formatCurrency } from "@/lib/formatters";
import { TranslationStrings } from "@/lib/translations";

interface ResultsSummaryProps {
  results: CalculatorResults;
  currency: string;
  t: TranslationStrings;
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

export default function ResultsSummary({ results, currency, t }: ResultsSummaryProps) {
  const buyWins = results.finalBuyerNetWorth > results.finalRenterNetWorth;
  const diff = Math.abs(results.finalBuyerNetWorth - results.finalRenterNetWorth);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      <Card
        title={t.breakeven}
        value={
          results.breakevenYear
            ? t.yearN.replace("{0}", String(results.breakevenYear))
            : t.never
        }
        subtitle={
          results.breakevenYear
            ? t.buyingWinsAfter.replace("{0}", String(results.breakevenYear))
            : t.rentingWinsHorizon
        }
        accent={results.breakevenYear ? "teal" : "orange"}
      />
      <Card
        title={t.netWorthAdvantage}
        value={formatCurrency(diff, currency)}
        subtitle={buyWins ? t.buyingBuildsWealth : t.rentingBuildsWealth}
        accent={buyWins ? "teal" : "orange"}
      />
      <Card
        title={t.monthlyCostsYr1}
        value={formatCurrency(results.monthlyBuyerCost, currency) + t.perMonth}
        subtitle={t.vsRenting.replace("{0}", formatCurrency(results.monthlyRenterCost, currency) + t.perMonth)}
        accent="gray"
      />
    </div>
  );
}
