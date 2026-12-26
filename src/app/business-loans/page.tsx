import { Building, Clock, Target, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import { ProductPage } from '@/components/marketing/ProductPage';
import { loanProducts } from '@/data/loanProducts';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: 'Same-Day Business Loans Australia',
  description: `Same-day business loans from ${AppConfig.loanRange.label}. Gold Coast private lender for companies and trustees, rates from ${AppConfig.rates.business}% p.a., 4-day settlement.`,
  keywords:
    'business loans Australia, same day approval business loan, private business lender, non-bank business loans, Gold Coast business funding, Brisbane business loans',
  alternates: { canonical: '/business-loans' },
};

const product = loanProducts.find((item) => item.id === 'business-expansion');

export default function BusinessLoansPage() {
  if (!product) return null;

  return (
    <ProductPage
      product={product}
      breadcrumbName="Business Loans"
      eyebrow="Private business lending"
      headline="Business Loans"
      subHeadline="Same-Day Approval"
      intro="Private business loans for established companies and trustees. No committees, no delays, just fast decisions when you need capital on the Gold Coast, in Brisbane or elsewhere in Australia."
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
      purposesIntro="Our business loans are designed for established companies looking to expand, acquire assets or strengthen their operations. Direct funding decisions from a non-bank lender mean you get the capital you need, fast."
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
