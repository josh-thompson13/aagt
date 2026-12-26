import { ArrowRight, DollarSign, Landmark, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';

const services = [
  {
    icon: DollarSign,
    title: 'Business Loans',
    description: `Funding from ${AppConfig.loanRange.label} for any worthwhile business purpose. Same day approval with minimal documentation.`,
    bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
    iconBg: 'bg-blue-500',
    hoverBg: 'hover:from-blue-100 hover:to-blue-200',
    link: '/business-loans',
  },
  {
    icon: TrendingUp,
    title: 'Investment Loans',
    description:
      'Flexible funding for property investments, business expansion, or any profitable venture. Settlement in as little as 4 business days.',
    bgColor: 'bg-gradient-to-br from-emerald-50 to-emerald-100',
    iconBg: 'bg-emerald-500',
    hoverBg: 'hover:from-emerald-100 hover:to-emerald-200',
    link: '/investment-loans',
  },
  {
    icon: Landmark,
    title: 'Second Mortgages',
    description: `Release equity behind your existing lender without refinancing. Up to ${AppConfig.lvr.secondMortgageCombined}% combined LVR.`,
    bgColor: 'bg-gradient-to-br from-amber-50 to-amber-100',
    iconBg: 'bg-amber-500',
    hoverBg: 'hover:from-amber-100 hover:to-amber-200',
    link: '/second-mortgages',
  },
];

export const LuxuryServices = () => {
  return (
    <section className="py-24 bg-primary-900 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-primary-900/90" />
        <Image
          src={getAssetPath('/images/kevin-matos-Nl_FMFpXo2g.webp')}
          alt=""
          fill
          className="object-cover opacity-20"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-4 text-center text-white">
            Business, Investment and Second Mortgage Loans
          </h2>
          <div className="flex justify-center">
            <p className="text-primary-100 font-light max-w-2xl text-center">
              Non-bank lending for companies and trustees who need same-day approval and flexible
              funding Australia-wide
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.link}
                className={`p-8 border border-slate-200 transition-all duration-300 group rounded-xl ${service.bgColor} ${service.hoverBg} shadow-lg hover:shadow-xl hover:-translate-y-1 flex flex-col`}
              >
                <div className="mb-6">
                  <div
                    className={`inline-flex p-4 ${service.iconBg} rounded-full shadow-md group-hover:shadow-lg transition-all duration-300`}
                  >
                    <Icon className="h-8 w-8 text-white" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="font-semibold mb-3 text-slate-900 text-xl">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6 flex-1">{service.description}</p>

                <Link
                  href={service.link}
                  className="inline-flex items-center gap-2 px-6 py-2 bg-white text-slate-700 font-medium rounded-lg border border-slate-300 hover:bg-slate-50 hover:border-slate-400 focus:ring-2 focus:ring-slate-200 transition-all duration-200 self-start"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-primary-100 mb-6">
            Need funding fast? Start your application now for a same day decision.
          </p>
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary-700 text-white font-semibold rounded-lg hover:bg-primary-800 focus:ring-4 focus:ring-primary-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Submit Application
          </Link>
        </div>
      </div>
    </section>
  );
};
