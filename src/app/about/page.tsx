import { ArrowRight, Award, Clock, DollarSign, Heart, Shield, Target } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LazyImage } from '@/components/common/LazyImage';
import { StructuredData } from '@/components/common/StructuredData';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';
import { breadcrumbSchema, faqSchema, organizationSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'About AAGT Private Loans | Direct Private Lender',
  description: `AAGT Private Loans is a ${AppConfig.location.region}-based direct private lender funding Australian businesses and investors from ${AppConfig.loanRange.label}. Learn how we lend and why borrowers choose us.`,
  keywords:
    'AAGT private loans about, direct business lender, private lending specialists, alternative business funding, Queensland private lender',
  alternates: { canonical: '/about' },
};

const keyFeatures = [
  { icon: Clock, text: 'Same Day Decisions', color: 'bg-blue-500' },
  { icon: DollarSign, text: 'Our Own Funds', color: 'bg-green-500' },
  { icon: Shield, text: 'Secured Lending Only', color: 'bg-purple-500' },
  { icon: Target, text: 'Personal Service', color: 'bg-orange-500' },
];

const faqs = [
  {
    question: 'What makes AAGT different from banks and other lenders?',
    answer:
      'We are a direct lender using our own funds, which means no committee delays, faster approvals and more flexible terms. We assess the security and the purpose of the loan rather than relying on credit scores alone.',
  },
  {
    question: 'What loan amounts do you offer?',
    answer: `We provide business and investment funding from ${AppConfig.loanRange.label} for any worthwhile business purpose, including expansion, equipment, working capital, property settlement and investment opportunities.`,
  },
  {
    question: 'How quickly can I get approved and receive funds?',
    answer:
      'We offer same day approval for qualified applicants, with settlement typically within 4 business days of approval once legal documents are signed.',
  },
  {
    question: 'Who can borrow from AAGT?',
    answer:
      'We lend to companies, incorporated bodies and trustees for business and investment purposes. We do not provide personal or consumer loans. Every loan is secured by a first or second mortgage over Australian real estate.',
  },
];

export default function About() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about' },
  ];

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <StructuredData data={organizationSchema} />
      <StructuredData data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
                About {AppConfig.name}
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Direct Private Lending
                <span className="block text-primary-700">For Australian Business</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                A {AppConfig.location.region}-based private lender funding businesses and investors
                Australia-wide with same day decisions, published rates and a straightforward
                process.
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
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Contact Our Team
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
                  src={getAssetPath('/images/brooke-cagle-JBwcenOuRCg.webp')}
                  alt="Smiling professional in conversation at a desk"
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
                  <div className="text-xl font-bold text-green-600">
                    {AppConfig.loanRange.shortLabel}
                  </div>
                  <div className="text-xs text-gray-600">Loan Range</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and approach */}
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
              Our Purpose and Approach
            </h2>
            <div className="flex justify-center">
              <p className="text-primary-100 font-light max-w-2xl text-center">
                The values that guide every lending decision we make
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border border-slate-200 rounded-xl shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-blue-500 rounded-full shadow-md mb-4">
                  <Heart className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {AppConfig.mission}. We believe business funding should be accessible, transparent
                and focused on helping business owners and investors act on opportunities without
                unnecessary complexity.
              </p>
            </div>

            <div className="p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-slate-200 rounded-xl shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-emerald-500 rounded-full shadow-md mb-4">
                  <Award className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">How We Lend</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We lend our own money, secured by Australian real estate, to corporate and trustee
                borrowers. Because the people assessing your application are the people funding it,
                decisions are made in hours rather than weeks and the terms we quote are the terms
                you get.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4 text-center text-gray-900">
              Frequently Asked Questions
            </h2>
            <div className="flex justify-center">
              <p className="text-gray-600 font-light max-w-2xl text-center">
                Common questions about {AppConfig.name} and how we fund businesses
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {faqs.map((faq) => (
              <article
                key={faq.question}
                className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border border-slate-200 rounded-xl shadow-lg"
              >
                <h3 className="font-semibold text-gray-900 mb-4 text-lg">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/faq"
              className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-800"
            >
              See all frequently asked questions
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
