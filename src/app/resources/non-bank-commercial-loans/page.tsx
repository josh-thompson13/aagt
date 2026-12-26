import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceArticle, resourceArticleMetadata } from '@/components/content/ResourceArticle';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = resourceArticleMetadata('non-bank-commercial-loans');

export default function NonBankCommercialLoansPage() {
  return (
    <ResourceArticle
      slug="non-bank-commercial-loans"
      eyebrow="Non-bank commercial loans"
      intro="A direct non-bank lender suits established companies, incorporated bodies and trustees that need commercial funding for a business or investment purpose, with a clear security and exit."
      relatedLinks={[
        {
          href: '/business-loans',
          label: 'Business loans',
          description: 'Private business funding for expansion, equipment and working capital.',
        },
        {
          href: '/about',
          label: 'About AAGT',
          description: 'How a Gold Coast direct lender funds company and trustee borrowers.',
        },
        {
          href: '/faq',
          label: 'FAQ',
          description: 'Answers on eligibility, security, rates, fees and approval.',
        },
      ]}
    >
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          What non-bank commercial lending is
        </h2>
        <p className="mb-4">
          Non-bank commercial loans are business and investment facilities provided outside the
          major banks. A non-bank business lender may be a fund, a specialist financier or, as with{' '}
          {AppConfig.name}, a direct private lender using its own funds.
        </p>
        <p>
          Private commercial lending in Australia is funding for a company, incorporated body or
          trustee. {AppConfig.name} lends for business and investment purposes to those borrowers.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Who this lending suits</h2>
        <p className="mb-4">A direct non-bank lender is a practical fit when the borrower is:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>An established company borrowing for a business purpose.</li>
          <li>An incorporated body borrowing for business or investment.</li>
          <li>A trustee borrowing for a trust’s business or investment activity.</li>
        </ul>
        <p>
          The application also needs Australian real estate available as first or second mortgage
          security, a clear purpose and a realistic exit. Each application is assessed on its
          merits.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Purposes a company or trustee may fund
        </h2>
        <p className="mb-4">
          We lend for any worthwhile business or investment purpose, including:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Business expansion, equipment and acquisitions.</li>
          <li>Working capital and tax debts.</li>
          <li>Commercial property purchases and investment property held by a company or trust.</li>
          <li>Development stages, bridging between purchase and sale, and second mortgages.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          How a direct lender works in practice
        </h2>
        <p className="mb-4">
          Because we lend our own funds, decisions are made in-house. We can approve a complete
          application on the same day, and settlement typically follows within{' '}
          {AppConfig.turnaround.settlement.toLowerCase()} of approval once documents are signed.
          Documentation covers identification, entity details, security, purpose and exit.
        </p>
        <p>
          Loans range from {AppConfig.loanRange.label}. Terms are {AppConfig.terms.label}. Business
          and investment rates start from {AppConfig.rates.business}% p.a. The establishment fee is{' '}
          {AppConfig.fees.establishment}, with no cap. There is no application fee, no ongoing
          monthly fee and no early exit fee. Third-party costs such as valuation, legal and
          government charges are disclosed before you commit.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Security and independent advice</h2>
        <p>
          Every loan is secured by a first or second mortgage over Australian residential or
          commercial real estate. First mortgages are available up to {AppConfig.lvr.firstMortgage}%
          LVR. Second mortgages are available up to {AppConfig.lvr.secondMortgageCombined}% combined
          LVR. Because the loan is secured, the borrower must engage a solicitor to witness the
          documents and provide independent legal advice.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Where to go next</h2>
        <p>
          See product terms on our{' '}
          <Link href="/business-loans" className="text-primary-700 font-semibold hover:underline">
            business loans
          </Link>{' '}
          page, read how we lend on the{' '}
          <Link href="/about" className="text-primary-700 font-semibold hover:underline">
            about
          </Link>{' '}
          page, or check eligibility and process questions in the{' '}
          <Link href="/faq" className="text-primary-700 font-semibold hover:underline">
            FAQ
          </Link>
          .
        </p>
      </section>
    </ResourceArticle>
  );
}
