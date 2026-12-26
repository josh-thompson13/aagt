import { AppConfig } from './AppConfig';
import { getAbsoluteUrl } from './Helpers';

/** Organisation record shared by every page's structured data. */
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  '@id': `${getAbsoluteUrl('/')}#organization`,
  name: AppConfig.name,
  legalName: AppConfig.legalName,
  url: getAbsoluteUrl('/'),
  logo: getAbsoluteUrl('/images/aagt-logo.png'),
  image: getAbsoluteUrl('/og-image.jpg'),
  description:
    'Gold Coast private lender offering business loans, investment loans and second mortgages from $150,000 to $10,000,000 with same-day approval and settlement in as little as 4 business days, Australia-wide.',
  telephone: AppConfig.phone,
  email: AppConfig.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: AppConfig.location.locality,
    addressRegion: AppConfig.location.regionCode,
    addressCountry: AppConfig.location.countryCode,
  },
  areaServed: { '@type': 'Country', name: AppConfig.location.country },
  openingHours: AppConfig.openingHours,
  priceRange: AppConfig.loanRange.label,
  slogan: AppConfig.slogan,
  knowsAbout: ['Business Loans', 'Investment Loans', 'Private Lending', 'Second Mortgages'],
};

export const breadcrumbSchema = (items: Array<{ name: string; url: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: getAbsoluteUrl(item.url),
  })),
});

export const loanProductSchema = (loan: {
  name: string;
  description: string;
  url: string;
  minRate?: number;
  minAmount?: number;
  maxAmount?: number;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'FinancialProduct',
  name: loan.name,
  description: loan.description,
  url: getAbsoluteUrl(loan.url),
  provider: { '@id': `${getAbsoluteUrl('/')}#organization` },
  ...(loan.minRate !== undefined && {
    interestRate: {
      '@type': 'QuantitativeValue',
      minValue: loan.minRate,
      maxValue: AppConfig.rates.ceiling,
      unitText: 'percent per annum',
    },
  }),
  feesAndCommissionsSpecification: `No application fee. Establishment fee ${AppConfig.fees.establishment}. No ongoing or early exit fees.`,
  amount: {
    '@type': 'MonetaryAmount',
    minValue: loan.minAmount ?? AppConfig.loanRange.min,
    maxValue: loan.maxAmount ?? AppConfig.loanRange.max,
    currency: AppConfig.loanRange.currency,
  },
});

export const articleSchema = (article: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.headline,
  description: article.description,
  url: getAbsoluteUrl(article.url),
  mainEntityOfPage: getAbsoluteUrl(article.url),
  datePublished: article.datePublished,
  dateModified: article.dateModified,
  inLanguage: 'en-AU',
  image: getAbsoluteUrl('/og-image.jpg'),
  author: {
    '@type': 'Organization',
    name: AppConfig.name,
    url: getAbsoluteUrl('/'),
  },
  publisher: {
    '@type': 'Organization',
    name: AppConfig.name,
    legalName: AppConfig.legalName,
    url: getAbsoluteUrl('/'),
    logo: {
      '@type': 'ImageObject',
      url: getAbsoluteUrl('/images/aagt-logo.png'),
    },
  },
});

export const faqSchema = (questions: Array<{ question: string; answer: string }>) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});
