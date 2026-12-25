import {
  ArrowRight,
  Banknote,
  CheckCircle,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Shield,
  Zap,
} from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { LazyImage } from '@/components/common/LazyImage';
import { StructuredData } from '@/components/common/StructuredData';
import ContactForm from '@/components/forms/ContactForm';
import { AppConfig } from '@/utils/AppConfig';
import { getAssetPath } from '@/utils/Helpers';
import { breadcrumbSchema, organizationSchema } from '@/utils/structuredData';

export const metadata: Metadata = {
  title: 'Contact Us | AAGT Private Loans',
  description: `Contact AAGT Private Loans about business and investment funding from ${AppConfig.loanRange.label}. Call ${AppConfig.phone}, email, or send a message. We respond ${AppConfig.responseTime}.`,
  keywords:
    'contact AAGT private loans, business loan contact, private lending enquiry, loan specialist contact, business funding help',
  alternates: { canonical: '/contact' },
};

const keyFeatures = [
  { icon: Zap, text: 'Same Day Decisions', color: 'bg-blue-500' },
  { icon: Banknote, text: 'Direct Lender', color: 'bg-green-500' },
  { icon: Shield, text: 'Confidential Assessment', color: 'bg-purple-500' },
  { icon: MessageCircle, text: 'Phone, Email or Online', color: 'bg-orange-500' },
];

const contactReasons = [
  {
    title: 'Business Loan Enquiry',
    description: `Get information about our business funding options from ${AppConfig.loanRange.shortLabel}`,
    icon: '💼',
  },
  {
    title: 'Investment and Settlement Funding',
    description: 'Discuss property investment loans, second mortgages and settlement funding',
    icon: '🏢',
  },
  {
    title: 'Broker and Referral Partners',
    description:
      'We work with brokers, accountants and solicitors. Ask about referral arrangements',
    icon: '🤝',
  },
];

export default function Contact() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Contact Us', url: '/contact' },
  ];

  return (
    <>
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${AppConfig.name}`,
          mainEntity: organizationSchema,
        }}
      />

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-50 opacity-50" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <p className="text-primary-700 font-semibold text-sm uppercase tracking-wider mb-4">
                Get in touch
              </p>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Contact Our
                <span className="block text-primary-700">Lending Specialists</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8">
                Ready to secure business funding? Call us, send an email or use the form below. We
                respond {AppConfig.responseTime}.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                <a
                  href={AppConfig.phoneHref}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Phone className="mr-2 h-5 w-5" aria-hidden="true" />
                  Call {AppConfig.phone}
                </a>
                <a
                  href={`mailto:${AppConfig.email}`}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Mail className="mr-2 h-5 w-5" aria-hidden="true" />
                  Email Us
                </a>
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
                  src={getAssetPath('/images/blend-archive-O-OM2JdTbrA.webp')}
                  alt="Vintage rotary telephone on a desk"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-6 left-2 sm:-left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">8 hrs</div>
                  <div className="text-sm text-gray-600">Business-hour response</div>
                </div>
              </div>

              <div className="absolute -top-6 right-2 sm:-right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-600">Direct</div>
                  <div className="text-xs text-gray-600">Lender</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
          <p className="text-gray-600 mb-6">
            Fill out the form and a lending specialist will reply {AppConfig.responseTime}.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Ways to connect */}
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
              Ways to Connect
            </h2>
            <div className="flex justify-center">
              <p className="text-primary-100 font-light max-w-2xl text-center">
                Choose the method that works best for you
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 border border-slate-200 rounded-xl shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-blue-500 rounded-full shadow-md mb-4">
                  <Phone className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Phone</h3>
              </div>
              <a
                href={AppConfig.phoneHref}
                className="block mb-4 text-xl font-semibold text-primary-600 hover:text-primary-700 transition-colors"
              >
                {AppConfig.phone}
              </a>
              <p className="text-gray-700 mb-6">
                Speak directly with a lending specialist about your funding requirements.
              </p>
              <a
                href={AppConfig.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
              >
                Call Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="p-8 bg-gradient-to-br from-emerald-50 to-emerald-100 border border-slate-200 rounded-xl shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-emerald-500 rounded-full shadow-md mb-4">
                  <Mail className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Email</h3>
              </div>
              <a
                href={`mailto:${AppConfig.email}`}
                className="block mb-4 text-lg font-semibold text-primary-600 hover:text-primary-700 transition-colors break-all"
              >
                {AppConfig.email}
              </a>
              <p className="text-gray-700 mb-6">
                Send us the details of your funding requirement and we will respond{' '}
                {AppConfig.responseTime}.
              </p>
              <a
                href={`mailto:${AppConfig.email}`}
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
              >
                Send Email
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="p-8 bg-gradient-to-br from-amber-50 to-amber-100 border border-slate-200 rounded-xl shadow-lg text-center">
              <div className="mb-6">
                <div className="inline-flex p-4 bg-amber-500 rounded-full shadow-md mb-4">
                  <Clock className="w-8 h-8 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Business Hours</h3>
              </div>
              <p className="mb-4 text-xl font-semibold text-gray-900">{AppConfig.hours}</p>
              <p className="text-gray-700 mb-6">
                Applications submitted online are reviewed during business hours.
              </p>
              <Link
                href="/apply"
                className="inline-flex items-center gap-2 px-6 py-2 bg-primary-700 text-white font-medium rounded-lg hover:bg-primary-800 transition-colors"
              >
                Apply Online
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reasons */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">How Can We Help?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whatever your funding need, our team is ready to assess it quickly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactReasons.map((reason) => (
              <div
                key={reason.title}
                className="p-8 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-xl transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl" aria-hidden="true">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{reason.title}</h3>
                    <p className="text-gray-600 mb-4">{reason.description}</p>
                    <div className="flex items-center gap-2 text-primary-600">
                      <CheckCircle className="w-4 h-4" aria-hidden="true" />
                      <span className="text-sm font-medium">Same day assessment</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service area */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Serving
                <span className="block text-primary-700">All of Australia</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Based in {AppConfig.location.locality} on the {AppConfig.location.area},{' '}
                {AppConfig.location.region}, and funding businesses across Australia. Every enquiry
                is handled by the people who make the lending decision.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  'Lending in every state and territory',
                  'Security assessed anywhere in Australia',
                  'Phone and video consultations available',
                  'Same service standards nationwide',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-600 rounded-full" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={AppConfig.phoneHref}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Call {AppConfig.phone}
                </a>
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-primary-700 bg-white border-2 border-primary-700 hover:bg-primary-50 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  Apply Online Now
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <LazyImage
                  src={getAssetPath('/images/jamie-davies-Hao52Fu9-F8.webp')}
                  alt="Aerial view of Sydney Harbour"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  rootMargin="100px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-8 left-2 sm:-left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-700 mb-1">All</div>
                  <div className="text-sm text-gray-600">States and Territories</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
