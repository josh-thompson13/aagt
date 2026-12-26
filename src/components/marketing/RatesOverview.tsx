import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { AppConfig, formatRate } from '@/utils/AppConfig';

export const rateCards = [
  {
    id: 'business-loans',
    title: 'Business Loans',
    rate: AppConfig.rates.business,
    lvr: `Up to ${AppConfig.lvr.firstMortgage}% LVR`,
    href: '/business-loans',
  },
  {
    id: 'investment-loans',
    title: 'Investment Loans',
    rate: AppConfig.rates.investment,
    lvr: `Up to ${AppConfig.lvr.firstMortgage}% LVR`,
    href: '/investment-loans',
  },
  {
    id: 'second-mortgages',
    title: 'Second Mortgages',
    rate: AppConfig.rates.secondMortgage,
    lvr: `Up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR`,
    href: '/second-mortgages',
  },
];

/** Compact rates strip for the homepage. */
export const RatesOverview = () => {
  return (
    <section className="py-24 bg-gray-50" aria-labelledby="rates-overview-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2
            id="rates-overview-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Private Loan Rates at a Glance
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Indicative starting rates for loans of {AppConfig.loanRange.label} with terms of{' '}
            {AppConfig.terms.label}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {rateCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="bg-white rounded-xl border border-gray-200 shadow-soft hover:shadow-medium hover:-translate-y-0.5 transition-all duration-200 p-8 text-center"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-4xl font-bold text-primary-700 mb-1">
                From {formatRate(card.rate)}%{' '}
                <span className="text-base font-medium text-gray-500">p.a.</span>
              </p>
              <p className="text-sm text-gray-600">{card.lvr}</p>
            </Link>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/rates"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-md transition-colors"
          >
            Full Rates and Fees
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/apply"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg transition-colors"
          >
            Apply Now
          </Link>
        </div>

        <p className="mt-10 text-xs text-gray-500 text-center max-w-3xl mx-auto">
          Rates are indicative starting rates and depend on the loan amount, term, security and
          borrower. All rates and fees are subject to change without notice.
        </p>
      </div>
    </section>
  );
};
