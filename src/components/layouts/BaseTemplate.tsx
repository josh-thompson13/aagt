'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, useEffect, useState } from 'react';
import { PageTransition } from '@/components/ui/PageTransition';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';

const MobileMenuContext = createContext<{ closeMobileMenu: () => void } | null>(null);

export const useMobileMenu = () => {
  const context = useContext(MobileMenuContext);
  if (!context) {
    throw new Error('useMobileMenu must be used within MobileMenuProvider');
  }
  return context;
};

const productLinks = [
  { href: '/business-loans', label: 'Business Loans' },
  { href: '/investment-loans', label: 'Investment Loans' },
  { href: '/second-mortgages', label: 'Second Mortgages' },
];

const companyLinks = [
  { href: '/rates', label: 'Rates & Fees' },
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact Us' },
];

const footerLinkClass = 'text-gray-300 hover:text-white transition-colors';

export const BaseTemplate = (props: {
  navItems?: React.ReactNode;
  mobileNavItems?: React.ReactNode;
  children: React.ReactNode;
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isApplyPage = pathname === '/apply' || pathname === '/apply/';

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the mobile menu and reset scroll on navigation.
  // biome-ignore lint/correctness/useExhaustiveDependencies: must re-run on every route change
  useEffect(() => {
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <MobileMenuContext.Provider value={{ closeMobileMenu }}>
      <div className="w-full min-h-screen text-gray-800 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-primary-900 focus:rounded-md focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-teal-700"
        >
          Skip to main content
        </a>

        <header
          className={`sticky top-0 z-30 shadow-md ${
            isScrolled ? 'bg-white/95 backdrop-blur-xl' : 'bg-white'
          }`}
        >
          <div className="w-full px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16 sm:h-20">
              <div className="flex-shrink-0 flex items-center">
                <Link href="/" className="flex items-center" aria-label={`${AppConfig.name} home`}>
                  <Image
                    src={getAssetPath('/images/aagt-logo.png')}
                    alt={`${AppConfig.name} logo`}
                    width={480}
                    height={234}
                    className="w-auto h-12 sm:h-16"
                    priority
                  />
                </Link>
              </div>

              <nav className="hidden lg:flex items-center space-x-1 lg:space-x-4" aria-label="Main">
                {props.navItems}
              </nav>

              <div className="hidden lg:flex items-center gap-4">
                <a
                  href={AppConfig.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-teal-700 whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  {AppConfig.phone}
                </a>
                {!isApplyPage && (
                  <Link
                    href="/apply"
                    className="bg-primary-900 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-800 shadow-lg hover:shadow-xl transition-colors"
                  >
                    Apply Now
                  </Link>
                )}
              </div>

              <div className="lg:hidden flex items-center gap-2">
                <a
                  href={AppConfig.phoneHref}
                  className="inline-flex items-center justify-center p-2 rounded-md text-teal-700 hover:bg-teal-50"
                  aria-label={`Call ${AppConfig.phone}`}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-teal-700 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-700"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-menu"
                >
                  <span className="sr-only">
                    {mobileMenuOpen ? 'Close main menu' : 'Open main menu'}
                  </span>
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                    />
                  </svg>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  id="mobile-menu"
                  className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <nav className="px-4 pt-4 pb-6" aria-label="Mobile">
                    <div className="space-y-2 mb-6">{props.mobileNavItems || props.navItems}</div>
                    <div className="space-y-3">
                      <Link
                        href="/apply"
                        className="block w-full bg-primary-900 text-white text-center py-4 px-6 rounded-xl text-lg font-bold hover:bg-primary-800 transition-colors duration-200 shadow-lg"
                        onClick={closeMobileMenu}
                      >
                        Apply for a Loan
                      </Link>
                      <a
                        href={AppConfig.phoneHref}
                        className="flex w-full items-center justify-center gap-2 bg-gray-100 text-gray-800 text-center py-4 px-6 rounded-xl text-lg font-semibold hover:bg-gray-200 transition-colors duration-200"
                      >
                        <Phone className="h-5 w-5 text-teal-700" aria-hidden="true" />
                        Call {AppConfig.phone}
                      </a>
                    </div>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main id="main-content">
          <PageTransition>{props.children}</PageTransition>
        </main>

        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

          <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
              <div className="lg:col-span-2">
                <h2 className="text-xl font-bold mb-4 text-white">{AppConfig.name}</h2>
                <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
                  {AppConfig.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg">
                    Direct Lender
                  </span>
                  <span className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg">
                    {AppConfig.location.region} Based, Lending Australia-wide
                  </span>
                </div>
              </div>

              <nav aria-label="Loan products">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                  Loan Products
                </h3>
                <ul className="space-y-3">
                  {productLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Company">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                  Company
                </h3>
                <ul className="space-y-3">
                  {companyLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={footerLinkClass}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                  Get in Touch
                </h3>
                <ul className="space-y-3 mb-6 text-gray-300">
                  <li>
                    <a
                      href={AppConfig.phoneHref}
                      className="inline-flex items-center gap-2 hover:text-white"
                    >
                      <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                      {AppConfig.phone}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${AppConfig.email}`}
                      className="inline-flex items-center gap-2 hover:text-white break-all"
                    >
                      <Mail className="h-4 w-4 text-teal-400" aria-hidden="true" />
                      {AppConfig.email}
                    </a>
                  </li>
                  <li className="text-sm">{AppConfig.hoursShort}</li>
                  <li className="text-sm">We respond {AppConfig.responseTime}.</li>
                </ul>
                <Link
                  href="/apply"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-xl hover:from-teal-700 hover:to-teal-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Apply Now
                </Link>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-700">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-gray-400 text-sm">
                  © {new Date().getFullYear()} {AppConfig.name}. All rights reserved.
                </p>
                <nav aria-label="Legal" className="flex gap-6 text-sm">
                  <Link href="/privacy-policy" className="text-gray-400 hover:text-white">
                    Privacy Policy
                  </Link>
                  <Link href="/terms-and-conditions" className="text-gray-400 hover:text-white">
                    Terms and Conditions
                  </Link>
                </nav>
              </div>

              <div className="mt-8 p-6 bg-gray-800 rounded-lg border border-gray-600">
                <h3 className="text-sm font-semibold text-gray-200 mb-4">
                  Legal Disclaimer and Important Information
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  <strong className="text-gray-200">Important Information:</strong> {AppConfig.name}{' '}
                  is a commercial lender that is not licensed by ASIC and does not hold an
                  Australian Credit Licence. We lend only for business and investment purposes. All
                  loan applications are subject to credit approval and our lending criteria.
                  Interest rates and fees are subject to change without notice. This website does
                  not constitute financial advice. Consider seeking independent financial and legal
                  advice before applying for any loan product. Warning: borrowing money costs money.
                  Before entering into any credit contract, consider your financial situation
                  carefully. Late repayments can incur additional fees and charges. If you are
                  experiencing financial difficulty, please contact us immediately.
                </p>
                <p className="text-xs text-gray-300 mt-4">
                  <strong className="text-gray-200">Privacy and Security:</strong> Information you
                  submit through this website is sent over HTTPS and delivered to us by email via a
                  third-party form service. See our Privacy Policy for details on how we handle your
                  information.
                </p>
                <p className="text-xs text-gray-300 mt-4">
                  <strong className="text-gray-200">Lending Criteria:</strong> {AppConfig.name} only
                  lends to corporate, incorporated or trustee entities. No personal loans. All loans
                  are secured by a first or second mortgage over Australian real estate;
                  consequently you must engage your own solicitor to witness our documents and
                  provide you with independent legal advice.
                </p>
                <p className="text-xs text-gray-300 mt-4">
                  <strong className="text-gray-200">Company Details:</strong> {AppConfig.legalName}{' '}
                  (ABN {AppConfig.abn}). Based in {AppConfig.location.region},{' '}
                  {AppConfig.location.country}.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MobileMenuContext.Provider>
  );
};
