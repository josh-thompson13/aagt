import type { LucideIcon } from 'lucide-react';
import { ArrowRight, Briefcase, CheckCircle, Clock, DollarSign, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { LazyImage } from '@/components/common/LazyImage';
import { StructuredData } from '@/components/common/StructuredData';
import type { LoanProduct } from '@/types/content';
import { AppConfig, formatAud } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';
import { breadcrumbSchema, loanProductSchema } from '@/utils/structuredData';

export interface ProductPageProps {
  product: LoanProduct;
  breadcrumbName: string;
  eyebrow: string;
  headline: string;
  subHeadline: string;
  intro: string;
  heroImage: { src: string; alt: string };
  heroStats: [{ value: string; label: string }, { value: string; label: string }];
  keyFeatures: Array<{ icon: LucideIcon; text: string; color: string }>;
  purposesHeading: [string, string];
  purposesIntro: string;
  purposes: string[];
  purposesImage: { src: string; alt: string };
  purposesStat: { value: string; label: string };
  imageFirst?: boolean;
}

const borrowerNotice = {
  heading: 'Business and Corporate Borrowers Only',
  body: 'We lend to companies, incorporated bodies and trustees for business or investment purposes. We do not provide personal or consumer loans.',
  short:
    'Available to corporate, incorporated and trustee borrowers only, for business or investment purposes.',
};

/** Shared layout for the individual loan product pages. */
export const ProductPage = ({
  product,
  breadcrumbName,
  eyebrow,
  headline,
  subHeadline,
  intro,
  heroImage,
  heroStats,
  keyFeatures,
  purposesHeading,
  purposesIntro,
  purposes,
  purposesImage,
  purposesStat,
  imageFirst = false,
}: ProductPageProps) => {
  const href = `/${product.slug}`;
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: breadcrumbName, url: href },
  ];

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <StructuredData
        data={loanProductSchema({
          name: product.title,
          description: product.description,
          url: href,
          minRate: product.minRate,
        })}
      />

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className={`relative ${imageFirst ? 'order-2 lg:order-1' : 'order-2'}`}>
              <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={getAssetPath(heroImage.src)}
                  alt={heroImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 left-2 sm:-left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{heroStats[0].value}</div>
                  <div className="text-sm text-gray-600">{heroStats[0].label}</div>
                </div>
              </div>

              <div className="absolute -top-6 right-2 sm:-right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600">{heroStats[1].value}</div>
                  <div className="text-xs text-gray-600">{heroStats[1].label}</div>
                </div>
              </div>
            </div>

            <div
              className={`text-center lg:text-left ${imageFirst ? 'order-1 lg:order-2' : 'order-1'}`}
            >
              <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
                {eyebrow}
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {headline}
                <span className="block text-primary-700">{subHeadline}</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8">{intro}</p>

              <aside
                aria-label="Eligibility notice"
                className="flex items-start gap-3 text-left bg-amber-50 border border-amber-300 rounded-lg p-4 mb-8"
              >
                <Briefcase
                  className="h-5 w-5 text-amber-700 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-gray-800">
                  <strong className="block text-gray-900">{borrowerNotice.heading}</strong>
                  {borrowerNotice.body}
                </p>
              </aside>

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
                  View Rates and Fees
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
          </div>
        </div>
      </section>

      {/* Product summary */}
      <section className="py-24 bg-primary-900 relative overflow-hidden">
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
            <h2 className="text-4xl md:text-5xl font-light mb-4 text-center text-white">
              {product.title} at a Glance
            </h2>
            <div className="flex justify-center">
              <p className="text-primary-100 font-light max-w-2xl text-center">
                {product.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <article className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border border-slate-200 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Terms</h3>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-blue-500 rounded-full mx-auto mb-2">
                    <DollarSign className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="text-xs text-gray-600">Amount</div>
                  <div className="font-bold text-gray-900 text-sm">
                    {formatAud(product.minAmount)} to {formatAud(product.maxAmount)}
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-green-500 rounded-full mx-auto mb-2">
                    <TrendingUp className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="text-xs text-gray-600">Rate from</div>
                  <div className="font-bold text-gray-900 text-sm">
                    {product.minRate.toFixed(2)}% p.a.
                  </div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-10 h-10 bg-purple-500 rounded-full mx-auto mb-2">
                    <Clock className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="text-xs text-gray-600">Approval</div>
                  <div className="font-bold text-gray-900 text-sm">
                    {product.turnaroundTime.approval}
                  </div>
                </div>
              </div>
              <dl className="space-y-2 mb-6">
                <div className="flex justify-between p-3 bg-white/70 rounded-lg">
                  <dt className="text-sm font-medium text-gray-600">Term</dt>
                  <dd className="font-semibold text-gray-900">
                    {product.minTermMonths} to {product.maxTermMonths} months
                  </dd>
                </div>
                <div className="flex justify-between p-3 bg-white/70 rounded-lg">
                  <dt className="text-sm font-medium text-gray-600">Maximum LVR</dt>
                  <dd className="font-semibold text-gray-900">{product.maxLvr}%</dd>
                </div>
                <div className="flex justify-between p-3 bg-white/70 rounded-lg">
                  <dt className="text-sm font-medium text-gray-600">Settlement</dt>
                  <dd className="font-semibold text-gray-900">
                    {product.turnaroundTime.settlement}
                  </dd>
                </div>
                <div className="flex justify-between p-3 bg-white/70 rounded-lg">
                  <dt className="text-sm font-medium text-gray-600">Establishment fee</dt>
                  <dd className="font-semibold text-gray-900 text-right">
                    {product.fees.establishment}
                  </dd>
                </div>
              </dl>
              <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
              <ul className="grid grid-cols-1 gap-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <CheckCircle
                      className="w-4 h-4 text-green-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-slate-200 rounded-xl shadow-lg flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Eligibility and Security</h3>
              <h4 className="font-semibold text-gray-900 mb-3">Who can apply</h4>
              <ul className="space-y-2 mb-6">
                {product.eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <h4 className="font-semibold text-gray-900 mb-3">Security accepted</h4>
              <ul className="space-y-2 mb-4">
                {product.security.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle
                      className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-medium text-gray-800 bg-white/70 rounded-lg p-3 mb-8">
                {borrowerNotice.short}
              </p>
              <div className="mt-auto flex gap-3">
                <Link
                  href="/apply"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
                >
                  Apply
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white text-slate-700 font-medium rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  Ask a Question
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Purposes */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {purposesHeading[0]}
                <span className="block text-primary-700">{purposesHeading[1]}</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">{purposesIntro}</p>

              <ul className="space-y-4 mb-6">
                {purposes.map((purpose) => (
                  <li key={purpose} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-600 rounded-full" />
                    <span className="text-gray-700">{purpose}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-medium text-gray-800 mb-8">{borrowerNotice.short}</p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Start Application
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <LazyImage
                  src={getAssetPath(purposesImage.src)}
                  alt={purposesImage.alt}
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
                    {purposesStat.value}
                  </div>
                  <div className="text-sm text-gray-600">{purposesStat.label}</div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-12 text-xs text-gray-500 max-w-3xl">
            Rates are indicative starting rates and depend on the loan amount, term, security and
            borrower. All loans are subject to approval and {AppConfig.name}&apos;s lending
            criteria.
          </p>
        </div>
      </section>
    </>
  );
};
