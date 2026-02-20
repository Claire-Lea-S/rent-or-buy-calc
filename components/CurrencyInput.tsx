"use client";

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
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
          {currency}
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="w-full pl-7 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-teal-500"
        />
      </div>
    </div>
  );
}
