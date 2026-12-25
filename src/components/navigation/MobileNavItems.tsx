'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { LocaleLink } from '@/components/common/LocaleLink';
import { useMobileMenu } from '@/components/layouts/BaseTemplate';

const productLinks = [
  { href: '/business-loans', label: 'Business Loans' },
  { href: '/investment-loans', label: 'Investment Loans' },
  { href: '/second-mortgages', label: 'Second Mortgages' },
];

const pageLinks = [
  { href: '/rates', label: 'Rates & Fees' },
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact Us' },
];

const linkClass =
  'block w-full px-6 py-4 text-lg font-semibold text-gray-700 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-colors border-b border-gray-100';

export function MobileNavItems() {
  const { closeMobileMenu } = useMobileMenu();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`${linkClass} text-left flex items-center justify-between`}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-loan-products"
      >
        <span>Loan Products</span>
        <ChevronDown
          className={`h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div id="mobile-loan-products" className="pl-4">
          {productLinks.map((link) => (
            <LocaleLink
              key={link.href}
              href={link.href}
              className="block w-full px-6 py-3 text-base font-medium text-gray-700 hover:text-teal-700 hover:bg-teal-50 rounded-lg transition-colors"
              onClick={closeMobileMenu}
            >
              {link.label}
            </LocaleLink>
          ))}
        </div>
      )}

      {pageLinks.map((link) => (
        <LocaleLink
          key={link.href}
          href={link.href}
          className={linkClass}
          onClick={closeMobileMenu}
        >
          {link.label}
        </LocaleLink>
      ))}
    </>
  );
}
