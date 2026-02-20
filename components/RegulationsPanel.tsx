"use client";

import { CountryConfig } from "@/lib/types";
import { TranslationStrings } from "@/lib/translations";

interface RegulationsPanelProps {
  country: CountryConfig;
  t: TranslationStrings;
  countryCode: string;
}

const impactClassName = {
  "buy-favors": "bg-teal-100 text-teal-700",
  "rent-favors": "bg-orange-100 text-orange-700",
  neutral: "bg-gray-100 text-gray-600",
};

const impactLabelKey = {
  "buy-favors": "favorsBuying",
  "rent-favors": "favorsRenting",
  neutral: "neutral",
} as const;

export default function RegulationsPanel({ country, t, countryCode }: RegulationsPanelProps) {
  const translatedRegs = t.regulations[countryCode] ?? [];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">
        {country.flag + " "}{t.taxRulesTitle.replace("{0}", t.countryNames[countryCode] ?? country.name)}
      </h2>
      <div className="space-y-3">
        {country.regulations.map((reg, i) => {
          const translated = translatedRegs[i];
          const className = impactClassName[reg.impact];
          const label = t[impactLabelKey[reg.impact]];
          return (
            <div key={translated?.title ?? reg.title} className="flex gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-gray-800">{translated?.title ?? reg.title}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${className}`}
                  >
                    {label}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{translated?.description ?? reg.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
