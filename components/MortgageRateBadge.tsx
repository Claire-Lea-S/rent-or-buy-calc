"use client";

import { useEffect, useState } from "react";

interface MortgageRateBadgeProps {
  onRateLoaded?: (rate: number) => void;
}

export default function MortgageRateBadge({ onRateLoaded }: MortgageRateBadgeProps) {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchRate() {
      try {
        const res = await fetch("/api/mortgage-rate");
        if (!res.ok) throw new Error("API error");
        const data = await res.json();
        if (data.rate) {
          setRate(data.rate);
          onRateLoaded?.(data.rate);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    fetchRate();
    // Only fetch on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-gray-400 animate-pulse">
        <span className="w-2 h-2 bg-gray-300 rounded-full" />
        Loading rate...
      </span>
    );
  }

  if (error || rate === null) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
        <span className="w-2 h-2 bg-gray-300 rounded-full" />
        Rate unavailable
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
      <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
      {rate.toFixed(2)}% US 30yr
      <span className="text-xs text-teal-500 font-normal">FRED</span>
    </span>
  );
}
