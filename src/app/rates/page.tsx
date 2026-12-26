import { ArrowRight, Calculator, CheckCircle, Clock, Shield, TrendingDown } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LazyImage } from '@/components/common/LazyImage';
import { StructuredData } from '@/components/common/StructuredData';
import { AppConfig, formatRate } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';
import { breadcrumbSchema, loanProductSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'Private Loan Rates Australia',
  description: `Private loan rates from ${AppConfig.rates.business}% p.a., terms of ${AppConfig.terms.label}, and a full fee schedule from a Gold Coast non-bank lender.`,
  keywords:
    'private loan rates Australia, business loan interest rates, private lending fees, second mortgage rates, non-bank lender rates Gold Coast',
  alternates: { canonical: '/rates' },
};

const comparisonRows = [
  { metric: 'Approval decision', aagt: 'Same day', banks: '2 to 8 weeks' },
  { metric: 'Settlement', aagt: '4 business days', banks: '4 to 12 weeks' },
  { metric: 'Documentation', aagt: 'Minimal', banks: 'Full financials' },
  { metric: 'Decision maker', aagt: 'Direct, in-house', banks: 'Credit committees' },
  { metric: 'Loan term', aagt: AppConfig.terms.label, banks: 'Typically 1 to 30 years' },
];

const keyFeatures = [
  {
    icon: TrendingDown,
    text: `Rates from ${AppConfig.rates.business}% p.a.`,
    color: 'bg-green-500',
  },
  { icon: Calculator, text: 'Fees published below', color: 'bg-blue-500' },
  { icon: Clock, text: `Terms of ${AppConfig.terms.label}`, color: 'bg-purple-500' },
  { icon: Shield, text: 'No ongoing or exit fees', color: 'bg-orange-500' },
];

const loanTypes = [
  {
    id: 'business-loans',
    type: 'Business Loans',
    purpose: 'Business expansion and working capital',
    rate: AppConfig.rates.business,
    lvrMax: `Up to ${AppConfig.lvr.firstMortgage}% LVR`,
    href: '/business-loans',
    features: [
      'Same day approval available',
      'Settlement within 4 business days',
      'Interest-only repayment options',
      'Direct lender, our own funds',
    ],
    gradient: 'from-blue-50 to-blue-100',
  },
  {
    id: 'investment-loans',
    type: 'Investment Loans',
    purpose: 'Property investment and development',
    rate: AppConfig.rates.investment,
    lvrMax: `Up to ${AppConfig.lvr.firstMortgage}% LVR`,
    href: '/investment-loans',
    features: [
      'Portfolio lending available',
      'Capitalised interest option',
      'Fast property settlements',
      'Cross-collateralisation considered',
    ],
    gradient: 'from-emerald-50 to-emerald-100',
  },
  {
    id: 'second-mortgages',
    type: 'Second Mortgages',
    purpose: 'Additional capital without refinancing',
    rate: AppConfig.rates.secondMortgage,
    lvrMax: `Up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR`,
    href: '/second-mortgages',
    features: [
      'Keep your existing first mortgage',
      'Access equity locked in your property',
      'No refinancing required',
      'Quick equity release',
    ],
    gradient: 'from-amber-50 to-amber-100',
  },
];

const feeRows = [
  { label: 'Application fee', value: AppConfig.fees.application },
  { label: 'Establishment fee', value: AppConfig.fees.establishment },
  { label: 'Ongoing or monthly fees', value: AppConfig.fees.ongoing },
  { label: 'Early exit fee', value: AppConfig.fees.earlyExit },
  { label: 'Third-party costs', value: AppConfig.fees.thirdParty },
];

export default function RatesTermsPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Rates & Fees', url: '/rates' },
  ];

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      {loanTypes.map((loan) => (
        <StructuredData
          key={loan.id}
          data={loanProductSchema({
            name: loan.type,
            description: loan.purpose,
            url: loan.href,
            minRate: loan.rate,
          })}
        />
      ))}

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
                Rates and fees
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Private Loan Rates
                <span className="block text-primary-700">and Published Fees</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                Non-bank private lending with rates from {AppConfig.rates.business}% p.a., terms of{' '}
                {AppConfig.terms.label}, and every fee listed on this page. Same-day approval for
                companies and trustees Australia-wide.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Get Your Rate Quote
                  <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Contact Us
                </Link>
              </div>

              <ul className="grid grid-cols-2 gap-4 max-w-lg mx-auto lg:mx-0">
                {keyFeatures.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    <div className={`p-2 ${feature.color} rounded-lg`}>
                      <feature.icon className="h-4 w-4 text-white" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{feature.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={getAssetPath('/images/redd-francisco-5U_28ojjgms.webp')}
                  alt="Colleagues discussing figures around a meeting table"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 left-2 sm:-left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {AppConfig.rates.business}%
                  </div>
                  <div className="text-sm text-gray-600">Starting Rate</div>
                </div>
              </div>

              <div className="absolute -top-6 right-2 sm:-right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600">Same Day</div>
                  <div className="text-xs text-gray-600">Approval</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rate cards */}
      <section
        className="py-24 bg-primary-900 relative overflow-hidden"
        aria-labelledby="current-rates"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-primary-900/90" />
          <LazyImage
            src={getAssetPath('/images/kevin-matos-Nl_FMFpXo2g.webp')}
            alt=""
            fill
            className="object-cover opacity-20"
            sizes="100vw"
            rootMargin="100px"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2
              id="current-rates"
              className="text-4xl md:text-5xl font-light mb-4 text-center text-white"
            >
              Current Private Loan Rates
            </h2>
            <div className="flex justify-center">
              <p className="text-primary-100 font-light max-w-2xl text-center">
                Indicative starting rates across our lending products. Loans of{' '}
                {AppConfig.loanRange.label} with terms of {AppConfig.terms.label}.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {loanTypes.map((loan) => (
              <article
                key={loan.id}
                id={loan.id}
                className={`p-8 bg-gradient-to-br ${loan.gradient} border border-slate-200 transition-all duration-300 rounded-xl shadow-lg hover:shadow-xl scroll-mt-24`}
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{loan.type}</h3>
                  <p className="text-gray-600 mb-4">{loan.purpose}</p>
                  <div className="text-3xl font-bold text-primary-700 mb-2">
                    From {formatRate(loan.rate)}% p.a.
                  </div>
                  <div className="text-lg text-gray-700 font-medium">
                    {AppConfig.loanRange.label}
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-3 mb-6">
                  <div className="flex justify-between items-center p-3 bg-white/70 rounded-lg">
                    <dt className="text-sm font-medium text-gray-600">LVR</dt>
                    <dd className="font-semibold text-gray-900">{loan.lvrMax}</dd>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-white/70 rounded-lg">
                    <dt className="text-sm font-medium text-gray-600">Term</dt>
                    <dd className="font-semibold text-gray-900">{AppConfig.terms.label}</dd>
                  </div>
                </dl>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {loan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <CheckCircle
                          className="w-4 h-4 text-green-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Link
                    href="/apply"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
                  >
                    Apply Now
                  </Link>
                  <Link
                    href={loan.href}
                    className="flex items-center justify-center gap-2 px-4 py-2 bg-white text-slate-700 font-medium rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
                  >
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-24 bg-white" aria-labelledby="fees-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="fees-heading" className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Fees and Charges
            </h2>
            <p className="text-xl text-gray-600">
              Everything you pay is listed here and confirmed in writing before you commit.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl border border-gray-200 shadow-soft text-left">
              <caption className="sr-only">Fee schedule for AAGT Private Loans</caption>
              <tbody>
                {feeRows.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100 last:border-0">
                    <th scope="row" className="px-6 py-4 text-sm font-semibold text-gray-800 w-1/3">
                      {row.label}
                    </th>
                    <td className="px-6 py-4 text-sm text-gray-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm text-gray-600">
            Exceptional complex circumstances may result in additional fees. Every loan is secured
            by a first or second mortgage, consequently you must engage your own solicitor to
            witness our documents and provide independent legal advice. Their fees are payable by
            you.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-24 bg-gray-50" aria-labelledby="comparison-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2
                id="comparison-heading"
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              >
                Why Choose
                <span className="block text-primary-700">AAGT Private Loans?</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Compare our streamlined approach with traditional bank lending. We focus on speed,
                flexibility and terms that are agreed up front.
              </p>

              <dl className="space-y-4 mb-8">
                {comparisonRows.map((item) => (
                  <div
                    key={item.metric}
                    className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200"
                  >
                    <dt className="font-medium text-gray-700">{item.metric}</dt>
                    <dd className="flex items-center gap-6 text-right">
                      <div>
                        <div className="text-xs text-gray-500">AAGT</div>
                        <div className="font-bold text-primary-700">{item.aagt}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Banks</div>
                        <div className="font-medium text-gray-600">{item.banks}</div>
                      </div>
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Get Your Rate Quote
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Speak to a Specialist
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <LazyImage
                  src={getAssetPath('/images/k8-NPaCLnEZVnk.webp')}
                  alt="Person on a rooftop overlooking a city skyline"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  rootMargin="100px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-8 left-2 sm:-left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-700 mb-1">
                    {AppConfig.terms.label}
                  </div>
                  <div className="text-sm text-gray-600">Loan Terms</div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-12 text-xs text-gray-500 max-w-3xl">
            Rates are indicative starting rates and depend on the loan amount, term, security and
            borrower. Bank timeframes are typical industry ranges, not guarantees. All rates and
            fees are subject to change without notice.
          </p>
        </div>
      </section>
    </>
  );
}
