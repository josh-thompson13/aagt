import type { Metadata } from 'next';
import Link from 'next/link';
import { ResourceArticle, resourceArticleMetadata } from '@/components/content/ResourceArticle';
import { AppConfig } from '@/utils/AppConfig';

export const metadata: Metadata = resourceArticleMetadata('private-lender-vs-bank');

export default function PrivateLenderVsBankPage() {
  return (
    <ResourceArticle
      slug="private-lender-vs-bank"
      eyebrow="Private lender vs bank"
      intro="Company directors and brokers often need a funding decision faster than a bank credit process can deliver. This guide compares how approval and settlement work."
      relatedLinks={[
        {
          href: '/business-loans',
          label: 'Business loans',
          description: `Private business loans from ${AppConfig.loanRange.label} with same-day approval.`,
        },
        {
          href: '/rates',
          label: 'Rates and fees',
          description: 'Current starting rates, loan terms and the full fee schedule.',
        },
        {
          href: '/apply',
          label: 'Apply online',
          description: 'Submit a complete application for same-day assessment.',
        },
      ]}
    >
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Two different jobs</h2>
        <p className="mb-4">
          A bank and a private business lender in Australia serve different needs. Banks are set up
          for longer facilities, full financial assessment and committee credit. A direct private
          lender is set up for a defined, short-term need where the security, the purpose and the
          exit can be assessed quickly.
        </p>
        <p>
          {AppConfig.name} is a non-bank lender. We lend our own funds to companies, incorporated
          bodies and trustees for business or investment purposes. If your company can wait for a
          bank process and wants a long-term facility, a bank may still be the right conversation.
          If a settlement, acquisition or working-capital gap cannot wait, the difference that
          matters first is time.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">How bank approval usually works</h2>
        <p className="mb-4">
          A bank business loan typically moves through relationship staff, credit analysts and a
          credit committee. The file is measured against fixed policy: financial statements, tax
          returns, bank statements, forecasts and serviceability. That process is designed for
          consistency, and it is also designed to take time.
        </p>
        <p>
          Banks commonly take weeks to approve a business loan, and settlement often follows over a
          longer period. Those timeframes vary by lender. The usual sequence is the same: gather a
          full financial pack, wait for assessment, wait for committee, then wait again for
          documents and settlement.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          How a direct private lender approves
        </h2>
        <p className="mb-4">
          At {AppConfig.name}, the people assessing the application are the people funding it. There
          is no credit committee to wait for. We look at the borrowing entity, the Australian real
          estate offered as security, the loan purpose and how the loan will be repaid.
        </p>
        <p className="mb-4">
          We can approve a complete application on the same day. We do not need two years of
          financials or tax returns to start that assessment. Identification, entity details,
          security details, existing debt over the security, the amount required, the date funds are
          needed, the purpose and the exit strategy are the core of the file.
        </p>
        <p>
          Same-day approval applies when the application is complete. Each enquiry is assessed on
          its merits, and an incomplete file cannot be decided until the missing details arrive.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Settlement is a separate step</h2>
        <p className="mb-4">
          Approval is the decision. Settlement is the day the funds are advanced. Those two steps
          are often treated as one date, which makes bank and private lender timelines hard to
          compare.
        </p>
        <p className="mb-4">
          After approval, {AppConfig.name} prepares the loan documents. Your solicitor must witness
          those documents and provide independent legal advice. Settlement typically occurs within{' '}
          {AppConfig.turnaround.settlement.toLowerCase()} of approval once the documents are signed.
          Every loan is secured by a first or second mortgage over Australian real estate, so legal
          work is part of the process.
        </p>
        <p>
          A bank settlement usually waits on a longer document and valuation cycle after credit
          approval. If your company has a contract date, a tax deadline or a purchase that cannot
          slip, ask each lender for two dates: when a decision will be made, and when funds can
          settle after that decision.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          What directors and brokers should compare
        </h2>
        <p className="mb-4">When the question is speed, compare the process:</p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Who makes the credit decision, and whether a committee sits after assessment.</li>
          <li>What documents are required before a decision can be made.</li>
          <li>How long approval takes once the file is complete.</li>
          <li>How long settlement takes after approval, including solicitor time.</li>
          <li>Whether the loan is short-term and tied to a clear exit.</li>
        </ul>
        <p>
          Our loans are short-term facilities of {AppConfig.terms.label}, from{' '}
          {AppConfig.loanRange.label}. They are designed for a specific purpose with a defined
          repayment path, such as a sale, a refinance or business cash flow. That structure is
          different from a long-term bank facility, which is why the approval and settlement
          timeframes differ.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">When a bank process still fits</h2>
        <p>
          If the company has time, complete financials and a long-term funding need, a bank process
          may still be appropriate. Private lending is a tool for a defined period. Brokers can use
          both: a bank conversation where the timetable allows, and a direct private lender where
          the company needs a decision and settlement sooner.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Next steps</h2>
        <p>
          Read the terms on our{' '}
          <Link href="/business-loans" className="text-primary-700 font-semibold hover:underline">
            business loans
          </Link>{' '}
          page, check current figures on{' '}
          <Link href="/rates" className="text-primary-700 font-semibold hover:underline">
            rates and fees
          </Link>
          , or{' '}
          <Link href="/apply" className="text-primary-700 font-semibold hover:underline">
            apply online
          </Link>{' '}
          when the entity, security and purpose details are ready.
        </p>
      </section>
    </ResourceArticle>
  );
}
