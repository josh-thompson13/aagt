import type { FAQItem } from '@/types/content';
import { AppConfig } from '@/utils/AppConfig';

export const faqs: FAQItem[] = [
  // Loan Basics
  {
    id: 'loan-amounts',
    question: 'What loan amounts do you offer?',
    answer: `We provide loans from ${AppConfig.loanRange.label} for business and investment purposes. The amount we can lend depends on the value of the security offered and the purpose of the loan.`,
    category: 'Loan Basics',
    tags: ['loan amount', 'limits', 'minimum', 'maximum'],
    featured: true,
    relatedQuestions: ['interest-rates', 'security-requirements', 'approval-time'],
  },
  {
    id: 'interest-rates',
    question: 'What are your interest rates?',
    answer: `Business and investment loans start from ${AppConfig.rates.business}% p.a. Second mortgages start from ${AppConfig.rates.secondMortgage}% p.a. The rate offered depends on the loan amount, term, security position and borrower. See our Rates and Fees page for current figures.`,
    category: 'Loan Basics',
    tags: ['interest rates', 'pricing', 'comparison', 'fees'],
    featured: true,
    relatedQuestions: ['loan-amounts', 'fees-charges', 'bank-comparison'],
  },
  {
    id: 'loan-terms',
    question: 'What loan terms are available?',
    answer: `Our loans are short-term facilities of ${AppConfig.terms.label}. They are designed to fund a specific purpose, such as a settlement, acquisition or working capital need, with a clear exit such as a sale, refinance to a bank or business cash flow.`,
    category: 'Loan Basics',
    tags: ['loan terms', 'repayment', 'flexibility', 'duration'],
    featured: false,
    relatedQuestions: ['repayment-options', 'early-repayment', 'interest-only'],
  },

  // Application Process
  {
    id: 'approval-time',
    question: 'How quickly can I get approved?',
    answer:
      'We offer same day approval for most complete applications. Because we lend our own funds there is no committee to wait for. Settlement typically occurs within 4 business days of approval, once your solicitor has witnessed the loan documents.',
    category: 'Application Process',
    tags: ['approval time', 'fast approval', 'same day', 'quick'],
    featured: true,
    relatedQuestions: ['documentation-required', 'application-process'],
  },
  {
    id: 'documentation-required',
    question: 'What documentation do I need to provide?',
    answer:
      'We do not require full financial statements or tax returns. To assess an application we typically need identification for the directors or trustees, details of the borrowing entity, details and an estimated value of the security property, any debt currently secured against it, and the loan purpose and exit strategy. We confirm anything further after the initial assessment.',
    category: 'Application Process',
    tags: ['documentation', 'requirements', 'paperwork', 'application', 'no doc'],
    featured: false,
    relatedQuestions: ['approval-time', 'eligibility-criteria', 'application-process'],
  },
  {
    id: 'application-process',
    question: 'What is the application process?',
    answer:
      'Submit the online application or call us. We assess the security and loan purpose and usually issue an approval the same day. We then prepare the loan documents, your solicitor witnesses them and provides independent legal advice, and we settle, typically within 4 business days.',
    category: 'Application Process',
    tags: ['application process', 'steps', 'procedure', 'how to apply'],
    featured: false,
    relatedQuestions: ['approval-time', 'documentation-required'],
  },

  // Eligibility & Requirements
  {
    id: 'eligibility-criteria',
    question: 'What are the eligibility criteria?',
    answer:
      'We lend to companies, incorporated bodies and trustees for business or investment purposes. We do not provide personal or consumer loans. You will need Australian real estate to offer as first or second mortgage security, a clear purpose for the funds and a realistic exit strategy.',
    category: 'Eligibility & Requirements',
    tags: ['eligibility', 'criteria', 'requirements', 'qualify'],
    featured: false,
    relatedQuestions: ['security-requirements', 'credit-requirements', 'documentation-required'],
  },
  {
    id: 'security-requirements',
    question: 'What security do you accept?',
    answer:
      'Every loan is secured by a first or second mortgage over Australian residential or commercial real estate. Additional assets can support an application but cannot replace real estate security.',
    category: 'Eligibility & Requirements',
    tags: ['security', 'collateral', 'property', 'assets'],
    featured: false,
    relatedQuestions: ['eligibility-criteria', 'lvr-requirements', 'second-mortgage'],
  },
  {
    id: 'credit-requirements',
    question: 'Do you lend to borrowers with poor credit?',
    answer:
      'We consider applications from borrowers with impaired credit. As a private lender we focus on the security, the purpose of the loan and how it will be repaid rather than on credit scores alone. Each application is assessed on its merits.',
    category: 'Eligibility & Requirements',
    tags: ['credit score', 'poor credit', 'bad credit', 'credit history'],
    featured: true,
    relatedQuestions: ['eligibility-criteria', 'security-requirements', 'approval-time'],
  },
  {
    id: 'lvr-requirements',
    question: 'What loan-to-value ratio do you lend to?',
    answer: `First mortgage loans are available up to ${AppConfig.lvr.firstMortgage}% of the property value. Second mortgages are available up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR, taking into account the existing first mortgage.`,
    category: 'Eligibility & Requirements',
    tags: ['LVR', 'loan to value', 'equity', 'second mortgage'],
    featured: false,
    relatedQuestions: ['security-requirements', 'second-mortgage', 'investment-property-loans'],
  },

  // Fees & Costs
  {
    id: 'fees-charges',
    question: 'What fees and charges apply?',
    answer: `There is no application fee. An establishment fee of ${AppConfig.fees.establishment} applies. There are no ongoing monthly fees and no early exit fees. Third-party costs such as valuation, legal and government charges are disclosed before you commit.`,
    category: 'Fees & Costs',
    tags: ['fees', 'charges', 'costs', 'pricing'],
    featured: true,
    relatedQuestions: ['interest-rates', 'hidden-fees', 'early-repayment'],
  },
  {
    id: 'hidden-fees',
    question: 'Are there any hidden fees?',
    answer:
      'No. Every fee is listed on our Rates and Fees page and confirmed in writing in your loan offer before you proceed. Your own solicitor will also explain the costs to you as part of independent legal advice.',
    category: 'Fees & Costs',
    tags: ['hidden fees', 'transparent', 'no surprises', 'disclosure'],
    featured: false,
    relatedQuestions: ['fees-charges', 'interest-rates'],
  },

  // Repayment & Terms
  {
    id: 'repayment-options',
    question: 'What repayment options are available?',
    answer:
      'Most loans are interest-only for the term, with the principal repaid at the end from the sale, refinance or cash flow event identified in your exit strategy. Interest can be paid monthly or capitalised into the loan where the LVR allows.',
    category: 'Repayment & Terms',
    tags: ['repayment', 'payment options', 'flexibility', 'cash flow'],
    featured: false,
    relatedQuestions: ['interest-only', 'early-repayment', 'loan-terms'],
  },
  {
    id: 'early-repayment',
    question: 'Can I repay my loan early?',
    answer:
      'Yes. There is no early exit fee, so you can repay at any time once any agreed minimum interest period in your loan agreement has passed. Early repayment terms are set out clearly in your loan offer.',
    category: 'Repayment & Terms',
    tags: ['early repayment', 'no penalty', 'flexibility', 'save interest'],
    featured: false,
    relatedQuestions: ['repayment-options', 'fees-charges', 'loan-terms'],
  },
  {
    id: 'interest-only',
    question: 'Do you offer interest-only or capitalised interest?',
    answer:
      'Yes. Interest-only repayments are standard on our loans, and where the security value allows we can capitalise interest so that no repayments are due during the term.',
    category: 'Repayment & Terms',
    tags: ['interest only', 'capitalised interest', 'cash flow'],
    featured: false,
    relatedQuestions: ['repayment-options', 'loan-terms'],
  },

  // Comparison & Advantages
  {
    id: 'bank-comparison',
    question: 'How do you compare to banks?',
    answer:
      'Banks may offer lower headline rates but typically take weeks to approve and settle, require full financials and decide by committee. We approve the same day, settle in as little as 4 business days, need minimal documentation and make decisions in-house. Private lending suits short-term needs where speed and certainty matter more than the lowest rate.',
    category: 'Comparison & Advantages',
    tags: ['bank comparison', 'advantages', 'speed', 'service'],
    featured: true,
    relatedQuestions: ['approval-time', 'private-lender-benefits'],
  },
  {
    id: 'private-lender-benefits',
    question: 'What are the benefits of using a private lender?',
    answer:
      'Speed, flexibility and direct access to the decision maker. Private lenders can consider circumstances that banks cannot, such as recent credit events, incomplete financials or tight settlement deadlines, and can structure the loan around a clear exit rather than long-term serviceability.',
    category: 'Comparison & Advantages',
    tags: ['private lender', 'benefits', 'flexibility', 'personal service'],
    featured: false,
    relatedQuestions: ['bank-comparison', 'credit-requirements'],
  },

  // Investment & Property
  {
    id: 'investment-property-loans',
    question: 'Do you provide investment property loans?',
    answer: `Yes. Investment property loans start from ${AppConfig.rates.investment}% p.a. with up to ${AppConfig.lvr.firstMortgage}% LVR, interest-only or capitalised interest, and portfolio lending for experienced investors. We fund residential, commercial and development properties for corporate and trustee borrowers only, not individuals borrowing in their own name.`,
    category: 'Investment & Property',
    tags: ['investment property', 'property loans', 'portfolio lending', 'LVR'],
    featured: false,
    relatedQuestions: ['lvr-requirements', 'second-mortgage'],
  },
  {
    id: 'second-mortgage',
    question: 'How does a second mortgage work?',
    answer: `A second mortgage sits behind your existing lender, so you can release equity without refinancing your first mortgage. We lend up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR, with rates from ${AppConfig.rates.secondMortgage}% p.a. Your first mortgagee may need to consent to the second registration.`,
    category: 'Investment & Property',
    tags: ['second mortgage', 'equity release', 'caveat', 'refinance'],
    featured: false,
    relatedQuestions: ['lvr-requirements', 'security-requirements', 'interest-rates'],
  },

  // Business Loans
  {
    id: 'business-loan-purposes',
    question: 'What can I use a business loan for?',
    answer:
      'Any worthwhile business or investment purpose, including expansion, equipment, acquisitions, working capital, tax debts, property settlement, site amalgamation and refinancing. We do not lend for personal, domestic or household purposes.',
    category: 'Business Loans',
    tags: ['business loan purposes', 'expansion', 'equipment', 'working capital'],
    featured: false,
    relatedQuestions: ['eligibility-criteria', 'loan-amounts'],
  },
];

export const faqCategories = [
  {
    id: 'loan-basics',
    name: 'Loan Basics',
    description: 'Essential information about our loan products',
    icon: '💡',
  },
  {
    id: 'application-process',
    name: 'Application Process',
    description: 'How to apply and what to expect',
    icon: '📋',
  },
  {
    id: 'eligibility-requirements',
    name: 'Eligibility & Requirements',
    description: 'Who can apply and what we need',
    icon: '✅',
  },
  {
    id: 'fees-costs',
    name: 'Fees & Costs',
    description: 'Our pricing and fee structure',
    icon: '💰',
  },
  {
    id: 'repayment-terms',
    name: 'Repayment & Terms',
    description: 'Payment options and loan terms',
    icon: '📅',
  },
  {
    id: 'comparison-advantages',
    name: 'Comparison & Advantages',
    description: 'How we compare to other lenders',
    icon: '🏆',
  },
  {
    id: 'investment-property',
    name: 'Investment & Property',
    description: 'Property and investment lending',
    icon: '🏘️',
  },
  {
    id: 'business-loans',
    name: 'Business Loans',
    description: 'Business funding and expansion',
    icon: '🏢',
  },
];

export const featuredFAQs = faqs.filter((faq) => faq.featured);
