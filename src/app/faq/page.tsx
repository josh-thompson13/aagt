import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/common/StructuredData';
import { FAQSystem } from '@/components/content/FAQSystem';
import { faqs, featuredFAQs } from '@/data/faqs';
import { AppConfig } from '@/utils/AppConfig';
import { breadcrumbSchema, faqSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'Private Lending FAQ Australia',
  description:
    'Answers about private lending, same-day approval, rates, fees, security and eligibility for company and trustee borrowers at AAGT Private Loans.',
  keywords:
    'private lending FAQ, private lender questions, business loan FAQ Australia, second mortgage FAQ, non-bank lender questions',
  alternates: { canonical: '/faq' },
};

const stats = [
  { value: AppConfig.loanRange.shortLabel, label: 'Loan Range' },
  { value: 'Same Day', label: 'Approval' },
  { value: '4 Days', label: 'Settlement' },
];

export default function FAQPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'FAQ', url: '/faq' },
  ];

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <StructuredData data={faqSchema(faqs)} />

      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="bg-gradient-to-r from-primary-900 to-primary-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Private Lending FAQ</h1>
              <p className="text-xl md:text-2xl text-primary-100 mb-8">
                Straight answers about business loans, investment loans and second mortgages with{' '}
                {AppConfig.name}
              </p>

              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <dd className="text-3xl font-bold text-white">{stat.value}</dd>
                    <dt className="text-primary-100">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Featured */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Common Private Lender Questions
              </h2>
              <p className="text-gray-600">
                Quick answers on approval, rates, security and eligibility
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredFAQs.slice(0, 6).map((faq) => (
                <article key={faq.id} className="bg-gray-50 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Full list */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <FAQSystem faqs={faqs} />
          </div>
        </section>

        {/* Contact */}
        <section className="bg-primary-900 text-white py-16">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl font-bold mb-6">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Our lending specialists can answer questions about your specific situation
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-3 bg-white text-primary-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Ask a Question
              </Link>
              <a
                href={AppConfig.phoneHref}
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-primary-900 transition-colors"
              >
                Call {AppConfig.phone}
              </a>
            </div>

            <p className="mt-8 text-sm text-primary-200">
              {AppConfig.hours}. We respond {AppConfig.responseTime}.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
