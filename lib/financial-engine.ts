import { CalculatorInputs, CalculatorResults, CountryConfig, YearlySnapshot } from "./types";

// ── Helpers ────────────────────────────────────────────────────────

/** Monthly payment for a fixed-rate amortizing loan (P&I) */
function monthlyPayment(principal: number, annualRate: number, years: number): number {
  const r = annualRate / 100 / 12;
  const n = years * 12;
  if (r === 0) return principal / n;
  return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

/** Remaining loan balance after `months` payments */
function remainingBalance(
  principal: number,
  annualRate: number,
  totalYears: number,
  monthsPaid: number
): number {
  const r = annualRate / 100 / 12;
  const n = totalYears * 12;
  if (r === 0) return principal - (principal / n) * monthsPaid;
  const pmt = monthlyPayment(principal, annualRate, totalYears);
  return principal * Math.pow(1 + r, monthsPaid) - pmt * ((Math.pow(1 + r, monthsPaid) - 1) / r);
}

/** Total interest paid in a given year (12-month period) */
function interestInYear(
  principal: number,
  annualRate: number,
  totalYears: number,
  year: number // 1-based
): number {
  const r = annualRate / 100 / 12;
  const pmt = monthlyPayment(principal, annualRate, totalYears);
  let interest = 0;

  for (let m = (year - 1) * 12; m < year * 12; m++) {
    const bal = remainingBalance(principal, annualRate, totalYears, m);
    const monthInterest = bal * r;
    interest += Math.min(monthInterest, pmt); // cap at payment amount
  }
  return interest;
}

// ── Main Calculation ───────────────────────────────────────────────

export function runCalculation(
  inputs: CalculatorInputs,
  country: CountryConfig
): CalculatorResults {
  const {
    homePrice,
    downPaymentPercent,
    annualHomeAppreciation,
    annualPropertyTaxRate,
    annualHomeInsurance,
    annualMaintenancePercent,
    closingCostPercent,
    sellingCostPercent,
    mortgageRate,
    mortgageTermYears,
    monthlyRent,
    annualRentGrowth,
    annualRentersInsurance,
    annualInvestmentReturn,
    marginalTaxRate,
    timeHorizonYears,
  } = inputs;

  const downPayment = homePrice * (downPaymentPercent / 100);
  const loanAmount = homePrice - downPayment;
  const closingCosts = homePrice * (closingCostPercent / 100);
  const purchaseTax = country.purchaseTaxRule(homePrice);
  const totalUpfrontBuyer = downPayment + closingCosts + purchaseTax;

  const monthlyPmt = monthlyPayment(loanAmount, mortgageRate, mortgageTermYears);

  // PMI: applies if down payment < 20%, ~0.5% of loan per year
  const pmiRate = downPaymentPercent < 20 ? 0.005 : 0;

  // Renter starts investing the difference between buyer upfront and nothing
  let renterPortfolio = totalUpfrontBuyer; // renter invests what they didn't spend on a house
  const monthlyInvestReturn = annualInvestmentReturn / 100 / 12;

  const yearlyData: YearlySnapshot[] = [];
  let cumulativeBuyerCost = 0;
  let cumulativeRenterCost = 0;
  let totalInterestPaid = 0;
  let breakevenYear: number | null = null;

  for (let year = 1; year <= timeHorizonYears; year++) {
    // ── Buyer costs for this year ────────────────────────────────

    // Home value at end of year
    const homeValue = homePrice * Math.pow(1 + annualHomeAppreciation / 100, year);
    const homeValueStart = homePrice * Math.pow(1 + annualHomeAppreciation / 100, year - 1);

    // Mortgage P&I (annual)
    const annualMortgage = monthlyPmt * 12;

    // Interest paid this year
    const yearInterest = year <= mortgageTermYears
      ? interestInYear(loanAmount, mortgageRate, mortgageTermYears, year)
      : 0;
    totalInterestPaid += yearInterest;

    // PMI (drops when LTV <= 80%)
    const balanceStart = year <= mortgageTermYears
      ? remainingBalance(loanAmount, mortgageRate, mortgageTermYears, (year - 1) * 12)
      : 0;
    const ltv = homeValueStart > 0 ? balanceStart / homeValueStart : 0;
    const annualPMI = ltv > 0.8 ? loanAmount * pmiRate : 0;

    // Property tax (grows with home value)
    const annualPropertyTax = homeValueStart * (annualPropertyTaxRate / 100);

    // Insurance + maintenance (grow with home value as proxy for inflation)
    const maintenanceFactor = Math.pow(1 + annualHomeAppreciation / 100, year - 1);
    const annualInsurance = annualHomeInsurance * maintenanceFactor;
    const annualMaintenance = homeValueStart * (annualMaintenancePercent / 100);

    // Tax deduction benefit (only in countries that allow it)
    let taxDeductionBenefit = 0;
    if (country.mortgageInterestDeductible) {
      taxDeductionBenefit = yearInterest * (marginalTaxRate / 100);
    }

    const annualBuyerCost =
      (year <= mortgageTermYears ? annualMortgage : 0) +
      annualPMI +
      annualPropertyTax +
      annualInsurance +
      annualMaintenance -
      taxDeductionBenefit;

    cumulativeBuyerCost += annualBuyerCost;

    // Remaining balance
    const balanceEnd = year <= mortgageTermYears
      ? Math.max(0, remainingBalance(loanAmount, mortgageRate, mortgageTermYears, year * 12))
      : 0;

    // Buyer net worth: home equity minus selling costs and capital gains tax
    const homeEquity = homeValue - balanceEnd;
    const sellingCosts = homeValue * (sellingCostPercent / 100);
    const profit = homeValue - homePrice; // gain over original price
    const capitalGainsTax = country.capitalGainsRule(inputs, year, profit);
    const buyerNetWorth = homeEquity - sellingCosts - capitalGainsTax;

    // ── Renter costs for this year ───────────────────────────────

    const currentRent = monthlyRent * Math.pow(1 + annualRentGrowth / 100, year - 1);
    const annualRent = currentRent * 12;
    const rentersIns = annualRentersInsurance * Math.pow(1 + annualRentGrowth / 100, year - 1);
    const annualRenterCost = annualRent + rentersIns;

    cumulativeRenterCost += annualRenterCost;

    // Renter invests monthly savings (buyer cost - renter cost, if positive)
    const monthlyBuyerCostThisYear = annualBuyerCost / 12;
    const monthlyRenterCostThisYear = annualRenterCost / 12;

    // Compound renter portfolio month by month
    for (let m = 0; m < 12; m++) {
      const monthlySavings = monthlyBuyerCostThisYear - monthlyRenterCostThisYear;
      // Renter invests savings if buyer costs more; withdraws if renter costs more
      renterPortfolio = renterPortfolio * (1 + monthlyInvestReturn) + monthlySavings;
    }

    const renterNetWorth = Math.max(0, renterPortfolio);

    // ── Comparison ───────────────────────────────────────────────

    const buyAdvantage = buyerNetWorth - renterNetWorth;

    if (breakevenYear === null && buyAdvantage > 0) {
      breakevenYear = year;
    }

    yearlyData.push({
      year,
      homeValue,
      remainingBalance: balanceEnd,
      homeEquity,
      buyerNetWorth,
      annualBuyerCost,
      cumulativeBuyerCost,
      renterPortfolio: renterNetWorth,
      renterNetWorth,
      annualRenterCost,
      cumulativeRenterCost,
      buyAdvantage,
    });
  }

  const lastYear = yearlyData[yearlyData.length - 1];

  // First-year monthly costs for summary
  const firstYear = yearlyData[0];
  const monthlyBuyerCost = firstYear ? firstYear.annualBuyerCost / 12 : 0;
  const monthlyRenterCost = firstYear ? firstYear.annualRenterCost / 12 : 0;

  return {
    yearlyData,
    breakevenYear,
    finalBuyerNetWorth: lastYear?.buyerNetWorth ?? 0,
    finalRenterNetWorth: lastYear?.renterNetWorth ?? 0,
    monthlyMortgagePayment: monthlyPmt,
    monthlyBuyerCost,
    monthlyRenterCost,
    totalInterestPaid,
  };
}
