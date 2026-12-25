'use client';

import { ChevronDown, ChevronUp, Filter, MessageCircle, Search, Tag } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useMemo, useState } from 'react';
import { faqCategories } from '@/data/faqs';
import type { FAQItem } from '@/types/content';

interface Props {
  faqs: FAQItem[];
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function FAQSystem({ faqs }: Props) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedFAQs, setExpandedFAQs] = useState<Set<string>>(new Set());

  const filteredFAQs = useMemo(() => {
    let filtered = faqs;

    if (selectedCategory !== 'all') {
      const categoryName =
        faqCategories.find((cat) => cat.id === selectedCategory)?.name || selectedCategory;
      filtered = filtered.filter((faq) => faq.category === categoryName);
    }

    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchLower) ||
          faq.answer.toLowerCase().includes(searchLower) ||
          faq.tags.some((tag) => tag.toLowerCase().includes(searchLower)) ||
          faq.category.toLowerCase().includes(searchLower)
      );
    }

    // Featured questions first, then the original order.
    return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
  }, [faqs, selectedCategory, searchTerm]);

  const toggleFAQ = (faqId: string) => {
    setExpandedFAQs((current) => {
      const next = new Set(current);
      if (next.has(faqId)) {
        next.delete(faqId);
      } else {
        next.add(faqId);
      }
      return next;
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const highlight = (text: string): ReactNode => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${escapeRegExp(searchTerm)})`, 'gi');
    return text.split(regex).map((part, index) =>
      part.toLowerCase() === searchTerm.toLowerCase() ? (
        // biome-ignore lint/suspicious/noArrayIndexKey: split fragments have no stable identity
        <mark key={index} className="bg-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search questions
            </label>
            <input
              id="faq-search"
              type="search"
              placeholder="Search questions, answers, or topics..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="lg:w-64">
            <label htmlFor="faq-category" className="sr-only">
              Filter by category
            </label>
            <select
              id="faq-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {faqCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {(searchTerm || selectedCategory !== 'all') && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" aria-hidden="true" />
              <span className="text-sm text-gray-600">Active filters:</span>
            </div>
            <div className="flex gap-2">
              {searchTerm && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                  <Search className="w-3 h-3" aria-hidden="true" />
                  &quot;{searchTerm}&quot;
                </span>
              )}
              {selectedCategory !== 'all' && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm">
                  <Tag className="w-3 h-3" aria-hidden="true" />
                  {faqCategories.find((cat) => cat.id === selectedCategory)?.name}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              Clear all
            </button>
          </div>
        )}

        <p className="mt-4 text-sm text-gray-600" aria-live="polite">
          Showing {filteredFAQs.length} of {faqs.length} questions
        </p>
      </div>

      {/* Categories */}
      {selectedCategory === 'all' && !searchTerm && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {faqCategories.map((category) => {
            const count = faqs.filter((faq) => faq.category === category.name).length;
            return (
              <button
                type="button"
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="bg-white rounded-lg border border-gray-200 p-6 text-left hover:shadow-md hover:border-primary-300 transition-all group"
              >
                <div className="text-2xl mb-3" aria-hidden="true">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{category.description}</p>
                <div className="text-sm text-primary-600 font-medium">
                  {count} {count === 1 ? 'question' : 'questions'}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* List */}
      <div className="space-y-4">
        {filteredFAQs.map((faq) => {
          const expanded = expandedFAQs.has(faq.id);
          const panelId = `faq-panel-${faq.id}`;
          return (
            <article
              key={faq.id}
              id={`faq-${faq.id}`}
              className={`bg-white rounded-lg border transition-all scroll-mt-24 ${
                expanded
                  ? 'border-primary-300 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <h3>
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  className="w-full px-6 py-4 text-left flex items-center justify-between group"
                >
                  <span className="flex-1">
                    <span className="flex items-center gap-3 mb-1">
                      <span className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {highlight(faq.question)}
                      </span>
                      {faq.featured && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded">
                          Common
                        </span>
                      )}
                    </span>
                    <span className="block text-sm text-gray-500">{faq.category}</span>
                  </span>
                  <span className="ml-4">
                    {expanded ? (
                      <ChevronUp
                        className="w-5 h-5 text-gray-400 group-hover:text-primary-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <ChevronDown
                        className="w-5 h-5 text-gray-400 group-hover:text-primary-600"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              </h3>

              {expanded && (
                <div id={panelId} className="px-6 pb-6 border-t border-gray-100">
                  <div className="pt-4">
                    <p className="text-gray-700 leading-relaxed">{highlight(faq.answer)}</p>

                    {faq.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {faq.tags.map((tag) => (
                          <button
                            type="button"
                            key={tag}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded hover:bg-gray-200 transition-colors"
                            onClick={() => setSearchTerm(tag)}
                          >
                            #{tag}
                          </button>
                        ))}
                      </div>
                    )}

                    {faq.relatedQuestions.length > 0 && (
                      <div className="mt-6">
                        <h4 className="font-medium text-gray-900 mb-3">Related Questions</h4>
                        <ul className="space-y-2">
                          {faq.relatedQuestions.map((relatedId) => {
                            const related = faqs.find((f) => f.id === relatedId);
                            if (!related) return null;
                            return (
                              <li key={relatedId}>
                                <button
                                  type="button"
                                  onClick={() => toggleFAQ(relatedId)}
                                  className="text-left text-sm text-primary-600 hover:text-primary-700 hover:underline"
                                >
                                  {related.question}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {filteredFAQs.length === 0 && (
        <div className="text-center py-12">
          <MessageCircle className="w-16 h-16 mx-auto text-gray-400 mb-4" aria-hidden="true" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions found</h3>
          <p className="text-gray-600 mb-6">Try different keywords or browse all categories.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={clearFilters}
              className="px-6 py-3 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition-colors"
            >
              Clear Filters
            </button>
            <Link
              href="/contact"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      )}

      <div className="bg-gray-100 rounded-xl p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Still have questions?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-primary-700 text-white rounded-lg hover:bg-primary-800 transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Contact Us
            </Link>
            <Link
              href="/apply"
              className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
