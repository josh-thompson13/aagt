export interface ResourceArticle {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  description: string;
  excerpt: string;
  keywords: string;
}

export const resourceArticleDate = '2026-12-26';

export const resourceArticles: ResourceArticle[] = [
  {
    slug: 'private-lender-vs-bank',
    path: '/resources/private-lender-vs-bank',
    title: 'Private Business Lender or Bank: How Approval and Settlement Differ',
    shortTitle: 'Private lender or bank',
    description:
      'How a private business lender in Australia differs from a bank on approval and settlement. Non-bank business loans for companies and trustees that need a faster decision.',
    excerpt:
      'A process comparison for directors and brokers: how approval and settlement work with a direct private lender versus a bank credit process.',
    keywords:
      'private business lender Australia, non-bank business loans, private lender vs bank, business loan approval time, private lending settlement',
  },
  {
    slug: 'same-day-approval-checklist',
    path: '/resources/same-day-approval-checklist',
    title: 'What Same-Day Approval Needs from a Corporate Borrower',
    shortTitle: 'Same-day approval checklist',
    description:
      'A plain checklist of the company, security and purpose details a direct lender needs for same day approval on a business loan from a private lender.',
    excerpt:
      'The company, security and purpose details that let a direct lender assess a complete application on the same business day.',
    keywords:
      'same day approval business loan, fast approval private lender, business loan approval time, corporate borrower checklist, private loan documents',
  },
  {
    slug: 'non-bank-commercial-loans',
    path: '/resources/non-bank-commercial-loans',
    title: 'Non-Bank Commercial Loans for Companies and Trustees',
    shortTitle: 'Non-bank commercial loans',
    description:
      'Who a non-bank commercial lender suits: established companies, incorporated bodies and trustees borrowing for business or investment in Australia.',
    excerpt:
      'A practical guide to private commercial lending for company and trustee borrowers, and the purposes a direct non-bank lender can fund.',
    keywords:
      'non-bank commercial loans, non-bank business lender, private commercial lending Australia, trustee business loans, company commercial finance',
  },
  {
    slug: 'second-mortgage-without-refinancing',
    path: '/resources/second-mortgage-without-refinancing',
    title: 'Second Mortgage Business Loans Without Refinancing the First Mortgage',
    shortTitle: 'Second mortgages without refinancing',
    description:
      'How a second mortgage business loan can release equity without refinancing the first mortgage. Working capital or a short bridge from a second mortgage lender in Australia.',
    excerpt:
      'For borrowers and brokers who want working capital or a short bridge while the existing first mortgage stays in place.',
    keywords:
      'second mortgage business loans, second mortgage lender Australia, release equity without refinancing, second mortgage working capital, keep first mortgage',
  },
  {
    slug: 'private-lender-gold-coast',
    path: '/resources/private-lender-gold-coast',
    title: 'Private Lending from the Gold Coast for Brisbane, Sydney and Australia-Wide Borrowers',
    shortTitle: 'Gold Coast private lender',
    description:
      'AAGT is a private lender on the Gold Coast, based in Broadbeach, funding companies and trustees in Brisbane, Sydney and across Australia, directly or through a broker.',
    excerpt:
      'Local presence in Broadbeach, with direct lending to company and trustee borrowers in Brisbane, Sydney and the rest of Australia.',
    keywords:
      'private lender Gold Coast, private lender Brisbane, private lender Sydney, Broadbeach private lending, Australia-wide private loans',
  },
];

export const getResourceArticle = (slug: string) =>
  resourceArticles.find((article) => article.slug === slug);
