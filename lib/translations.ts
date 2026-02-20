export type Lang = "en" | "fr" | "de";

export interface TranslationStrings {
  // Header
  title: string;
  subtitle: string;
  footer: string;

  // Sections
  sectionCountry: string;
  sectionProperty: string;
  sectionMortgage: string;
  sectionRent: string;
  sectionFinancial: string;

  // Input labels
  homePrice: string;
  downPayment: string;
  homeAppreciation: string;
  propertyTaxRate: string;
  homeInsurance: string;
  maintenance: string;
  mortgageRate: string;
  loanTerm: string;
  closingCosts: string;
  sellingCosts: string;
  monthlyRent: string;
  annualRentGrowth: string;
  rentersInsurance: string;
  investmentReturn: string;
  marginalTaxRate: string;
  timeHorizon: string;

  // Tooltips
  tipDownPayment: string;
  tipAppreciation: string;
  tipMaintenance: string;
  tipClosingCosts: string;
  tipSellingCosts: string;
  tipInvestmentReturn: string;

  // Suffixes
  yr: string;

  // Results summary
  breakeven: string;
  netWorthAdvantage: string;
  monthlyCostsYr1: string;
  buyingWinsAfter: string; // "Buying wins after year {0}"
  rentingWinsHorizon: string;
  buyingBuildsWealth: string;
  rentingBuildsWealth: string;
  vsRenting: string; // "vs {0} renting"

  // Chart
  netWorthOverTime: string;
  buying: string;
  renting: string;
  breakevenLabel: string;
  yrPrefix: string; // "Yr" for chart axis

  // Assumptions
  derivedAssumptions: string;
  aDownPayment: string;
  aLoanAmount: string;
  aClosingCosts: string;
  aPurchaseTransferTax: string;
  aTotalUpfront: string;
  aMonthlyPI: string;
  aTotalInterest: string;
  aPMI: string;
  aMortgageDeductible: string;
  aRenterInvestment: string;
  aInvestmentReturn: string;
  yes: string;
  no: string;

  // Regulations
  taxRulesTitle: string; // "{0} — Tax & Regulation Rules"
  favorsBuying: string;
  favorsRenting: string;
  neutral: string;

  // Badge
  loadingRate: string;
  rateUnavailable: string;

  // Formatters
  yearN: string; // "Year {0}"
  never: string;
  perMonth: string; // "/mo"

  // Country names
  countryNames: Record<string, string>;

  // Regulation texts per country (must match order in countries.ts)
  regulations: Record<string, Array<{ title: string; description: string }>>;
}

// ── English ────────────────────────────────────────────────────────

const en: TranslationStrings = {
  title: "Rent or Buy Calculator",
  subtitle: "Compare the financial outcome of renting vs buying a home",
  footer: "Built with Next.js, TypeScript & Recharts",

  sectionCountry: "Country",
  sectionProperty: "Property",
  sectionMortgage: "Mortgage",
  sectionRent: "Rent",
  sectionFinancial: "Financial Assumptions",

  homePrice: "Home Price",
  downPayment: "Down Payment",
  homeAppreciation: "Home Appreciation",
  propertyTaxRate: "Property Tax Rate",
  homeInsurance: "Home Insurance (annual)",
  maintenance: "Maintenance",
  mortgageRate: "Mortgage Rate",
  loanTerm: "Loan Term",
  closingCosts: "Closing Costs",
  sellingCosts: "Selling Costs",
  monthlyRent: "Monthly Rent",
  annualRentGrowth: "Annual Rent Growth",
  rentersInsurance: "Renter's Insurance (annual)",
  investmentReturn: "Investment Return",
  marginalTaxRate: "Marginal Tax Rate",
  timeHorizon: "Time Horizon",

  tipDownPayment: "Percentage of home price paid upfront",
  tipAppreciation: "Expected annual home value growth",
  tipMaintenance: "Annual maintenance as % of home value",
  tipClosingCosts: "One-time purchase costs (% of home price)",
  tipSellingCosts: "Agent fees, transfer taxes when selling",
  tipInvestmentReturn: "Expected annual return on renter's investments",

  yr: " yr",

  breakeven: "Breakeven",
  netWorthAdvantage: "Net Worth Advantage",
  monthlyCostsYr1: "Monthly Costs (Yr 1)",
  buyingWinsAfter: "Buying wins after year {0}",
  rentingWinsHorizon: "Renting wins for this horizon",
  buyingBuildsWealth: "Buying builds more wealth",
  rentingBuildsWealth: "Renting builds more wealth",
  vsRenting: "vs {0} renting",

  netWorthOverTime: "Net Worth Over Time",
  buying: "Buying",
  renting: "Renting",
  breakevenLabel: "Breakeven",
  yrPrefix: "Yr",

  derivedAssumptions: "Derived Assumptions",
  aDownPayment: "Down Payment",
  aLoanAmount: "Loan Amount",
  aClosingCosts: "Closing Costs",
  aPurchaseTransferTax: "Purchase/Transfer Tax",
  aTotalUpfront: "Total Upfront (Buyer)",
  aMonthlyPI: "Monthly P&I Payment",
  aTotalInterest: "Total Interest Paid",
  aPMI: "PMI Applies",
  aMortgageDeductible: "Mortgage Interest Deductible",
  aRenterInvestment: "Renter Initial Investment",
  aInvestmentReturn: "Investment Return",
  yes: "Yes",
  no: "No",

  taxRulesTitle: "{0} — Tax & Regulation Rules",
  favorsBuying: "Favors buying",
  favorsRenting: "Favors renting",
  neutral: "Neutral",

  loadingRate: "Loading rate...",
  rateUnavailable: "Rate unavailable",

  yearN: "Year {0}",
  never: "Never",
  perMonth: "/mo",

  countryNames: {
    FR: "France",
    DE: "Germany",
    NL: "Netherlands",
    UK: "United Kingdom",
    US: "United States",
    CA: "Canada",
  },

  regulations: {
    FR: [
      { title: "Primary Residence Exemption", description: "No capital gains tax on the sale of your primary residence (résidence principale)." },
      { title: "Notaire Fees", description: "Buyer pays ~7–8% in notaire fees on purchase (includes taxes and fees)." },
      { title: "Taxe Foncière", description: "Annual property tax paid by owners, varies by commune." },
      { title: "IFI Wealth Tax", description: "Real estate wealth tax (IFI) if net property assets exceed €1.3M." },
    ],
    DE: [
      { title: "Spekulationsfrist (10-Year Rule)", description: "Sell your primary residence tax-free after 10 years of ownership. Within 10 years, gains are taxed as income." },
      { title: "Grunderwerbsteuer (Transfer Tax)", description: "Purchase tax of 3.5%–6.5% depending on the federal state (using 5% average)." },
      { title: "No Mortgage Interest Deduction", description: "Owner-occupiers cannot deduct mortgage interest from income tax." },
      { title: "Grundsteuer (Property Tax)", description: "Annual property tax, relatively low compared to the US (reformed in 2025)." },
    ],
    NL: [
      { title: "No Capital Gains on Primary Home", description: "Selling your own home is not subject to capital gains tax." },
      { title: "Mortgage Interest Deduction", description: "Mortgage interest IS deductible for owner-occupiers (max 30 years, annuity/linear loans only)." },
      { title: "Eigenwoningforfait", description: "Deemed rental income tax: 0.35% of home value added to taxable income, partially offsetting the interest deduction." },
      { title: "Transfer Tax (Overdrachtsbelasting)", description: "2% transfer tax on property purchase." },
    ],
    UK: [
      { title: "Private Residence Relief", description: "No capital gains tax on the sale of your primary residence." },
      { title: "Stamp Duty Land Tax", description: "Tiered purchase tax: 0% up to £250K, 5% on £250K–£925K, 10% on £925K–£1.5M, 12% above." },
      { title: "No Mortgage Interest Deduction", description: "Owner-occupiers cannot deduct mortgage interest from income tax." },
    ],
    US: [
      { title: "Capital Gains Exemption", description: "Exclude up to $250K ($500K married) of home sale profit from taxes if you lived there 2+ of the last 5 years." },
      { title: "Mortgage Interest Deduction", description: "Deduct mortgage interest on up to $750K of loan balance (itemized filers only)." },
      { title: "SALT Cap", description: "State and local tax deduction capped at $10,000, limiting property tax deduction benefit." },
      { title: "PMI Requirement", description: "Private Mortgage Insurance required if down payment is below 20%, adding to monthly costs." },
    ],
    CA: [
      { title: "Principal Residence Exemption", description: "No capital gains tax on the sale of your principal residence." },
      { title: "Land Transfer Tax", description: "Provincial tax on purchase (varies; Ontario ~1.5% average used here)." },
      { title: "No Mortgage Interest Deduction", description: "Cannot deduct mortgage interest on a principal residence from income." },
      { title: "First-Time Buyer Incentives", description: "RRSP Home Buyers' Plan allows up to $35K withdrawal for first home, tax-free." },
    ],
  },
};

// ── French ─────────────────────────────────────────────────────────

const fr: TranslationStrings = {
  title: "Calculateur Louer ou Acheter",
  subtitle: "Comparez le résultat financier de la location et de l'achat",
  footer: "Construit avec Next.js, TypeScript & Recharts",

  sectionCountry: "Pays",
  sectionProperty: "Bien immobilier",
  sectionMortgage: "Crédit immobilier",
  sectionRent: "Location",
  sectionFinancial: "Hypothèses financières",

  homePrice: "Prix du bien",
  downPayment: "Apport personnel",
  homeAppreciation: "Appréciation annuelle",
  propertyTaxRate: "Taxe foncière",
  homeInsurance: "Assurance habitation (annuelle)",
  maintenance: "Entretien",
  mortgageRate: "Taux du crédit",
  loanTerm: "Durée du prêt",
  closingCosts: "Frais d'acquisition",
  sellingCosts: "Frais de vente",
  monthlyRent: "Loyer mensuel",
  annualRentGrowth: "Hausse annuelle du loyer",
  rentersInsurance: "Assurance locataire (annuelle)",
  investmentReturn: "Rendement des placements",
  marginalTaxRate: "Taux marginal d'imposition",
  timeHorizon: "Horizon temporel",

  tipDownPayment: "Pourcentage du prix payé comptant",
  tipAppreciation: "Croissance annuelle attendue de la valeur du bien",
  tipMaintenance: "Entretien annuel en % de la valeur du bien",
  tipClosingCosts: "Frais d'achat ponctuels (% du prix du bien)",
  tipSellingCosts: "Frais d'agence et taxes lors de la revente",
  tipInvestmentReturn: "Rendement annuel attendu des placements du locataire",

  yr: " ans",

  breakeven: "Seuil de rentabilité",
  netWorthAdvantage: "Avantage patrimonial",
  monthlyCostsYr1: "Coûts mensuels (An 1)",
  buyingWinsAfter: "L'achat est rentable après l'année {0}",
  rentingWinsHorizon: "La location l'emporte sur cet horizon",
  buyingBuildsWealth: "L'achat construit plus de patrimoine",
  rentingBuildsWealth: "La location construit plus de patrimoine",
  vsRenting: "vs {0} en location",

  netWorthOverTime: "Patrimoine net dans le temps",
  buying: "Achat",
  renting: "Location",
  breakevenLabel: "Seuil",
  yrPrefix: "An",

  derivedAssumptions: "Hypothèses dérivées",
  aDownPayment: "Apport personnel",
  aLoanAmount: "Montant du prêt",
  aClosingCosts: "Frais d'acquisition",
  aPurchaseTransferTax: "Droits de mutation",
  aTotalUpfront: "Total initial (acheteur)",
  aMonthlyPI: "Mensualité (capital + intérêts)",
  aTotalInterest: "Total des intérêts payés",
  aPMI: "Assurance emprunteur",
  aMortgageDeductible: "Intérêts déductibles",
  aRenterInvestment: "Investissement initial du locataire",
  aInvestmentReturn: "Rendement des placements",
  yes: "Oui",
  no: "Non",

  taxRulesTitle: "{0} — Règles fiscales et réglementaires",
  favorsBuying: "Favorise l'achat",
  favorsRenting: "Favorise la location",
  neutral: "Neutre",

  loadingRate: "Chargement du taux...",
  rateUnavailable: "Taux indisponible",

  yearN: "Année {0}",
  never: "Jamais",
  perMonth: "/mois",

  countryNames: {
    FR: "France",
    DE: "Allemagne",
    NL: "Pays-Bas",
    UK: "Royaume-Uni",
    US: "États-Unis",
    CA: "Canada",
  },

  regulations: {
    FR: [
      { title: "Exonération résidence principale", description: "Aucune plus-value imposable lors de la vente de votre résidence principale." },
      { title: "Frais de notaire", description: "L'acheteur paie environ 7 à 8 % de frais de notaire (incluant taxes et honoraires)." },
      { title: "Taxe foncière", description: "Impôt annuel payé par les propriétaires, variable selon la commune." },
      { title: "IFI (Impôt sur la Fortune Immobilière)", description: "Impôt sur la fortune immobilière si le patrimoine net immobilier dépasse 1,3 M€." },
    ],
    DE: [
      { title: "Spekulationsfrist (règle des 10 ans)", description: "Revente sans impôt sur la plus-value après 10 ans de détention. Avant 10 ans, les gains sont imposés comme un revenu." },
      { title: "Grunderwerbsteuer (droits de mutation)", description: "Taxe d'achat de 3,5 % à 6,5 % selon le Land (5 % en moyenne)." },
      { title: "Pas de déduction des intérêts", description: "Les propriétaires occupants ne peuvent pas déduire les intérêts d'emprunt de leurs impôts." },
      { title: "Grundsteuer (taxe foncière)", description: "Taxe foncière annuelle, relativement faible par rapport aux États-Unis (réformée en 2025)." },
    ],
    NL: [
      { title: "Pas de plus-value sur résidence principale", description: "La vente de votre résidence principale n'est pas soumise à l'impôt sur les plus-values." },
      { title: "Déduction des intérêts hypothécaires", description: "Les intérêts d'emprunt SONT déductibles pour les propriétaires occupants (max 30 ans, prêts annuité/linéaire uniquement)." },
      { title: "Eigenwoningforfait", description: "Revenu locatif fictif imposable : 0,35 % de la valeur du bien ajouté au revenu imposable." },
      { title: "Droits de mutation (Overdrachtsbelasting)", description: "Taxe de mutation de 2 % sur l'achat immobilier." },
    ],
    UK: [
      { title: "Private Residence Relief", description: "Pas d'impôt sur les plus-values lors de la vente de votre résidence principale." },
      { title: "Stamp Duty Land Tax", description: "Taxe d'achat par tranches : 0 % jusqu'à £250K, 5 % de £250K à £925K, 10 % de £925K à £1,5M, 12 % au-delà." },
      { title: "Pas de déduction des intérêts", description: "Les propriétaires occupants ne peuvent pas déduire les intérêts d'emprunt." },
    ],
    US: [
      { title: "Exonération des plus-values", description: "Exclusion jusqu'à 250 K$ (500 K$ en couple) du bénéfice de vente si vous y avez résidé 2 ans sur les 5 dernières années." },
      { title: "Déduction des intérêts hypothécaires", description: "Déduction des intérêts sur un prêt jusqu'à 750 K$ (déclaration détaillée uniquement)." },
      { title: "Plafond SALT", description: "Déduction des impôts locaux plafonnée à 10 000 $, limitant l'avantage fiscal de la taxe foncière." },
      { title: "Assurance hypothécaire (PMI)", description: "Assurance obligatoire si l'apport est inférieur à 20 %, augmentant les coûts mensuels." },
    ],
    CA: [
      { title: "Exonération résidence principale", description: "Aucun impôt sur les plus-values lors de la vente de votre résidence principale." },
      { title: "Droits de mutation", description: "Taxe provinciale à l'achat (variable ; environ 1,5 % en Ontario)." },
      { title: "Pas de déduction des intérêts", description: "Impossible de déduire les intérêts d'emprunt sur une résidence principale." },
      { title: "Incitatifs premiers acheteurs", description: "Le RAP permet de retirer jusqu'à 35 000 $ d'un REER pour un premier achat, sans impôt." },
    ],
  },
};

// ── German ─────────────────────────────────────────────────────────

const de: TranslationStrings = {
  title: "Mieten oder Kaufen Rechner",
  subtitle: "Vergleichen Sie das finanzielle Ergebnis von Mieten und Kaufen",
  footer: "Erstellt mit Next.js, TypeScript & Recharts",

  sectionCountry: "Land",
  sectionProperty: "Immobilie",
  sectionMortgage: "Baufinanzierung",
  sectionRent: "Miete",
  sectionFinancial: "Finanzielle Annahmen",

  homePrice: "Kaufpreis",
  downPayment: "Eigenkapital",
  homeAppreciation: "Wertsteigerung p.a.",
  propertyTaxRate: "Grundsteuer",
  homeInsurance: "Gebäudeversicherung (jährlich)",
  maintenance: "Instandhaltung",
  mortgageRate: "Zinssatz",
  loanTerm: "Laufzeit",
  closingCosts: "Kaufnebenkosten",
  sellingCosts: "Verkaufskosten",
  monthlyRent: "Monatliche Miete",
  annualRentGrowth: "Jährliche Mietsteigerung",
  rentersInsurance: "Hausratversicherung (jährlich)",
  investmentReturn: "Anlagerendite",
  marginalTaxRate: "Grenzsteuersatz",
  timeHorizon: "Zeithorizont",

  tipDownPayment: "Anteil des Kaufpreises als Eigenkapital",
  tipAppreciation: "Erwartete jährliche Wertsteigerung der Immobilie",
  tipMaintenance: "Jährliche Instandhaltung in % des Immobilienwerts",
  tipClosingCosts: "Einmalige Kaufnebenkosten (% des Kaufpreises)",
  tipSellingCosts: "Maklergebühren und Steuern beim Verkauf",
  tipInvestmentReturn: "Erwartete jährliche Rendite der Geldanlage des Mieters",

  yr: " J.",

  breakeven: "Break-even",
  netWorthAdvantage: "Vermögensvorteil",
  monthlyCostsYr1: "Monatliche Kosten (Jahr 1)",
  buyingWinsAfter: "Kauf lohnt sich ab Jahr {0}",
  rentingWinsHorizon: "Mieten gewinnt in diesem Zeitraum",
  buyingBuildsWealth: "Kaufen baut mehr Vermögen auf",
  rentingBuildsWealth: "Mieten baut mehr Vermögen auf",
  vsRenting: "vs {0} Miete",

  netWorthOverTime: "Vermögensentwicklung über die Zeit",
  buying: "Kaufen",
  renting: "Mieten",
  breakevenLabel: "Break-even",
  yrPrefix: "J.",

  derivedAssumptions: "Abgeleitete Annahmen",
  aDownPayment: "Eigenkapital",
  aLoanAmount: "Darlehensbetrag",
  aClosingCosts: "Kaufnebenkosten",
  aPurchaseTransferTax: "Grunderwerbsteuer",
  aTotalUpfront: "Gesamtkosten Kauf (anfänglich)",
  aMonthlyPI: "Monatliche Rate (Zins + Tilgung)",
  aTotalInterest: "Gezahlte Zinsen gesamt",
  aPMI: "Kreditversicherung",
  aMortgageDeductible: "Zinsen steuerlich absetzbar",
  aRenterInvestment: "Anfangsinvestition des Mieters",
  aInvestmentReturn: "Anlagerendite",
  yes: "Ja",
  no: "Nein",

  taxRulesTitle: "{0} — Steuer- und Regelungsübersicht",
  favorsBuying: "Vorteil Kauf",
  favorsRenting: "Vorteil Miete",
  neutral: "Neutral",

  loadingRate: "Lade Zinssatz...",
  rateUnavailable: "Zinssatz nicht verfügbar",

  yearN: "Jahr {0}",
  never: "Nie",
  perMonth: "/Monat",

  countryNames: {
    FR: "Frankreich",
    DE: "Deutschland",
    NL: "Niederlande",
    UK: "Vereinigtes Königreich",
    US: "Vereinigte Staaten",
    CA: "Kanada",
  },

  regulations: {
    FR: [
      { title: "Steuerbefreiung Hauptwohnsitz", description: "Kein Kapitalertragssteuer beim Verkauf Ihres Hauptwohnsitzes (résidence principale)." },
      { title: "Notargebühren", description: "Käufer zahlt ca. 7–8 % Notargebühren (einschließlich Steuern und Gebühren)." },
      { title: "Taxe Foncière (Grundsteuer)", description: "Jährliche Grundsteuer, variiert je nach Gemeinde." },
      { title: "IFI Vermögenssteuer", description: "Immobilien-Vermögenssteuer (IFI) ab einem Netto-Immobilienvermögen von 1,3 Mio. €." },
    ],
    DE: [
      { title: "Spekulationsfrist (10-Jahres-Regel)", description: "Steuerfreier Verkauf des Eigenheims nach 10 Jahren Besitz. Innerhalb von 10 Jahren werden Gewinne als Einkommen versteuert." },
      { title: "Grunderwerbsteuer", description: "Kaufsteuer von 3,5 %–6,5 % je nach Bundesland (Durchschnitt 5 %)." },
      { title: "Kein Zinsabzug", description: "Selbstnutzer können Hypothekenzinsen nicht steuerlich absetzen." },
      { title: "Grundsteuer", description: "Jährliche Grundsteuer, im Vergleich zu den USA relativ niedrig (2025 reformiert)." },
    ],
    NL: [
      { title: "Kein Kapitalertrag auf Hauptwohnsitz", description: "Der Verkauf Ihres Eigenheims unterliegt keiner Kapitalertragssteuer." },
      { title: "Hypothekenzinsabzug", description: "Hypothekenzinsen SIND für Eigennutzer absetzbar (max. 30 Jahre, nur Annuitäten-/Lineardarlehen)." },
      { title: "Eigenwoningforfait", description: "Fiktives Mieteinkommen: 0,35 % des Immobilienwerts werden zum steuerpflichtigen Einkommen addiert." },
      { title: "Grunderwerbsteuer (Overdrachtsbelasting)", description: "2 % Grunderwerbsteuer beim Immobilienkauf." },
    ],
    UK: [
      { title: "Private Residence Relief", description: "Keine Kapitalertragssteuer beim Verkauf Ihres Hauptwohnsitzes." },
      { title: "Stamp Duty Land Tax", description: "Gestaffelte Kaufsteuer: 0 % bis £250K, 5 % £250K–£925K, 10 % £925K–£1,5M, 12 % darüber." },
      { title: "Kein Hypothekenzinsabzug", description: "Selbstnutzer können Hypothekenzinsen nicht von der Einkommensteuer absetzen." },
    ],
    US: [
      { title: "Kapitalertragsbefreiung", description: "Bis zu 250.000 $ (500.000 $ verheiratet) Gewinn beim Hausverkauf steuerfrei, wenn Sie dort 2+ der letzten 5 Jahre gelebt haben." },
      { title: "Hypothekenzinsabzug", description: "Hypothekenzinsen bis 750.000 $ Darlehenssumme absetzbar (nur bei Einzelveranlagung)." },
      { title: "SALT-Obergrenze", description: "Abzug lokaler Steuern auf 10.000 $ begrenzt, was den Grundsteuervorteil einschränkt." },
      { title: "PMI-Pflicht", description: "Private Hypothekenversicherung bei Eigenkapital unter 20 %, erhöht die monatlichen Kosten." },
    ],
    CA: [
      { title: "Hauptwohnsitzbefreiung", description: "Kein Kapitalertragssteuer beim Verkauf Ihres Hauptwohnsitzes." },
      { title: "Grunderwerbsteuer", description: "Provinzsteuer beim Kauf (variiert; Ontario ca. 1,5 %)." },
      { title: "Kein Hypothekenzinsabzug", description: "Hypothekenzinsen auf einen Hauptwohnsitz nicht absetzbar." },
      { title: "Erstkäufer-Anreize", description: "Der RRSP Home Buyers' Plan erlaubt bis zu 35.000 $ steuerfrei für den Erstkauf zu entnehmen." },
    ],
  },
};

// ── Registry ───────────────────────────────────────────────────────

const allTranslations: Record<Lang, TranslationStrings> = { en, fr, de };

export function getTranslations(lang: Lang): TranslationStrings {
  return allTranslations[lang];
}

export const langOptions: Array<{ code: Lang; label: string }> = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "de", label: "DE" },
];
