/** Format a number as currency: $1,234,567 or €1.234.567 */
export function formatCurrency(
  value: number,
  currency: string = "$"
): string {
  const abs = Math.abs(Math.round(value));
  const formatted = abs.toLocaleString("en-US");
  const sign = value < 0 ? "-" : "";
  return `${sign}${currency}${formatted}`;
}

/** Format a number as compact currency: $1.2M, $450K */
export function formatCurrencyCompact(
  value: number,
  currency: string = "$"
): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_000_000) {
    return `${sign}${currency}${(abs / 1_000_000).toFixed(1)}M`;
  }
  if (abs >= 1_000) {
    return `${sign}${currency}${(abs / 1_000).toFixed(0)}K`;
  }
  return `${sign}${currency}${abs.toFixed(0)}`;
}

/** Format as percentage: 6.50% */
export function formatPercent(value: number, decimals: number = 2): string {
  return `${value.toFixed(decimals)}%`;
}

/** Format year count: "Year 7" or "Never" */
export function formatBreakeven(year: number | null): string {
  if (year === null) return "Never";
  return `Year ${year}`;
}

/** Format as "X years" */
export function formatYears(years: number): string {
  return years === 1 ? "1 year" : `${years} years`;
}

/** Format monthly cost: $2,023/mo */
export function formatMonthly(value: number, currency: string = "$"): string {
  return `${formatCurrency(value, currency)}/mo`;
}
