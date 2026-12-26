import { ArrowRight, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { StructuredData } from '@/components/common/StructuredData';
import { getResourceArticle, resourceArticleDate, resourceArticles } from '@/data/resourceArticles';
import { AppConfig } from '@/utils/AppConfig';
import { getAbsoluteUrl } from '@/utils/Helpers';
import { articleSchema, breadcrumbSchema } from '@/utils/structuredData';

interface RelatedLink {
  href: string;
  label: string;
  description: string;
}

interface ResourceArticleProps {
  slug: string;
  eyebrow: string;
  intro: string;
  relatedLinks: RelatedLink[];
  children: React.ReactNode;
}

const borrowerNotice = {
  heading: 'Business and Company borrowers only.',
  body: 'We lend to companies, incorporated bodies and trustees for any business or investment purpose.',
};

export const ResourceArticle = ({
  slug,
  eyebrow,
  intro,
  relatedLinks,
  children,
}: ResourceArticleProps) => {
  const article = getResourceArticle(slug);
  if (!article) {
    return null;
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Resources', url: '/resources' },
    { name: article.shortTitle, url: article.path },
  ];

  const otherArticles = resourceArticles.filter((item) => item.slug !== slug);

  return (
    <>
      <StructuredData
        data={articleSchema({
          headline: article.title,
          description: article.description,
          url: article.path,
          datePublished: resourceArticleDate,
          dateModified: resourceArticleDate,
        })}
      />
      <StructuredData data={breadcrumbSchema(breadcrumbs)} />

      <section className="relative bg-gradient-to-br from-primary-900 to-primary-700 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/80">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/resources" className="hover:text-white">
                  Resources
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white">{article.shortTitle}</li>
            </ol>
          </nav>
          <p className="text-teal-200 font-semibold text-sm uppercase tracking-wider mb-4">
            {eyebrow}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {article.title}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">{intro}</p>
        </div>
      </section>

      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <aside
            aria-label="Eligibility notice"
            className="flex items-start gap-3 text-left bg-amber-50 border border-amber-300 rounded-lg p-4 mb-10"
          >
            <Briefcase className="h-5 w-5 text-amber-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm text-gray-800">
              <strong className="block text-gray-900">{borrowerNotice.heading}</strong>
              {borrowerNotice.body}
            </p>
          </aside>

          <div className="prose-aagt space-y-8 text-gray-700 leading-7">{children}</div>

          <p className="mt-10 text-sm text-gray-600">
            {AppConfig.name} is a commercial lender that is not licensed by ASIC and does not hold
            an Australian Credit Licence. We lend only for business and investment purposes. This
            article is general information, not financial advice. Published terms are on our{' '}
            <Link href="/rates" className="text-primary-700 font-semibold hover:text-primary-800">
              rates and fees
            </Link>{' '}
            page.
          </p>
        </div>
      </article>

      <section className="py-16 bg-gray-50" aria-labelledby="related-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="text-3xl font-bold text-gray-900 mb-8">
            Related pages
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{link.label}</h3>
                <p className="text-gray-600 text-sm">{link.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white" aria-labelledby="more-guides-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="more-guides-heading" className="text-3xl font-bold text-gray-900 mb-8">
            More private lending guides
          </h2>
          <ul className="space-y-4">
            {otherArticles.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.path}
                  className="block bg-gray-50 hover:bg-gray-100 rounded-xl p-5 transition-colors"
                >
                  <span className="font-semibold text-primary-700">{item.title}</span>
                  <span className="block text-sm text-gray-600 mt-1">{item.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link
              href="/resources"
              className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-800"
            >
              Back to resources
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      <section className="py-20 bg-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to apply?</h2>
          <p className="text-xl text-white/90 mb-8">
            Submit the online application and we will assess a complete file the same business day.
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
};

export const resourceArticleMetadata = (slug: string) => {
  const article = getResourceArticle(slug);
  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: getAbsoluteUrl(article.path) },
    openGraph: {
      title: `${article.title} | ${AppConfig.name}`,
      description: article.description,
      url: getAbsoluteUrl(article.path),
      type: 'article' as const,
    },
  };
};
