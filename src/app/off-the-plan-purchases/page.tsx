import type { Metadata } from 'next';
import Link from 'next/link';

/**
 * This product is no longer offered. The route is kept only so that old links
 * and search results land on the homepage instead of a 404. The site is a
 * static export, so the redirect is a zero-second meta refresh.
 */
export const metadata: Metadata = {
  title: 'Page Moved',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
};

export default function OffThePlanPurchasesRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/" />
      <section className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">This page has moved</h1>
          <p className="text-lg text-gray-600 mb-8">
            You are being taken to our homepage. If nothing happens, use the link below.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-primary-700 hover:bg-primary-800 rounded-lg shadow-md transition-colors"
          >
            Go to the homepage
          </Link>
        </div>
      </section>
    </>
  );
}
