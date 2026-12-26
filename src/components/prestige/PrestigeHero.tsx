import { ArrowRight, Banknote, Clock, FileCheck, Phone, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';

const keyFeatures = [
  { icon: Clock, text: 'Same Day Approval' },
  { icon: FileCheck, text: 'Minimal Documentation' },
  { icon: Banknote, text: 'Direct Lender – Deal Direct or via Your Broker' },
  { icon: TrendingUp, text: '4-Day Settlement' },
];

export const PrestigeHero = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
              Gold Coast private lender, Australia-wide
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Private Business Lender
              <span className="block text-primary-700">Same-Day Business Loans</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-8">
              Non-bank private lending from {AppConfig.loanRange.label} for companies and trustees.
              Same-day approval, no committees, funding Australia-wide from the Gold Coast.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                href="/apply"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Apply Now
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Link>
              <Link
                href="/rates"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                View Current Rates
              </Link>
            </div>

            <ul className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
              {keyFeatures.map((feature) => (
                <li key={feature.text} className="flex items-center gap-2 text-gray-700">
                  <feature.icon
                    className="h-5 w-5 text-primary-600 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium">{feature.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={getAssetPath('/images/zane-lee-9cnzCy4YsNE.webp')}
                alt="Construction of a high-rise building under a clear sky"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 left-2 sm:-left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">4 Days</div>
                <div className="text-sm text-gray-600">Settlement</div>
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

        <div className="mt-16 text-center">
          <p className="text-gray-600 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6">
            <span>
              {AppConfig.location.area} and Brisbane private lender, funding businesses
              Australia-wide
            </span>
            <a
              href={AppConfig.phoneHref}
              className="inline-flex items-center gap-2 font-semibold text-primary-700 hover:text-primary-800"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {AppConfig.phone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};
