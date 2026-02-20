import { NextResponse } from "next/server";

const FRED_SERIES = "MORTGAGE30US"; // 30-Year Fixed Rate Mortgage Average
const FRED_BASE = "https://api.stlouisfed.org/fred/series/observations";

export async function GET() {
  const apiKey = process.env.FRED_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "FRED_API_KEY not configured" },
      { status: 500 }
    );
  }

  try {
    const url = new URL(FRED_BASE);
    url.searchParams.set("series_id", FRED_SERIES);
    url.searchParams.set("api_key", apiKey);
    url.searchParams.set("file_type", "json");
    url.searchParams.set("sort_order", "desc");
    url.searchParams.set("limit", "1");

    const res = await fetch(url.toString(), { next: { revalidate: 3600 } }); // cache 1hr
    if (!res.ok) throw new Error(`FRED returned ${res.status}`);

    const data = await res.json();
    const latest = data?.observations?.[0];

    if (!latest || latest.value === ".") {
      return NextResponse.json({ error: "No data available" }, { status: 502 });
    }

    return NextResponse.json({
      rate: parseFloat(latest.value),
      date: latest.date,
      series: FRED_SERIES,
    });
  } catch (err) {
    console.error("FRED API error:", err);
    return NextResponse.json(
      { error: "Failed to fetch mortgage rate" },
      { status: 502 }
    );
  }
}
