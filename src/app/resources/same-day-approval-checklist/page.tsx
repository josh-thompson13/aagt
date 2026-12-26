import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceArticle, resourceArticleMetadata } from '@/components/content/ResourceArticle';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = resourceArticleMetadata('same-day-approval-checklist');

const companyItems = [
  'Photo identification for each director or trustee',
  'Full legal name of the borrowing company, incorporated body or trustee',
  'ABN or ACN of the borrowing entity',
  'Contact details for the director, trustee or broker lodging the file',
];

const securityItems = [
  'Address of the Australian real estate offered as security',
  'Estimated value of that property, plus a recent valuation or agent appraisal if you have one',
  'Whether the loan would be a first mortgage or a second mortgage',
  'Details of any existing mortgage or other debt secured over the property',
];

const purposeItems = [
  'The loan amount required, within the published range',
  'The date funds are needed',
  'The business or investment purpose of the loan',
  'How the loan will be repaid, including the exit strategy',
];

export default function SameDayApprovalChecklistPage() {
  return (
    <ResourceArticle
      slug="same-day-approval-checklist"
      eyebrow="Same day approval business loan"
      intro="A fast approval from a private lender starts with a complete file. This checklist sets out the company, security and purpose details that let a direct lender decide the same day."
      relatedLinks={[
        {
          href: '/business-loans',
          label: 'Business loans',
          description: 'Same-day business loans for companies and trustees.',
        },
        {
          href: '/apply',
          label: 'Apply online',
          description: 'Lodge the application once the checklist is complete.',
        },
        {
          href: '/resources',
          label: 'Resources',
          description: 'The application checklist and other private lending guides.',
        },
      ]}
    >
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          What same-day approval actually means
        </h2>
        <p className="mb-4">
          {AppConfig.name} publishes {AppConfig.turnaround.approval.toLowerCase()} approval because
          we lend our own funds and decide in-house. Business loan approval time still depends on
          the file in front of us. A same-day decision is realistic when the corporate borrower, the
          security and the purpose are clear. It is not realistic when those details are missing,
          inconsistent or still being gathered.
        </p>
        <p>
          We do not need full financial statements or tax returns to assess an application. We do
          need enough information to identify the borrower, understand the security and see how the
          loan will be repaid. Settlement is a later step, typically within{' '}
          {AppConfig.turnaround.settlement.toLowerCase()} of approval once your solicitor has
          witnessed the documents.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Company and trustee details</h2>
        <p className="mb-4">
          We lend to companies, incorporated bodies and trustees. The application should name the
          borrowing entity, not only the people behind it.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          {companyItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Security details</h2>
        <p className="mb-4">
          Every loan is secured by a first or second mortgage over Australian real estate.
          Additional assets can support an application. They cannot replace real estate security.
          First mortgage loans are available up to {AppConfig.lvr.firstMortgage}% of the property
          value. Second mortgages are available up to {AppConfig.lvr.secondMortgageCombined}%
          combined LVR.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          {securityItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Purpose, amount and exit</h2>
        <p className="mb-4">
          A direct lender can move quickly when the use of funds and the repayment path are
          specific. “Working capital” is a start. “Pay a supplier invoice due on Friday, repaid from
          a contracted receivable in March” is a file we can assess.
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          {purposeItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Published loans range from {AppConfig.loanRange.label} with terms of{' '}
          {AppConfig.terms.label}. Tell us the amount and the date funds are needed so the
          assessment matches the actual deadline.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Details that slow a decision</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>The borrowing entity is unnamed, or the ABN or ACN does not match the legal name.</li>
          <li>
            The security address is incomplete, or existing debt over the property is omitted.
          </li>
          <li>The purpose is vague, or the exit strategy is missing.</li>
          <li>Credit issues are left for us to discover rather than explained up front.</li>
          <li>The solicitor who will witness the documents has not been identified.</li>
        </ul>
        <p>
          If an accountant or broker manages the company’s finances, involve them early. If you have
          a recent valuation or agent appraisal, include it. Line up the solicitor before approval,
          because independent legal advice is required at settlement.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">After a same-day decision</h2>
        <p>
          Approval is not settlement. Once we approve, we prepare the loan documents, your solicitor
          witnesses them and provides independent legal advice, and settlement follows. Have the
          checklist ready, then use our{' '}
          <Link href="/business-loans" className="text-primary-700 font-semibold hover:underline">
            business loans
          </Link>{' '}
          page for product terms, the{' '}
          <Link href="/apply" className="text-primary-700 font-semibold hover:underline">
            online application
          </Link>{' '}
          to lodge the file, or the{' '}
          <Link href="/resources" className="text-primary-700 font-semibold hover:underline">
            resources
          </Link>{' '}
          page for the shorter application checklist.
        </p>
      </section>
    </ResourceArticle>
  );
}
