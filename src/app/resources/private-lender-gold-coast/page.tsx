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
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          A Broadbeach lender, not a branch network
        </h2>
        <p className="mb-4">
          {AppConfig.name} operates from {AppConfig.location.locality}, {AppConfig.location.area},{' '}
          {AppConfig.location.region}. That is our only location. We do not operate branches in
          Brisbane, Sydney or other cities. Borrowers and brokers deal with us by phone, email or
          the online application, during {AppConfig.hours}.
        </p>
        <p>
          Local presence still matters. Company directors on the Gold Coast can speak with a private
          lender that is based in the same region, understands commercial and investment property
          used as security, and can assess a complete file without sending it through a distant
          credit committee.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Private lender Brisbane and private lender Sydney searches
        </h2>
        <p className="mb-4">
          Directors and brokers in Brisbane or Sydney often search for a private lender near them.
          Distance is less important than whether the lender can take Australian real estate as
          security and deal with a company or trustee borrower. We fund those borrowers
          Australia-wide, including Brisbane and Sydney, from our Broadbeach base.
        </p>
        <p>
          The security property can be in Queensland, New South Wales or elsewhere in Australia. The
          borrower still needs to be a company, incorporated body or trustee, and the purpose still
          needs to be business or investment. We do not lend for personal or consumer purposes.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Direct applications and broker introductions
        </h2>
        <p className="mb-4">
          A company can apply directly. A broker can also introduce the file. Either way, the
          assessment is the same: the borrowing entity, the security, the purpose and the exit.
          Brokers are useful when they already hold the entity documents, the first-mortgage details
          and a clear timetable.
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
          rates start from {AppConfig.rates.business}% p.a. We offer{' '}
          {AppConfig.turnaround.approval.toLowerCase()} approval and settlement typically within{' '}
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
