import { CalculatorInputs } from "./types";

/** Base defaults (US-centric, overridden per country) */
export const defaultInputs: CalculatorInputs = {
  countryCode: "US",

  // Property
  homePrice: 400000,
  downPaymentPercent: 20,
  annualHomeAppreciation: 3,
  annualPropertyTaxRate: 1.1,
  annualHomeInsurance: 1800,
  annualMaintenancePercent: 1,
  closingCostPercent: 3,
  sellingCostPercent: 6,

  // Mortgage
  mortgageRate: 6.5,
  mortgageTermYears: 30,

  // Rent
  monthlyRent: 2000,
  annualRentGrowth: 3,
  annualRentersInsurance: 300,

  // Financial
  annualInvestmentReturn: 7,
  annualInflation: 2.5,
  marginalTaxRate: 24,
  timeHorizonYears: 10,
};
