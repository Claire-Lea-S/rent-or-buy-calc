// ── Calculator Inputs (user-controllable) ──────────────────────────

export interface CalculatorInputs {
  // Country
  countryCode: string;

  // Property
  homePrice: number;
  downPaymentPercent: number;
  annualHomeAppreciation: number;
  annualPropertyTaxRate: number;
  annualHomeInsurance: number;
  annualMaintenancePercent: number; // % of home price
  closingCostPercent: number;
  sellingCostPercent: number;

  // Mortgage
  mortgageRate: number;
  mortgageTermYears: number;

  // Rent
  monthlyRent: number;
  annualRentGrowth: number;
  annualRentersInsurance: number;

  // Financial
  annualInvestmentReturn: number;
  annualInflation: number;
  marginalTaxRate: number;
  timeHorizonYears: number;
}

// ── Country Configuration ──────────────────────────────────────────

export interface Regulation {
  title: string;
  description: string;
  impact: "buy-favors" | "rent-favors" | "neutral";
}

export interface CountryConfig {
  code: string;
  name: string;
  currency: string;
  flag: string;
  regulations: Regulation[];
  defaultOverrides: Partial<CalculatorInputs>;
  /** Country-specific capital gains tax on home sale profit */
  capitalGainsRule: (
    inputs: CalculatorInputs,
    yearsOwned: number,
    profit: number
  ) => number;
  /** Country-specific purchase/transfer tax */
  purchaseTaxRule: (homePrice: number) => number;
  /** Whether mortgage interest is tax-deductible */
  mortgageInterestDeductible: boolean;
}

// ── Calculation Results ────────────────────────────────────────────

export interface YearlySnapshot {
  year: number;

  // Buyer
  homeValue: number;
  remainingBalance: number;
  homeEquity: number;
  buyerNetWorth: number; // equity minus selling costs & taxes
  annualBuyerCost: number;
  cumulativeBuyerCost: number;

  // Renter
  renterPortfolio: number;
  renterNetWorth: number;
  annualRenterCost: number;
  cumulativeRenterCost: number;

  // Comparison
  buyAdvantage: number; // positive = buying wins
}

export interface CalculatorResults {
  yearlyData: YearlySnapshot[];
  breakevenYear: number | null; // null if buying never wins
  finalBuyerNetWorth: number;
  finalRenterNetWorth: number;
  monthlyMortgagePayment: number;
  monthlyBuyerCost: number; // first year average
  monthlyRenterCost: number; // first year average
  totalInterestPaid: number;
}
