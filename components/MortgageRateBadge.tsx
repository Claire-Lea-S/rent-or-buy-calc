"use client";

import { useEffect, useState } from "react";
import { TranslationStrings } from "@/lib/translations";

const RATE_LABELS: Record<string, string> = {
  FR: "FR fixed",
  DE: "DE fixed",
  NL: "NL fixed",
  US: "US 30yr",
};

const SOURCE_COUNTRIES = new Set(["FR", "DE", "NL", "US"]);

interface MortgageRateBadgeProps {
  countryCode: string;
  onRateLoaded?: (rate: number) => void;
  t: TranslationStrings;
}

export default function MortgageRateBadge({
  countryCode,
  onRateLoaded,
  t,
}: MortgageRateBadgeProps) {
  const [rate, setRate] = useState<number | null>(null);
  const [source, setSource] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!SOURCE_COUNTRIES.has(countryCode)) {
      setRate(null);
      setLoading(false);
      setError(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(false);

    async function fetchRate() {
      try {
        const res = await fetch(`/api/mortgage-rate?country=${countryCode}`);
        if (cancelled) return;
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        if (data.rate) {
          setRate(data.rate);
          setSource(data.source ?? "");
          onRateLoaded?.(data.rate);
        } else {
          setError(true);
        }
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchRate();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryCode]);

  if (!SOURCE_COUNTRIES.has(countryCode)) return null;

  if (loading) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-gray-400 animate-pulse">
        <span className="w-2 h-2 bg-gray-300 rounded-full" />
        {t.loadingRate}
      </span>
    );
  }

  if (error || rate === null) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
        <span className="w-2 h-2 bg-gray-300 rounded-full" />
        {t.rateUnavailable}
      </span>
    );
  }

  const label = RATE_LABELS[countryCode] ?? "fixed";

  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
      <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
      {rate.toFixed(2)}% {label}
      <span className="text-xs text-teal-500 font-normal">{source}</span>
    </span>
  );
}
