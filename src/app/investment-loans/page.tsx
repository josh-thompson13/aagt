import { Building2, Clock, Target, Zap } from 'lucide-react';
import type { Metadata } from 'next';
import { ProductPage } from '@/components/marketing/ProductPage';
import { loanProducts } from '@/data/loanProducts';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = {
  title: 'Property Investment Loans Australia',
  description: `Property investment loans for companies and trustees. Up to ${AppConfig.lvr.firstMortgage}% LVR, rates from ${AppConfig.rates.investment}% p.a., same-day approval Australia-wide.`,
  keywords:
    'property investment loans Australia, investment loans, private investment lender, development finance, Gold Coast investment loans, Brisbane property funding',
  alternates: { canonical: '/investment-loans' },
};

const product = loanProducts.find((item) => item.id === 'investment-property');

export default function InvestmentLoansPage() {
  if (!product) return null;

  return (
    <ProductPage
      product={product}
      breadcrumbName="Investment Loans"
      eyebrow="Private investment lending"
      headline="Property Investment Loans"
      subHeadline="Same-Day Approval"
      intro="Flexible funding for property investments, developments and strategic opportunities, for companies and trustees that need to move quickly Australia-wide."
      heroImage={{
        src: '/images/ryoji-iwata-wUZjnOv7t0g.webp',
        alt: 'Business person walking across a pedestrian crossing',
      }}
      heroStats={[
        { value: `${AppConfig.lvr.firstMortgage}%`, label: 'Max LVR' },
        { value: 'Same Day', label: 'Approval' },
      ]}
      keyFeatures={[
        { icon: Clock, text: 'Same Day Approval', color: 'bg-emerald-500' },
        { icon: Zap, text: '4-Day Settlement', color: 'bg-blue-500' },
        { icon: Building2, text: 'Portfolio Lending', color: 'bg-purple-500' },
        { icon: Target, text: 'Capitalised Interest', color: 'bg-orange-500' },
      ]}
      purposesHeading={['Build Your', 'Investment Portfolio']}
      purposesIntro="From property development to strategic acquisitions, our property investment loans give companies and trustees the speed and flexibility to act on opportunities as they arise."
      purposes={[
        'Property development and construction stages',
        'Commercial and residential investment properties held by a company or trust',
        'Investment portfolio expansion',
        'Strategic business investments',
        'Bridging between purchase and sale',
      ]}
      purposesImage={{
        src: '/images/amina-atar-tAPxuPCThxY.webp',
        alt: 'Person reviewing plans at a desk',
      }}
      purposesStat={{ value: '4 Days', label: 'Settlement' }}
      imageFirst
    />
  );
}
