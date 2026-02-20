"use client";

import { useState } from "react";
import { CalculatorInputs, CalculatorResults, CountryConfig } from "@/lib/types";
import { formatCurrency, formatPercent } from "@/lib/formatters";
import { TranslationStrings } from "@/lib/translations";

interface AssumptionsPanelProps {
  inputs: CalculatorInputs;
  results: CalculatorResults;
  country: CountryConfig;
  t: TranslationStrings;
}

export default function AssumptionsPanel({
  inputs,
  results,
  country,
  t,
}: AssumptionsPanelProps) {
  const [open, setOpen] = useState(false);

  const c = country.currency;
  const downPayment = inputs.homePrice * (inputs.downPaymentPercent / 100);
  const loanAmount = inputs.homePrice - downPayment;
  const closingCosts = inputs.homePrice * (inputs.closingCostPercent / 100);
  const purchaseTax = country.purchaseTaxRule(inputs.homePrice);
  const totalUpfront = downPayment + closingCosts + purchaseTax;

  const rows = [
    [t.aDownPayment, formatCurrency(downPayment, c)],
    [t.aLoanAmount, formatCurrency(loanAmount, c)],
    [t.aClosingCosts, formatCurrency(closingCosts, c)],
    [t.aPurchaseTransferTax, formatCurrency(purchaseTax, c)],
    [t.aTotalUpfront, formatCurrency(totalUpfront, c)],
    [t.aMonthlyPI, formatCurrency(results.monthlyMortgagePayment, c)],
    [t.aTotalInterest, formatCurrency(results.totalInterestPaid, c)],
    [t.aPMI, inputs.downPaymentPercent < 20 ? t.yes : t.no],
    [
      t.aMortgageDeductible,
      country.mortgageInterestDeductible ? t.yes : t.no,
    ],
    [t.aRenterInvestment, formatCurrency(totalUpfront, c)],
    [t.aInvestmentReturn, formatPercent(inputs.annualInvestmentReturn)],
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
      >
        <span>{t.derivedAssumptions}</span>
        <span className={`transition-transform ${open ? "rotate-180" : ""}`}>
          &#9662;
        </span>
      </button>
      {open && (
        <div className="px-4 pb-4">
          <table className="w-full text-sm">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t border-gray-100">
                  <td className="py-1.5 text-gray-500">{label}</td>
                  <td className="py-1.5 text-right font-medium text-gray-700">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
