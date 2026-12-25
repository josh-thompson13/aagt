import { Building, Clock, Target, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import { ProductPage } from '@/components/marketing/ProductPage';
import { loanProducts } from '@/data/loanProducts';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: 'Business Loans | Fast Funding $150K to $10M',
  description: `Business loans from ${AppConfig.loanRange.label} with same day approval and 4-day settlement. Direct private lender with minimal documentation, rates from ${AppConfig.rates.business}% p.a.`,
  keywords:
    'business loans Australia, fast business funding, same day approval business loan, quick business finance, private business loan',
  alternates: { canonical: '/business-loans' },
};

const product = loanProducts.find((item) => item.id === 'business-expansion');

export default function BusinessLoansPage() {
  if (!product) return null;

  return (
    <ProductPage
      product={product}
      breadcrumbName="Business Loans"
      eyebrow="Business funding solutions"
      headline="Business Loans"
      subHeadline={AppConfig.loanRange.shortLabel}
      intro="No doc, private lending for established businesses. No committees, no delays, just fast decisions when you need capital most."
      heroImage={{
        src: '/images/sean-pollock-PhYq704ffdA.webp',
        alt: 'Glass office towers viewed from street level',
      }}
      heroStats={[
        { value: '$10M', label: 'Max Loan' },
        { value: 'Same Day', label: 'Approval' },
      ]}
      keyFeatures={[
        { icon: Clock, text: 'Same Day Approval', color: 'bg-blue-500' },
        { icon: Zap, text: '4-Day Settlement', color: 'bg-green-500' },
        { icon: Building, text: 'Direct Lender', color: 'bg-purple-500' },
        { icon: Target, text: 'Minimal Documentation', color: 'bg-orange-500' },
      ]}
      purposesHeading={['Fund Your', 'Business Growth']}
      purposesIntro="Our business loans are designed for established companies looking to expand, acquire assets or strengthen their operations. Direct funding decisions mean you get the capital you need, fast."
      purposes={[
        'Business expansion and growth initiatives',
        'Equipment and machinery purchases',
        'Business acquisitions and buyouts',
        'Commercial property purchases',
        'Working capital and tax debts',
      ]}
      purposesImage={{
        src: '/images/priscilla-du-preez-XkKCui44iM0.webp',
        alt: 'Two people working together at a table',
      }}
      purposesStat={{ value: '4 Days', label: 'Settlement' }}
      imageFirst
    />
  );
}
