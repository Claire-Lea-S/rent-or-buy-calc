import { CalculatorInputs } from "./types";

/** Base defaults (France-centric, overridden per country) */
export const defaultInputs: CalculatorInputs = {
  countryCode: "FR",

  // Property
  homePrice: 300000,
  downPaymentPercent: 20,
  annualHomeAppreciation: 3,
  annualPropertyTaxRate: 0.8,
  annualHomeInsurance: 500,
  annualMaintenancePercent: 1,
  closingCostPercent: 8,
  sellingCostPercent: 5,

  // Mortgage
  mortgageRate: 3.0,
  mortgageTermYears: 20,

  // Rent
  monthlyRent: 1100,
  annualRentGrowth: 3,
  annualRentersInsurance: 150,

  // Financial
  annualInvestmentReturn: 7,
  annualInflation: 2.5,
  marginalTaxRate: 30,
  timeHorizonYears: 10,
};
