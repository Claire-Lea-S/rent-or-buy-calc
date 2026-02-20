"use client";

import { CountryConfig } from "@/lib/types";

interface RegulationsPanelProps {
  country: CountryConfig;
}

const impactBadge = {
  "buy-favors": { label: "Favors buying", className: "bg-teal-100 text-teal-700" },
  "rent-favors": { label: "Favors renting", className: "bg-orange-100 text-orange-700" },
  neutral: { label: "Neutral", className: "bg-gray-100 text-gray-600" },
};

export default function RegulationsPanel({ country }: RegulationsPanelProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <h2 className="text-sm font-semibold text-gray-700 mb-3">
        {country.flag} {country.name} — Tax &amp; Regulation Rules
      </h2>
      <div className="space-y-3">
        {country.regulations.map((reg) => {
          const badge = impactBadge[reg.impact];
          return (
            <div key={reg.title} className="flex gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium text-gray-800">{reg.title}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${badge.className}`}
                  >
                    {badge.label}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{reg.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
