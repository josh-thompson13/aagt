import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceArticle, resourceArticleMetadata } from '@/components/content/ResourceArticle';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = resourceArticleMetadata('private-lender-gold-coast');

export default function PrivateLenderGoldCoastPage() {
  return (
    <ResourceArticle
      slug="private-lender-gold-coast"
      eyebrow="Private lender Gold Coast"
      intro={`${AppConfig.name} is based in ${AppConfig.location.locality} on the ${AppConfig.location.area}. We fund companies and trustees in Brisbane, Sydney and across Australia, directly or through a broker.`}
      relatedLinks={[
        {
          href: '/contact',
          label: 'Contact',
          description: `Call ${AppConfig.phone} or send an enquiry. We respond ${AppConfig.responseTime}.`,
        },
        {
          href: '/about',
          label: 'About AAGT',
          description: 'A Gold Coast direct lender funding company and trustee borrowers.',
        },
        {
          href: '/investment-loans',
          label: 'Investment loans',
          description: 'Short-term investment funding for companies and trustees Australia-wide.',
        },
      ]}
    >
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Based in Broadbeach</h2>
        <p className="mb-4">
          {AppConfig.name} operates from {AppConfig.location.locality}, {AppConfig.location.area},{' '}
          {AppConfig.location.region}. Borrowers and brokers deal with us by phone, email or the
          online application, during {AppConfig.hours}.
        </p>
        <p>
          Company directors on the Gold Coast can speak with a private lender based in the same
          region. We assess commercial and investment property used as security, and a complete file
          can be decided in-house.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Funding companies in Brisbane, Sydney and across Australia
        </h2>
        <p className="mb-4">
          Directors and brokers in Brisbane or Sydney often look for a private lender who can move
          quickly. What matters is whether the lender can take Australian real estate as security
          and deal with a company or trustee borrower. We fund those borrowers Australia-wide,
          including Brisbane and Sydney, from Broadbeach.
        </p>
        <p>
          The security property can be in Queensland, New South Wales or elsewhere in Australia. The
          borrower is a company, incorporated body or trustee, and the purpose is business or
          investment.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Direct applications and broker introductions
        </h2>
        <p className="mb-4">
          A company can apply directly. A broker can also introduce the file. Either way, the
          assessment covers the borrowing entity, the security, the purpose and the exit. Brokers
          help when they already hold the entity documents, the first-mortgage details and a clear
          timetable.
        </p>
        <p>
          We respond {AppConfig.responseTime}. Phone {AppConfig.phone} or email {AppConfig.email}.
          The online application is available when the file is ready for assessment.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What we fund from the Gold Coast</h2>
        <p className="mb-4">
          From Broadbeach we provide business loans, investment loans and second mortgages from{' '}
          {AppConfig.loanRange.label}. Terms are {AppConfig.terms.label}. Business and investment
          rates start from {AppConfig.rates.business}% p.a. We can approve a complete application on
          the same day, and settlement typically follows within{' '}
          {AppConfig.turnaround.settlement.toLowerCase()} of approval once documents are signed.
        </p>
        <p>
          Investment loans are available to corporate and trustee property investors, including
          residential investment property held by a company or trust, commercial property and
          development sites. First mortgage loans are available up to {AppConfig.lvr.firstMortgage}%
          LVR. Every loan is secured by Australian real estate, and the borrower must obtain
          independent legal advice.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">How to start</h2>
        <p>
          Use the{' '}
          <Link href="/contact" className="text-primary-700 font-semibold hover:underline">
            contact
          </Link>{' '}
          page to speak with us, read how we lend on the{' '}
          <Link href="/about" className="text-primary-700 font-semibold hover:underline">
            about
          </Link>{' '}
          page, or review{' '}
          <Link href="/investment-loans" className="text-primary-700 font-semibold hover:underline">
            investment loans
          </Link>{' '}
          if the purpose is property investment or development held by a company or trustee.
        </p>
      </section>
    </ResourceArticle>
  );
}
