"use client";

import { useState, useMemo, useCallback } from "react";
import { CalculatorInputs } from "@/lib/types";
import { defaultInputs } from "@/lib/defaults";
import { countries } from "@/lib/countries";
import { runCalculation } from "@/lib/financial-engine";
import InputPanel from "@/components/InputPanel";
import ResultsSummary from "@/components/ResultsSummary";
import NetWorthChart from "@/components/NetWorthChart";
import RegulationsPanel from "@/components/RegulationsPanel";
import AssumptionsPanel from "@/components/AssumptionsPanel";
import MortgageRateBadge from "@/components/MortgageRateBadge";

export default function Home() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const country = countries[inputs.countryCode] ?? countries.FR;

  const results = useMemo(
    () => runCalculation(inputs, country),
    [inputs, country]
  );

  const handleChange = useCallback((patch: Partial<CalculatorInputs>) => {
    setInputs((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleCountryChange = useCallback(
    (code: string) => {
      const newCountry = countries[code];
      if (!newCountry) return;
      setInputs({
        ...defaultInputs,
        ...newCountry.defaultOverrides,
        countryCode: code,
      });
    },
    []
  );

  const handleLiveRate = useCallback((rate: number) => {
    // Auto-set the mortgage rate input to the live rate (rounded to nearest 0.125)
    setInputs((prev) => ({ ...prev, mortgageRate: Math.round(rate * 8) / 8 }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Rent or Buy Calculator</h1>
            <p className="text-sm text-gray-500">
              Compare the financial outcome of renting vs buying a home
            </p>
          </div>
          <MortgageRateBadge
            countryCode={inputs.countryCode}
            onRateLoaded={handleLiveRate}
          />
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left: Inputs */}
          <aside className="lg:w-80 xl:w-96 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 p-4 sticky top-6">
              <InputPanel
                inputs={inputs}
                country={country}
                onChange={handleChange}
                onCountryChange={handleCountryChange}
              />
            </div>
          </aside>

          {/* Right: Results */}
          <div className="flex-1 space-y-4 min-w-0">
            <ResultsSummary results={results} currency={country.currency} />
            <NetWorthChart results={results} currency={country.currency} />
            <RegulationsPanel country={country} />
            <AssumptionsPanel
              inputs={inputs}
              results={results}
              country={country}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 text-center text-sm text-gray-400">
          Built with Next.js, TypeScript &amp; Recharts
        </div>
      </footer>
    </div>
  );
}
