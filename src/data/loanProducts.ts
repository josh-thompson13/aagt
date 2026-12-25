import type { LoanProduct } from '@/types/content';
import { AppConfig } from '@/utils/AppConfig';

const sharedFees = {
  application: AppConfig.fees.application,
  establishment: AppConfig.fees.establishment,
  ongoing: AppConfig.fees.ongoing,
  earlyExit: AppConfig.fees.earlyExit,
};

const sharedTurnaround = {
  approval: AppConfig.turnaround.approval,
  settlement: AppConfig.turnaround.settlement,
};

const sharedEligibility = [
  'Corporate, incorporated or trustee borrowing entity (no personal loans)',
  'Australian real estate available as first or second mortgage security',
  'A clear loan purpose and exit strategy',
  'Independent legal advice at settlement',
];

export const loanProducts: LoanProduct[] = [
  {
    id: 'business-expansion',
    title: 'Business Loans',
    slug: 'business-loans',
    category: 'business',
    shortDescription:
      'Fast, flexible funding for growth, acquisitions, equipment and working capital.',
    description:
      'Fund expansion, equipment, acquisitions or working capital with a short-term private loan secured by property. We lend our own funds, so decisions are made the same day and settlement can occur within 4 business days.',
    minAmount: AppConfig.loanRange.min,
    maxAmount: AppConfig.loanRange.max,
    minRate: AppConfig.rates.business,
    minTermMonths: AppConfig.terms.minMonths,
    maxTermMonths: AppConfig.terms.maxMonths,
    maxLvr: AppConfig.lvr.firstMortgage,
    features: [
      'Same day approval',
      '4-day settlement',
      'Interest-only repayment options',
      'No early exit fees',
      'Direct private lender',
      'Minimal documentation',
    ],
    eligibility: sharedEligibility,
    security: ['Commercial property', 'Residential property', 'Additional assets considered'],
    fees: sharedFees,
    turnaroundTime: sharedTurnaround,
    featured: true,
    popular: true,
  },
  {
    id: 'investment-property',
    title: 'Investment Property Loans',
    slug: 'investment-loans',
    category: 'investment',
    shortDescription:
      'Short-term funding for corporate and trustee property investors and developers who need to move quickly.',
    description:
      'Secure investment property, fund a development stage or bridge a settlement with a loan of up to 75% LVR. Interest can be capitalised so cash flow is not tied up during the loan term.',
    minAmount: AppConfig.loanRange.min,
    maxAmount: AppConfig.loanRange.max,
    minRate: AppConfig.rates.investment,
    minTermMonths: AppConfig.terms.minMonths,
    maxTermMonths: AppConfig.terms.maxMonths,
    maxLvr: AppConfig.lvr.firstMortgage,
    features: [
      'Up to 75% LVR',
      'Capitalised interest option',
      'Portfolio and cross-collateralised lending considered',
      'Same day approval',
      '4-day settlement',
      'No early exit fees',
    ],
    eligibility: sharedEligibility,
    security: [
      'Residential investment property (corporate and trustee borrowers only)',
      'Commercial property',
      'Development sites',
    ],
    fees: sharedFees,
    turnaroundTime: sharedTurnaround,
    featured: true,
    popular: false,
  },
  {
    id: 'second-mortgage',
    title: 'Second Mortgages',
    slug: 'second-mortgages',
    category: 'business',
    shortDescription:
      'Release equity behind your existing lender without refinancing your first mortgage.',
    description:
      'Access equity locked in property you already own while keeping your existing first mortgage in place. Suited to working capital, tax debts, acquisitions and bridging needs.',
    minAmount: AppConfig.loanRange.min,
    maxAmount: AppConfig.loanRange.max,
    minRate: AppConfig.rates.secondMortgage,
    minTermMonths: AppConfig.terms.minMonths,
    maxTermMonths: AppConfig.terms.maxMonths,
    maxLvr: AppConfig.lvr.secondMortgageCombined,
    features: [
      `Up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR`,
      'Keep your existing first mortgage',
      'No refinancing required',
      'Same day approval',
      '4-day settlement',
      'No early exit fees',
    ],
    eligibility: sharedEligibility,
    security: ['Second mortgage over residential or commercial property'],
    fees: sharedFees,
    turnaroundTime: sharedTurnaround,
    featured: false,
    popular: false,
  },
];

export const getProductsByCategory = (category: LoanProduct['category']) =>
  loanProducts.filter((product) => product.category === category);
