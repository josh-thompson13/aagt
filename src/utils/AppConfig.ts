/**
 * Single source of truth for company details, contact information and the
 * headline lending terms that appear across the site. Update figures here
 * rather than in individual pages so the site never contradicts itself.
 */
export const AppConfig = {
  name: 'AAGT Private Loans',
  legalName: 'AAGT Private Loans atf the AAGT Trust',
  abn: '43 730 708 783',
  description:
    'Gold Coast private lender for Australian companies and trustees. Business loans, investment loans and second mortgages with same-day approval, Australia-wide.',
  tagline: 'Non-bank private lending for Australian businesses and investors',
  mission: 'Making business and investment funding accessible and straightforward',
  slogan: 'DREAM LESS, DO MORE',

  // Contact
  email: 'aagtpvtloans@gmail.com',
  phone: '+61 461 534 088',
  phoneHref: 'tel:+61461534088',
  hours: 'Monday to Friday, 9am to 6pm AEST',
  hoursShort: 'Mon–Fri 9am–6pm AEST',
  openingHours: 'Mo-Fr 09:00-18:00',
  responseTime: 'within 8 business hours',

  // Location
  location: {
    locality: 'Broadbeach',
    area: 'Gold Coast',
    region: 'Queensland',
    regionCode: 'QLD',
    country: 'Australia',
    countryCode: 'AU',
  },

  // Site
  productionUrl: 'https://aagtpvtloans.com',

  // Headline lending terms
  loanRange: {
    min: 150000,
    max: 10000000,
    currency: 'AUD',
    label: '$150,000 to $10,000,000',
    shortLabel: '$150K – $10M',
  },
  rates: {
    business: 9.5,
    investment: 9.5,
    secondMortgage: 15.95,
    ceiling: 16.95,
  },
  terms: {
    minMonths: 1,
    maxMonths: 12,
    label: '1–12 months',
  },
  lvr: {
    firstMortgage: 75,
    secondMortgageCombined: 70,
  },
  fees: {
    application: 'Nil',
    establishment: '1% of the loan amount',
    ongoing: 'Nil',
    earlyExit: 'Nil',
    thirdParty: 'Valuation, legal and government charges, disclosed before you commit',
  },
  turnaround: {
    approval: 'Same day',
    settlement: '4 business days',
  },
  features: [
    'Same day approval',
    '4-day settlement',
    'Minimal documentation',
    'Direct lender using our own funds',
  ],

  // Third-party form delivery. Web3Forms access keys are public by design.
  web3formsKey: '4d705a31-ec63-40d2-b497-6da0b50a5294',
} as const;

export const formatAud = (amount: number) =>
  new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    maximumFractionDigits: 0,
  }).format(amount);

/** Display a rate without trailing zeros: 9.5 → "9.5", 15.95 → "15.95". */
export const formatRate = (rate: number) => Number.parseFloat(rate.toFixed(2)).toString();
