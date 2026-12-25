export interface LoanProduct {
  id: string;
  title: string;
  slug: string;
  category: 'business' | 'investment';
  shortDescription: string;
  description: string;
  minAmount: number;
  maxAmount: number;
  /** Indicative starting rate, percent per annum. */
  minRate: number;
  minTermMonths: number;
  maxTermMonths: number;
  maxLvr: number;
  features: string[];
  eligibility: string[];
  security: string[];
  fees: {
    application: string;
    establishment: string;
    ongoing: string;
    earlyExit: string;
  };
  turnaroundTime: {
    approval: string;
    settlement: string;
  };
  featured: boolean;
  popular: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  tags: string[];
  featured: boolean;
  relatedQuestions: string[];
}
