import type { Metadata } from 'next';
import { StructuredData } from '@/components/common/StructuredData';
import { RatesOverview } from '@/components/marketing/RatesOverview';
import { LuxuryServices } from '@/components/prestige/LuxuryServices';
import { PrestigeHero } from '@/components/prestige/PrestigeHero';
import { WhyAAGT } from '@/components/ui/WhyAAGT';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';
import { breadcrumbSchema, organizationSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'Private Business Lender Australia | AAGT Private Loans',
  description: AppConfig.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Private Business Lender Australia | AAGT Private Loans',
    description: `Gold Coast private lender funding companies and trustees from ${AppConfig.loanRange.label}. Same-day approval, 4-day settlement, Australia-wide.`,
    images: [
      {
        url: getAssetPath('/og-image.jpg'),
        width: 1200,
        height: 630,
        alt: 'AAGT Private Loans - Business and investment loans from $150,000 to $10,000,000',
      },
    ],
  },
};

export default function Index() {
  return (
    <>
      <StructuredData data={breadcrumbSchema([{ name: 'Home', url: '/' }])} />
      <StructuredData data={organizationSchema} />
      <PrestigeHero />
      <LuxuryServices />
      <RatesOverview />
      <WhyAAGT />
    </>
  );
}
