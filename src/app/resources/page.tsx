import { ArrowRight, FileText, HelpCircle, Percent } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { StructuredData } from '@/components/common/StructuredData';
import { featuredFAQs } from '@/data/faqs';
import { resourceArticles } from '@/data/resourceArticles';
import { AppConfig } from '@/utils/AppConfig';
import { breadcrumbSchema, faqSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'Private Lending Resources Australia',
  description:
    'Prepare for a private loan with our application checklist, rates overview and a plain-English guide to how non-bank lending differs from the banks.',
  keywords:
    'private lending resources, loan application checklist, private lender guide, business loan checklist Australia',
  alternates: { canonical: '/resources' },
};

const tools = [
  {
    icon: FileText,
    title: 'Application Checklist',
    description: 'What to have ready before you apply so we can assess your loan the same day.',
    href: '#checklist',
    color: 'bg-green-50 text-green-700',
  },
  {
    icon: Percent,
    title: 'Rates and Fees',
    description: 'Current starting rates, loan terms and our complete fee schedule.',
    href: '/rates',
    color: 'bg-blue-50 text-blue-700',
  },
  {
    icon: HelpCircle,
    title: 'FAQ Centre',
    description: 'Searchable answers to common questions about private lending.',
    href: '/faq',
    color: 'bg-orange-50 text-orange-700',
  },
];

const checklist = [
  'Photo identification for each director or trustee',
  'Full legal name and ABN or ACN of the borrowing entity',
  'Address and estimated value of the security property',
  'Details of any existing mortgage or debt over the security',
  'The loan amount required and the date funds are needed',
  'The purpose of the loan and how it will be repaid (exit strategy)',
];

const tips = [
  'Include a recent valuation or agent appraisal if you have one',
  'Be specific about the loan purpose; it speeds up the assessment',
  'Tell us about any credit issues up front so we can work around them',
  'Line up your solicitor early; they must witness the loan documents',
  'Have your accountant or broker involved if they manage your finances',
];

const differences = [
  {
    title: 'Speed',
    aagt: 'Same day approval and settlement in as little as 4 business days.',
    banks: 'Approval in weeks, settlement in one to three months.',
  },
  {
    title: 'Documentation',
    aagt: 'Identification, security details, loan purpose and exit strategy.',
    banks: 'Two years of financials, tax returns, bank statements and forecasts.',
  },
  {
    title: 'Decision',
    aagt: 'Made in-house by the people lending the money.',
    banks: 'Made by a credit committee against fixed policy.',
  },
  {
    title: 'Cost',
    aagt: `Higher rates, from ${AppConfig.rates.business}% p.a., for a short term with no exit fee.`,
    banks: 'Lower rates over a long term, with break costs on fixed loans.',
  },
];

export default function ResourcesPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Resources', url: '/resources' },
  ];
  const faqs = featuredFAQs.slice(0, 6);

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <StructuredData data={faqSchema(faqs)} />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-900 to-primary-700 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Private Lending Resources
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            What to prepare, what it costs and how a private lender differs from the banks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-primary-700 bg-white hover:bg-gray-100 focus:ring-4 focus:ring-white/50 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Apply Now
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
            <a
              href="#checklist"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white border-2 border-white hover:bg-white hover:text-primary-700 focus:ring-4 focus:ring-white/50 transition-all duration-200"
            >
              View Checklist
            </a>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-20" aria-labelledby="tools-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="tools-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Start Here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <Link
                key={tool.title}
                href={tool.href}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 group"
              >
                <div
                  className={`w-16 h-16 rounded-lg ${tool.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <tool.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{tool.title}</h3>
                <p className="text-gray-600">{tool.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-20 bg-gray-50" aria-labelledby="guides-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="guides-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Private Lending Guides
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Plain-English articles for company directors and brokers on approval, eligibility,
              second mortgages and how we lend Australia-wide from the Gold Coast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resourceArticles.map((article) => (
              <Link
                key={article.slug}
                href={article.path}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <span className="inline-flex items-center text-primary-700 font-semibold">
                  Read the guide
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section
        className="py-20 bg-gray-50 scroll-mt-20"
        id="checklist"
        aria-labelledby="checklist-heading"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              id="checklist-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              Business Loan Application Checklist
            </h2>
            <p className="text-lg text-gray-700">
              We do not need full financials or tax returns. Have the following ready and we can
              usually give you a decision the same day.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">What We Need</h3>
                <ul className="space-y-4">
                  {checklist.map((item) => (
                    <li key={item} className="flex items-start">
                      <div
                        className="w-6 h-6 border-2 border-gray-300 rounded mr-3 mt-0.5 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Tips for a Fast Decision</h3>
                <ul className="space-y-4">
                  {tips.map((tip) => (
                    <li key={tip} className="flex items-start">
                      <div
                        className="w-2 h-2 bg-primary-700 rounded-full mr-3 mt-2 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private lending vs banks */}
      <section className="py-20" aria-labelledby="differences-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2
              id="differences-heading"
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            >
              Private Lender Compared With the Banks
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Private lending is not a replacement for a bank loan. It is the right tool when you
              need certainty and speed for a defined period.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {differences.map((item) => (
              <article key={item.title} className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-primary-700 font-semibold">
                      AAGT
                    </dt>
                    <dd className="text-gray-700">{item.aagt}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                      Banks
                    </dt>
                    <dd className="text-gray-600">{item.banks}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50" id="faq" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 id="faq-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Common Questions
            </h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <article key={faq.id} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-700">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-200 transition-colors"
            >
              See All Questions
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Apply?</h2>
          <p className="text-xl text-white/90 mb-8">
            Submit the online application and we will assess it the same business day.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-primary-900 bg-white hover:bg-gray-100 transition-colors"
            >
              Start Application
            </Link>
            <a
              href={AppConfig.phoneHref}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-lg text-white border-2 border-white hover:bg-white hover:text-primary-900 transition-colors"
            >
              Call {AppConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
