"use client";

import { useState, useMemo, useCallback } from "react";
import { CalculatorInputs } from "@/lib/types";
import { defaultInputs } from "@/lib/defaults";
import { countries } from "@/lib/countries";
import { runCalculation } from "@/lib/financial-engine";
import { Lang, langOptions, getTranslations } from "@/lib/translations";
import InputPanel from "@/components/InputPanel";
import ResultsSummary from "@/components/ResultsSummary";
import NetWorthChart from "@/components/NetWorthChart";
import RegulationsPanel from "@/components/RegulationsPanel";
import AssumptionsPanel from "@/components/AssumptionsPanel";
import MortgageRateBadge from "@/components/MortgageRateBadge";

export default function Home() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);
  const [lang, setLang] = useState<Lang>("en");

  const t = useMemo(() => getTranslations(lang), [lang]);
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
    setInputs((prev) => ({ ...prev, mortgageRate: Math.round(rate * 8) / 8 }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{t.title}</h1>
            <p className="text-sm text-gray-500">{t.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <div className="flex rounded-lg border border-gray-200 overflow-hidden">
              {langOptions.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => setLang(opt.code)}
                  className={`px-2.5 py-1 text-xs font-medium transition-colors ${
                    lang === opt.code
                      ? "bg-teal-600 text-white"
                      : "bg-white text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <MortgageRateBadge
              countryCode={inputs.countryCode}
              onRateLoaded={handleLiveRate}
              t={t}
            />
          </div>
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
                t={t}
              />
            </div>
          </aside>

          {/* Right: Results */}
          <div className="flex-1 space-y-4 min-w-0">
            <ResultsSummary results={results} currency={country.currency} t={t} />
            <NetWorthChart results={results} currency={country.currency} t={t} />
            <RegulationsPanel country={country} countryCode={inputs.countryCode} t={t} />
            <AssumptionsPanel
              inputs={inputs}
              results={results}
              country={country}
              t={t}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
