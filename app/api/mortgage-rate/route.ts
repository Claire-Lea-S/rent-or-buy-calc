import { NextRequest, NextResponse } from "next/server";

// ── ECB Statistical Data Warehouse (free, no key) ──────────────────
// MFI Interest Rate stats: housing loans to households, >10yr fixation (new business)
// A2C = lending for house purchase, P = >10yr fixation, 2250 = housing loans
const ECB_SERIES_MAP: Record<string, string> = {
  FR: "M.FR.B.A2C.P.R.A.2250.EUR.N",
  DE: "M.DE.B.A2C.P.R.A.2250.EUR.N",
  NL: "M.NL.B.A2C.P.R.A.2250.EUR.N",
};

async function fetchECBRate(countryCode: string) {
  const series = ECB_SERIES_MAP[countryCode];
  if (!series) return null;

  const url = `https://data-api.ecb.europa.eu/service/data/MIR/${series}?lastNObservations=1&format=jsondata`;
  const res = await fetch(url, { next: { revalidate: 86400 } }); // cache 24hr (monthly data)
  if (!res.ok) return null;

  const data = await res.json();
  // The series key is always "0:0:0:..." with one zero per dimension (minus time)
  const seriesObj = data?.dataSets?.[0]?.series;
  if (!seriesObj) return null;
  const firstKey = Object.keys(seriesObj)[0];
  const observations = seriesObj[firstKey]?.observations;
  if (!observations) return null;

  // Get the last observation value
  const keys = Object.keys(observations);
  const lastKey = keys[keys.length - 1];
  const value = observations[lastKey]?.[0];
  if (value === undefined || value === null) return null;

  // Get the date from dimensions
  const timePeriods = data?.structure?.dimensions?.observation?.[0]?.values;
  const date = timePeriods?.[Number(lastKey)]?.id ?? "unknown";

  return { rate: value, date, source: "ECB" };
}

// ── FRED (US, needs API key) ───────────────────────────────────────

async function fetchFREDRate() {
  const apiKey = process.env.FRED_API_KEY;
  if (!apiKey) return null;

  const url = new URL("https://api.stlouisfed.org/fred/series/observations");
  url.searchParams.set("series_id", "MORTGAGE30US");
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("file_type", "json");
  url.searchParams.set("sort_order", "desc");
  url.searchParams.set("limit", "1");

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) return null;

  const data = await res.json();
  const latest = data?.observations?.[0];
  if (!latest || latest.value === ".") return null;

  return { rate: parseFloat(latest.value), date: latest.date, source: "FRED" };
}

// ── Route handler ──────────────────────────────────────────────────

export async function GET(request: NextRequest) {
  const countryCode = request.nextUrl.searchParams.get("country") ?? "FR";

  try {
    let result;

    if (countryCode === "US") {
      result = await fetchFREDRate();
    } else if (countryCode in ECB_SERIES_MAP) {
      result = await fetchECBRate(countryCode);
    }

    if (!result) {
      return NextResponse.json(
        { error: "No rate data available", country: countryCode },
        { status: 502 }
      );
    }

    return NextResponse.json({
      rate: result.rate,
      date: result.date,
      source: result.source,
      country: countryCode,
    });
  } catch (err) {
    console.error("Mortgage rate API error:", err);
    return NextResponse.json(
      { error: "Failed to fetch mortgage rate" },
      { status: 502 }
    );
  }
}
