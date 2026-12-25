import { Clock, Landmark, Target, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import { ProductPage } from '@/components/marketing/ProductPage';
import { loanProducts } from '@/data/loanProducts';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: 'Second Mortgages | Equity Release Without Refinancing',
  description: `Second mortgage loans from ${AppConfig.loanRange.label} at up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR. Keep your existing first mortgage. Rates from ${AppConfig.rates.secondMortgage}% p.a., same day approval.`,
  keywords:
    'second mortgage lender Australia, second mortgage business loan, equity release private lender, caveat loan, second mortgage Queensland',
  alternates: { canonical: '/second-mortgages' },
};

const product = loanProducts.find((item) => item.id === 'second-mortgage');

export default function SecondMortgagesPage() {
  if (!product) return null;

  return (
    <ProductPage
      product={product}
      breadcrumbName="Second Mortgages"
      eyebrow="Equity release"
      headline="Second Mortgages"
      subHeadline="Keep Your First Mortgage"
      intro="Release the equity locked in property you already own without disturbing your existing bank loan. Fast, secured funding for business and investment needs."
      heroImage={{
        src: '/images/ryoji-iwata-wUZjnOv7t0g.webp',
        alt: 'Business person walking across a pedestrian crossing',
      }}
      heroStats={[
        { value: `${AppConfig.lvr.secondMortgageCombined}%`, label: 'Combined LVR' },
        { value: 'Same Day', label: 'Approval' },
      ]}
      keyFeatures={[
        { icon: Landmark, text: 'Behind Your Existing Lender', color: 'bg-amber-500' },
        { icon: Clock, text: 'Same Day Approval', color: 'bg-blue-500' },
        { icon: Zap, text: '4-Day Settlement', color: 'bg-green-500' },
        { icon: Target, text: 'No Refinance Required', color: 'bg-purple-500' },
      ]}
      purposesHeading={['Unlock Equity', 'Without Refinancing']}
      purposesIntro="Refinancing a good first mortgage to release equity can be slow and expensive. A second mortgage sits behind your existing lender so you can access capital quickly and repay when your exit is complete."
      purposes={[
        'Working capital and cash flow shortfalls',
        'ATO and other tax debts',
        'Deposits for property or business acquisitions',
        'Bridging to a sale or refinance',
        'Completion of renovations or developments',
      ]}
      purposesImage={{
        src: '/images/k8-NPaCLnEZVnk.webp',
        alt: 'Person on a rooftop overlooking a city skyline',
      }}
      purposesStat={{ value: `${AppConfig.rates.secondMortgage}%`, label: 'Rates from, p.a.' }}
      imageFirst
    />
  );
}
