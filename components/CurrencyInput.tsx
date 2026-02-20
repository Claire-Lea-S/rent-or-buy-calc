"use client";

import { useState, useRef } from "react";

interface CurrencyInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  currency?: string;
  min?: number;
  max?: number;
  step?: number;
  tooltip?: string;
}

function formatWithSeparator(n: number): string {
  return n.toLocaleString("en-US");
}

function stripFormatting(s: string): number {
  return Number(s.replace(/[^0-9.-]/g, "")) || 0;
}

export default function CurrencyInput({
  label,
  value,
  onChange,
  currency = "$",
  min = 0,
  max = 10000000,
  step = 1000,
  tooltip,
}: CurrencyInputProps) {
  const [focused, setFocused] = useState(false);
  const [rawText, setRawText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    setFocused(true);
    setRawText(value === 0 ? "" : String(value));
  };

  const handleBlur = () => {
    setFocused(false);
    const parsed = Math.min(max, Math.max(min, stripFormatting(rawText)));
    onChange(parsed);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRawText(e.target.value);
  };

  const handleStep = (direction: 1 | -1) => {
    const next = Math.min(max, Math.max(min, value + step * direction));
    onChange(next);
  };

  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
        {label}
        {tooltip && (
          <span className="group relative">
            <span className="cursor-help text-gray-400 text-xs">(?)</span>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
              {tooltip}
            </span>
          </span>
        )}
      </label>
      <div className="relative flex">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
          {currency}
        </span>
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          value={focused ? rawText : formatWithSeparator(value)}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="w-full pl-7 pr-14 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
        />
        <div className="absolute right-1 top-1/2 -translate-y-1/2 flex flex-col">
          <button
            type="button"
            tabIndex={-1}
            onClick={() => handleStep(1)}
            className="px-1.5 text-gray-400 hover:text-gray-600 text-xs leading-none"
          >
            &#9650;
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => handleStep(-1)}
            className="px-1.5 text-gray-400 hover:text-gray-600 text-xs leading-none"
          >
            &#9660;
          </button>
        </div>
      </div>
    </div>
  );
}
