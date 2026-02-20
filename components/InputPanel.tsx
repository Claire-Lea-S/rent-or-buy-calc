"use client";

import { CalculatorInputs, CountryConfig } from "@/lib/types";
import { TranslationStrings } from "@/lib/translations";
import { countryList } from "@/lib/countries";
import SliderInput from "./SliderInput";
import CurrencyInput from "./CurrencyInput";
import PercentInput from "./PercentInput";

interface InputPanelProps {
  inputs: CalculatorInputs;
  country: CountryConfig;
  onChange: (patch: Partial<CalculatorInputs>) => void;
  onCountryChange: (code: string) => void;
  t: TranslationStrings;
}

function SectionHeader({ title }: { title: string }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mt-5 mb-3 first:mt-0">
      {title}
    </h3>
  );
}

export default function InputPanel({
  inputs,
  country,
  onChange,
  onCountryChange,
  t,
}: InputPanelProps) {
  const c = country.currency;

  return (
    <div className="space-y-1">
      {/* Country selector */}
      <SectionHeader title={t.sectionCountry} />
      <div className="grid grid-cols-3 gap-1.5">
        {countryList.map((cc) => (
          <button
            key={cc.code}
            onClick={() => onCountryChange(cc.code)}
            className={`text-sm py-2 px-1 rounded-lg border transition-colors ${
              cc.code === inputs.countryCode
                ? "border-teal-500 bg-teal-50 text-teal-700 font-medium"
                : "border-gray-200 hover:border-gray-300 text-gray-600"
            }`}
          >
            {cc.flag} {cc.code}
          </button>
        ))}
      </div>

      {/* Property */}
      <SectionHeader title={t.sectionProperty} />
      <CurrencyInput
        label={t.homePrice}
        value={inputs.homePrice}
        onChange={(v) => onChange({ homePrice: v })}
        currency={c}
        step={10000}
        max={5000000}
      />
      <SliderInput
        label={t.downPayment}
        value={inputs.downPaymentPercent}
        onChange={(v) => onChange({ downPaymentPercent: v })}
        min={0}
        max={100}
        step={1}
        suffix="%"
        tooltip={t.tipDownPayment}
      />
      <PercentInput
        label={t.homeAppreciation}
        value={inputs.annualHomeAppreciation}
        onChange={(v) => onChange({ annualHomeAppreciation: v })}
        min={-5}
        max={15}
        step={0.5}
        tooltip={t.tipAppreciation}
      />
      <PercentInput
        label={t.propertyTaxRate}
        value={inputs.annualPropertyTaxRate}
        onChange={(v) => onChange({ annualPropertyTaxRate: v })}
        min={0}
        max={5}
        step={0.1}
      />
      <CurrencyInput
        label={t.homeInsurance}
        value={inputs.annualHomeInsurance}
        onChange={(v) => onChange({ annualHomeInsurance: v })}
        currency={c}
        step={100}
        max={20000}
      />
      <PercentInput
        label={t.maintenance}
        value={inputs.annualMaintenancePercent}
        onChange={(v) => onChange({ annualMaintenancePercent: v })}
        min={0}
        max={5}
        step={0.1}
        tooltip={t.tipMaintenance}
      />

      {/* Mortgage */}
      <SectionHeader title={t.sectionMortgage} />
      <PercentInput
        label={t.mortgageRate}
        value={inputs.mortgageRate}
        onChange={(v) => onChange({ mortgageRate: v })}
        min={0}
        max={15}
        step={0.125}
      />
      <SliderInput
        label={t.loanTerm}
        value={inputs.mortgageTermYears}
        onChange={(v) => onChange({ mortgageTermYears: v })}
        min={5}
        max={40}
        step={5}
        suffix={t.yr}
      />
      <PercentInput
        label={t.closingCosts}
        value={inputs.closingCostPercent}
        onChange={(v) => onChange({ closingCostPercent: v })}
        min={0}
        max={15}
        step={0.5}
        tooltip={t.tipClosingCosts}
      />
      <PercentInput
        label={t.sellingCosts}
        value={inputs.sellingCostPercent}
        onChange={(v) => onChange({ sellingCostPercent: v })}
        min={0}
        max={15}
        step={0.5}
        tooltip={t.tipSellingCosts}
      />

      {/* Rent */}
      <SectionHeader title={t.sectionRent} />
      <CurrencyInput
        label={t.monthlyRent}
        value={inputs.monthlyRent}
        onChange={(v) => onChange({ monthlyRent: v })}
        currency={c}
        step={100}
        max={20000}
      />
      <PercentInput
        label={t.annualRentGrowth}
        value={inputs.annualRentGrowth}
        onChange={(v) => onChange({ annualRentGrowth: v })}
        min={0}
        max={10}
        step={0.5}
      />
      <CurrencyInput
        label={t.rentersInsurance}
        value={inputs.annualRentersInsurance}
        onChange={(v) => onChange({ annualRentersInsurance: v })}
        currency={c}
        step={50}
        max={5000}
      />

      {/* Financial */}
      <SectionHeader title={t.sectionFinancial} />
      <PercentInput
        label={t.investmentReturn}
        value={inputs.annualInvestmentReturn}
        onChange={(v) => onChange({ annualInvestmentReturn: v })}
        min={0}
        max={15}
        step={0.5}
        tooltip={t.tipInvestmentReturn}
      />
      <PercentInput
        label={t.marginalTaxRate}
        value={inputs.marginalTaxRate}
        onChange={(v) => onChange({ marginalTaxRate: v })}
        min={0}
        max={60}
        step={1}
      />
      <SliderInput
        label={t.timeHorizon}
        value={inputs.timeHorizonYears}
        onChange={(v) => onChange({ timeHorizonYears: v })}
        min={1}
        max={40}
        step={1}
        suffix={t.yr}
      />
    </div>
  );
}
