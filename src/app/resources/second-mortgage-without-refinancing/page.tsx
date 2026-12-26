import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceArticle, resourceArticleMetadata } from '@/components/content/ResourceArticle';
import { AppConfig, formatRate } from '@/utils/AppConfig';

export const metadata: Metadata = resourceArticleMetadata('second-mortgage-without-refinancing');

export default function SecondMortgageWithoutRefinancingPage() {
  return (
    <ResourceArticle
      slug="second-mortgage-without-refinancing"
      eyebrow="Second mortgage business loans"
      intro="Borrowers and brokers can release equity for working capital or a short bridge while the existing first mortgage stays in place. A second mortgage sits behind the current lender instead of replacing it."
      relatedLinks={[
        {
          href: '/second-mortgages',
          label: 'Second mortgages',
          description: `Keep the first mortgage. Combined LVR up to ${AppConfig.lvr.secondMortgageCombined}%.`,
        },
        {
          href: '/rates',
          label: 'Rates and fees',
          description: `Second mortgage rates from ${formatRate(AppConfig.rates.secondMortgage)}% p.a., with published fees.`,
        },
        {
          href: '/contact',
          label: 'Contact',
          description: 'Speak with us about a second mortgage for a company or trustee.',
        },
      ]}
    >
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Why refinance the first mortgage at all?
        </h2>
        <p className="mb-4">
          Many companies already have a first mortgage that is working. The rate, the remaining term
          or the lender relationship may be worth keeping. The problem is often a shorter need:
          working capital, a tax debt, a deposit, or a bridge until a sale or refinance completes.
          Refinancing the whole first mortgage to release equity can disturb a facility the company
          wants to keep, and it can take longer than the deadline allows.
        </p>
        <p>
          A second mortgage business loan is a different structure. The existing first mortgage
          stays in place. A second mortgage lender in Australia registers behind that first lender
          and advances funds against remaining equity, up to a combined loan-to-value limit.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">How the second mortgage sits</h2>
        <p className="mb-4">
          {AppConfig.name} lends to companies, incorporated bodies and trustees. A second mortgage
          is secured over Australian residential or commercial property that already has a first
          mortgage. We publish second mortgages up to {AppConfig.lvr.secondMortgageCombined}%
          combined LVR, taking the existing first mortgage into account.
        </p>
        <p className="mb-4">
          Combined LVR means the first mortgage balance plus the new second mortgage, measured
          against the property value. If the first mortgage already uses most of the available
          equity, a second mortgage may not be available at the amount required. The first mortgagee
          may also need to consent to the second registration.
        </p>
        <p>
          Second mortgage rates start from {formatRate(AppConfig.rates.secondMortgage)}% p.a. Loan
          amounts are {AppConfig.loanRange.label} and terms are {AppConfig.terms.label}. The
          establishment fee is {AppConfig.fees.establishment}, with no cap. There is no application
          fee, no ongoing monthly fee and no early exit fee.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Working capital without disturbing the first loan
        </h2>
        <p className="mb-4">
          Working capital is a common reason to release equity without refinancing. A company may
          need to cover a cash-flow gap, pay a supplier, meet a tax obligation or fund a short
          operating need while a receivable, sale or refinance is still ahead.
        </p>
        <p>
          Because the first mortgage remains, the company does not have to reopen that facility
          merely to access a smaller amount of equity. The second mortgage is a separate, short-term
          loan with its own purpose and exit. Interest-only repayments are standard, and interest
          can be capitalised where the security value allows.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          A short bridge while the first mortgage stays
        </h2>
        <p className="mb-4">
          A bridge is another fit. The company may be waiting on a property sale, a contracted
          settlement or a later refinance, and needs funds before that exit arrives. A second
          mortgage can fund that interval without requiring the first lender to refinance first.
        </p>
        <p>
          The exit still has to be clear. We need to see how the second mortgage will be repaid,
          whether by sale, refinance or another identified business event. A short bridge without a
          repayment path is not a complete application.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">What brokers should prepare</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>The borrowing company or trustee, with ABN or ACN.</li>
          <li>The security address, estimated value and current first mortgage details.</li>
          <li>The amount required and the combined LVR that amount would produce.</li>
          <li>The business purpose and the date funds are needed.</li>
          <li>The exit strategy, and whether first-mortgagee consent is likely to be required.</li>
        </ul>
        <p>
          We offer {AppConfig.turnaround.approval.toLowerCase()} approval on a complete file and
          settlement typically within {AppConfig.turnaround.settlement.toLowerCase()} of approval
          once the solicitor has witnessed the documents. Independent legal advice is required.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Next steps</h2>
        <p>
          Read the product page for{' '}
          <Link href="/second-mortgages" className="text-primary-700 font-semibold hover:underline">
            second mortgages
          </Link>
          , check published figures on{' '}
          <Link href="/rates" className="text-primary-700 font-semibold hover:underline">
            rates and fees
          </Link>
          , or{' '}
          <Link href="/contact" className="text-primary-700 font-semibold hover:underline">
            contact us
          </Link>{' '}
          if you want to discuss a second mortgage before lodging an application.
        </p>
      </section>
    </ResourceArticle>
  );
}
