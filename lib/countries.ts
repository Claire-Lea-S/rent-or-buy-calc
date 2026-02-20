import { CountryConfig, CalculatorInputs } from "./types";

// ── USA ────────────────────────────────────────────────────────────

const usa: CountryConfig = {
  code: "US",
  name: "United States",
  currency: "$",
  flag: "🇺🇸",
  mortgageInterestDeductible: true,
  regulations: [
    {
      title: "Capital Gains Exemption",
      description:
        "Exclude up to $250K ($500K married) of home sale profit from taxes if you lived there 2+ of the last 5 years.",
      impact: "buy-favors",
    },
    {
      title: "Mortgage Interest Deduction",
      description:
        "Deduct mortgage interest on up to $750K of loan balance (itemized filers only).",
      impact: "buy-favors",
    },
    {
      title: "SALT Cap",
      description:
        "State and local tax deduction capped at $10,000, limiting property tax deduction benefit.",
      impact: "rent-favors",
    },
    {
      title: "PMI Requirement",
      description:
        "Private Mortgage Insurance required if down payment is below 20%, adding to monthly costs.",
      impact: "rent-favors",
    },
  ],
  defaultOverrides: {
    homePrice: 400000,
    annualPropertyTaxRate: 1.1,
    annualHomeInsurance: 1800,
    monthlyRent: 2000,
    mortgageRate: 6.5,
    mortgageTermYears: 30,
    marginalTaxRate: 24,
    closingCostPercent: 3,
    sellingCostPercent: 6,
  },
  capitalGainsRule: (
    _inputs: CalculatorInputs,
    yearsOwned: number,
    profit: number
  ) => {
    // $250K single exemption after 2 years of residency
    if (yearsOwned >= 2) {
      const taxable = Math.max(0, profit - 250000);
      return taxable * 0.15; // long-term capital gains rate
    }
    // Short-term: taxed as ordinary income (simplified)
    return Math.max(0, profit) * 0.24;
  },
  purchaseTaxRule: () => 0, // no federal transfer tax (varies by state, ignored for simplicity)
};

// ── Germany ────────────────────────────────────────────────────────

const germany: CountryConfig = {
  code: "DE",
  name: "Germany",
  currency: "€",
  flag: "🇩🇪",
  mortgageInterestDeductible: false,
  regulations: [
    {
      title: "Spekulationsfrist (10-Year Rule)",
      description:
        "Sell your primary residence tax-free after 10 years of ownership. Within 10 years, gains are taxed as income.",
      impact: "buy-favors",
    },
    {
      title: "Grunderwerbsteuer (Transfer Tax)",
      description:
        "Purchase tax of 3.5%–6.5% depending on the federal state (using 5% average).",
      impact: "rent-favors",
    },
    {
      title: "No Mortgage Interest Deduction",
      description:
        "Owner-occupiers cannot deduct mortgage interest from income tax.",
      impact: "rent-favors",
    },
    {
      title: "Grundsteuer (Property Tax)",
      description:
        "Annual property tax, relatively low compared to the US (reformed in 2025).",
      impact: "neutral",
    },
  ],
  defaultOverrides: {
    homePrice: 350000,
    annualPropertyTaxRate: 0.5,
    annualHomeInsurance: 600,
    monthlyRent: 1200,
    mortgageRate: 3.5,
    mortgageTermYears: 25,
    marginalTaxRate: 35,
    closingCostPercent: 2,
    sellingCostPercent: 3,
    annualRentersInsurance: 150,
  },
  capitalGainsRule: (
    _inputs: CalculatorInputs,
    yearsOwned: number,
    profit: number
  ) => {
    // Tax-free after 10 years
    if (yearsOwned >= 10) return 0;
    // Within 10 years, taxed as income (~35%)
    return Math.max(0, profit) * 0.35;
  },
  purchaseTaxRule: (homePrice: number) => homePrice * 0.05, // ~5% average Grunderwerbsteuer
};

// ── United Kingdom ─────────────────────────────────────────────────

const uk: CountryConfig = {
  code: "UK",
  name: "United Kingdom",
  currency: "£",
  flag: "🇬🇧",
  mortgageInterestDeductible: false,
  regulations: [
    {
      title: "Private Residence Relief",
      description:
        "No capital gains tax on the sale of your primary residence.",
      impact: "buy-favors",
    },
    {
      title: "Stamp Duty Land Tax",
      description:
        "Tiered purchase tax: 0% up to £250K, 5% on £250K–£925K, 10% on £925K–£1.5M, 12% above.",
      impact: "rent-favors",
    },
    {
      title: "No Mortgage Interest Deduction",
      description:
        "Owner-occupiers cannot deduct mortgage interest from income tax.",
      impact: "rent-favors",
    },
  ],
  defaultOverrides: {
    homePrice: 300000,
    annualPropertyTaxRate: 0.5, // council tax approximation
    annualHomeInsurance: 500,
    monthlyRent: 1500,
    mortgageRate: 4.5,
    mortgageTermYears: 25,
    marginalTaxRate: 20,
    closingCostPercent: 2,
    sellingCostPercent: 2,
    annualRentersInsurance: 200,
  },
  capitalGainsRule: () => 0, // primary residence exempt
  purchaseTaxRule: (homePrice: number) => {
    // Tiered Stamp Duty
    let tax = 0;
    if (homePrice > 250000) tax += Math.min(homePrice - 250000, 675000) * 0.05;
    if (homePrice > 925000) tax += Math.min(homePrice - 925000, 575000) * 0.1;
    if (homePrice > 1500000) tax += (homePrice - 1500000) * 0.12;
    return tax;
  },
};

// ── Canada ──────────────────────────────────────────────────────────

const canada: CountryConfig = {
  code: "CA",
  name: "Canada",
  currency: "$",
  flag: "🇨🇦",
  mortgageInterestDeductible: false,
  regulations: [
    {
      title: "Principal Residence Exemption",
      description:
        "No capital gains tax on the sale of your principal residence.",
      impact: "buy-favors",
    },
    {
      title: "Land Transfer Tax",
      description:
        "Provincial tax on purchase (varies; Ontario ~1.5% average used here).",
      impact: "rent-favors",
    },
    {
      title: "No Mortgage Interest Deduction",
      description:
        "Cannot deduct mortgage interest on a principal residence from income.",
      impact: "rent-favors",
    },
    {
      title: "First-Time Buyer Incentives",
      description:
        "RRSP Home Buyers' Plan allows up to $35K withdrawal for first home, tax-free.",
      impact: "buy-favors",
    },
  ],
  defaultOverrides: {
    homePrice: 500000,
    annualPropertyTaxRate: 1.0,
    annualHomeInsurance: 1500,
    monthlyRent: 2200,
    mortgageRate: 5.0,
    mortgageTermYears: 25,
    marginalTaxRate: 30,
    closingCostPercent: 2,
    sellingCostPercent: 5,
    annualRentersInsurance: 300,
  },
  capitalGainsRule: () => 0, // principal residence exempt
  purchaseTaxRule: (homePrice: number) => homePrice * 0.015, // ~1.5% land transfer tax
};

// ── France ──────────────────────────────────────────────────────────

const france: CountryConfig = {
  code: "FR",
  name: "France",
  currency: "€",
  flag: "🇫🇷",
  mortgageInterestDeductible: false,
  regulations: [
    {
      title: "Primary Residence Exemption",
      description:
        "No capital gains tax on the sale of your primary residence (résidence principale).",
      impact: "buy-favors",
    },
    {
      title: "Notaire Fees",
      description:
        "Buyer pays ~7–8% in notaire fees on purchase (includes taxes and fees).",
      impact: "rent-favors",
    },
    {
      title: "Taxe Foncière",
      description:
        "Annual property tax paid by owners, varies by commune.",
      impact: "neutral",
    },
    {
      title: "IFI Wealth Tax",
      description:
        "Real estate wealth tax (IFI) if net property assets exceed €1.3M.",
      impact: "rent-favors",
    },
  ],
  defaultOverrides: {
    homePrice: 300000,
    annualPropertyTaxRate: 0.8,
    annualHomeInsurance: 500,
    monthlyRent: 1100,
    mortgageRate: 3.0,
    mortgageTermYears: 20,
    marginalTaxRate: 30,
    closingCostPercent: 8, // notaire fees included
    sellingCostPercent: 5,
    annualRentersInsurance: 150,
  },
  capitalGainsRule: () => 0, // primary residence exempt
  purchaseTaxRule: (homePrice: number) => homePrice * 0.075, // ~7.5% notaire fees
};

// ── Netherlands ────────────────────────────────────────────────────

const netherlands: CountryConfig = {
  code: "NL",
  name: "Netherlands",
  currency: "€",
  flag: "🇳🇱",
  mortgageInterestDeductible: true,
  regulations: [
    {
      title: "No Capital Gains on Primary Home",
      description:
        "Selling your own home is not subject to capital gains tax.",
      impact: "buy-favors",
    },
    {
      title: "Mortgage Interest Deduction",
      description:
        "Mortgage interest IS deductible for owner-occupiers (max 30 years, annuity/linear loans only).",
      impact: "buy-favors",
    },
    {
      title: "Eigenwoningforfait",
      description:
        "Deemed rental income tax: 0.35% of home value added to taxable income, partially offsetting the interest deduction.",
      impact: "rent-favors",
    },
    {
      title: "Transfer Tax (Overdrachtsbelasting)",
      description: "2% transfer tax on property purchase.",
      impact: "neutral",
    },
  ],
  defaultOverrides: {
    homePrice: 400000,
    annualPropertyTaxRate: 0.1, // very low, eigenwoningforfait is separate
    annualHomeInsurance: 500,
    monthlyRent: 1500,
    mortgageRate: 3.8,
    mortgageTermYears: 30,
    marginalTaxRate: 37,
    closingCostPercent: 2,
    sellingCostPercent: 3,
    annualRentersInsurance: 150,
  },
  capitalGainsRule: () => 0, // no capital gains on primary home
  purchaseTaxRule: (homePrice: number) => homePrice * 0.02, // 2% overdrachtsbelasting
};

// ── Registry ───────────────────────────────────────────────────────

export const countries: Record<string, CountryConfig> = {
  US: usa,
  DE: germany,
  UK: uk,
  CA: canada,
  FR: france,
  NL: netherlands,
};

export const countryList = Object.values(countries);
