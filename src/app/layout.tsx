import { PostHogProvider } from '@/components/analytics/PostHogProvider';
import { LocaleLink } from '@/components/common/LocaleLink';
import { BaseTemplate } from '@/components/layouts/BaseTemplate';
import { MobileNavItems } from '@/components/navigation/MobileNavItems';
import { NavDropdown } from '@/components/navigation/NavDropdown';
import '@/styles/global.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath, getBaseUrl } from '@/utils/Helpers';

const inter = Inter({ subsets: ['latin'] });

const GTM_ID = 'GTM-WQS8MSDR';

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: 'AAGT Private Loans | Fast Business Funding Australia',
    template: '%s | AAGT Private Loans',
  },
  description: AppConfig.description,
  keywords:
    'private loans Australia, business loans fast approval, private lending Queensland, same day loan approval, bank rejected loan alternative, quick business funding, second mortgage lender, 4 day loan settlement, private funder direct',
  icons: {
    icon: [
      { url: getAssetPath('/favicon-16x16.png'), sizes: '16x16', type: 'image/png' },
      { url: getAssetPath('/favicon-32x32.png'), sizes: '32x32', type: 'image/png' },
      { url: getAssetPath('/favicon.ico'), sizes: 'any' },
    ],
    apple: getAssetPath('/apple-touch-icon.png'),
  },
  openGraph: {
    type: 'website',
    siteName: AppConfig.name,
    locale: 'en_AU',
    images: [
      {
        url: getAssetPath('/og-image.jpg'),
        width: 1200,
        height: 630,
        alt: 'AAGT Private Loans - Business and investment loans from $150,000 to $10,000,000',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [getAssetPath('/og-image.jpg')],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const navLinkClass =
  'block px-3 py-2 text-gray-600 hover:text-teal-700 hover:bg-teal-50 rounded-md text-sm md:text-base font-medium transition-colors whitespace-nowrap';

const desktopNavItems = (
  <>
    <NavDropdown />
    <LocaleLink href="/rates" className={navLinkClass}>
      Rates
    </LocaleLink>
    <LocaleLink href="/about" className={navLinkClass}>
      About Us
    </LocaleLink>
    <LocaleLink href="/faq" className={navLinkClass}>
      FAQ
    </LocaleLink>
    <LocaleLink href="/contact" className={navLinkClass}>
      Contact Us
    </LocaleLink>
  </>
);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={inter.className}>
      <head>
        <meta name="theme-color" content="#0891B2" />
      </head>
      <body>
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <PostHogProvider>
          <BaseTemplate navItems={desktopNavItems} mobileNavItems={<MobileNavItems />}>
            {children}
          </BaseTemplate>
        </PostHogProvider>
      </body>
    </html>
  );
}
