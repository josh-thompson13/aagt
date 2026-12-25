'use client';

import { AlertCircle, Plus } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AppConfig, formatAud } from '@/utils/AppConfig';

type FormState = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  borrowingEntity: string;
  loanAmount: string;
  preferredTerm: string;
  fundsRequiredDate: string;
  loanPurpose: string;
  securityOffered: string;
  propertyValue: string;
  debtOwing: string;
  propertyAddresses: string[];
  workingWithBroker: boolean;
  agreeToTerms: boolean;
};

type FieldErrors = Partial<Record<'email' | 'phone' | 'loanAmount' | 'agreeToTerms', string>>;

const initialState: FormState = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  borrowingEntity: '',
  loanAmount: '',
  preferredTerm: '',
  fundsRequiredDate: '',
  loanPurpose: '',
  securityOffered: '',
  propertyValue: '',
  debtOwing: '',
  propertyAddresses: [''],
  workingWithBroker: false,
  agreeToTerms: false,
};

const { min: MIN_AMOUNT, max: MAX_AMOUNT } = AppConfig.loanRange;

const inputClass =
  'w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200';
const labelClass = 'block text-sm font-medium text-gray-700 mb-2';

const digitsOnly = (value: string) => value.replace(/[^0-9]/g, '');

const formatPhone = (value: string) => {
  const digits = digitsOnly(value).slice(0, 10);
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
};

const validateEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? undefined : 'Enter a valid email address.';

const validatePhone = (value: string) =>
  digitsOnly(value).length >= 8 ? undefined : 'Enter a valid Australian phone number.';

const validateAmount = (value: string) => {
  const amount = Number.parseInt(digitsOnly(value) || '0', 10);
  if (amount < MIN_AMOUNT) return `Minimum loan amount is ${formatAud(MIN_AMOUNT)}.`;
  if (amount > MAX_AMOUNT) return `Maximum loan amount is ${formatAud(MAX_AMOUNT)}.`;
  return undefined;
};

export default function ApplicationForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [formData, setFormData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Pre-fill the loan amount from ?amount= links.
  useEffect(() => {
    const amount = searchParams.get('amount');
    if (amount) {
      setFormData((current) => ({ ...current, loanAmount: digitsOnly(amount) }));
    }
  }, [searchParams]);

  const setField = <K extends keyof FormState>(name: K, value: FormState[K]) =>
    setFormData((current) => ({ ...current, [name]: value }));

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setField(name as 'workingWithBroker' | 'agreeToTerms', checked);
      if (name === 'agreeToTerms' && checked)
        setErrors((current) => ({ ...current, agreeToTerms: undefined }));
      return;
    }
    if (name === 'loanAmount') {
      setField('loanAmount', digitsOnly(value).slice(0, 8));
      return;
    }
    if (name === 'phone') {
      setField('phone', formatPhone(value));
      return;
    }
    setField(name as keyof FormState, value as never);
  };

  const validateField = (name: keyof FieldErrors) => {
    const message =
      name === 'email'
        ? validateEmail(formData.email)
        : name === 'phone'
          ? validatePhone(formData.phone)
          : name === 'loanAmount'
            ? validateAmount(formData.loanAmount)
            : formData.agreeToTerms
              ? undefined
              : 'Please agree to the Terms and Conditions to continue.';
    setErrors((current) => ({ ...current, [name]: message }));
    return !message;
  };

  const handlePropertyAddressChange = (index: number, value: string) => {
    setFormData((current) => {
      const updated = [...current.propertyAddresses];
      updated[index] = value;
      return { ...current, propertyAddresses: updated };
    });
  };

  const handleAddPropertyAddress = () =>
    setField('propertyAddresses', [...formData.propertyAddresses, '']);

  const handleRemovePropertyAddress = (index: number) =>
    setField(
      'propertyAddresses',
      formData.propertyAddresses.filter((_, i) => i !== index)
    );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const results = (['email', 'phone', 'loanAmount', 'agreeToTerms'] as const).map(validateField);
    if (results.includes(false)) {
      setSubmitError('Please correct the highlighted fields and try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      const { submitForm } = await import('@/lib/form-handler');
      const amount = Number.parseInt(digitsOnly(formData.loanAmount), 10);

      await submitForm({
        kind: 'application',
        data: {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          borrowingEntity: formData.borrowingEntity,
          loanAmount: formatAud(amount),
          preferredTerm: formData.preferredTerm,
          fundsRequiredDate: formData.fundsRequiredDate,
          loanPurpose: formData.loanPurpose,
          securityOffered: formData.securityOffered,
          propertyValue: formData.propertyValue,
          debtOwing: formData.debtOwing,
          propertyAddresses: formData.propertyAddresses.filter(Boolean).join(' | '),
          workingWithBroker: formData.workingWithBroker ? 'yes' : 'no',
          agreeToTerms: formData.agreeToTerms ? 'yes' : 'no',
        },
        onSuccess: () => router.push('/apply/thank-you'),
        onError: (message) => setSubmitError(message),
      });
    } catch {
      // Error state already set by onError.
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (name: keyof FieldErrors) =>
    `${inputClass} ${errors[name] ? 'border-red-400 bg-red-50' : 'border-gray-300'}`;

  const displayAmount = formData.loanAmount
    ? `$${Number.parseInt(formData.loanAmount, 10).toLocaleString('en-AU')}`
    : '';

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8">
      {/* Eligibility */}
      <div className="mb-8 p-5 bg-primary-50 border border-primary-100 rounded-xl text-sm text-gray-700">
        <h2 className="text-base font-semibold text-gray-900 mb-2">Before you apply</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            We lend to companies, incorporated bodies and trustees for business or investment
            purposes. We do not provide personal loans.
          </li>
          <li>
            Loans are from {formatAud(MIN_AMOUNT)} to {formatAud(MAX_AMOUNT)} for terms of{' '}
            {AppConfig.terms.label}.
          </li>
          <li>Every loan is secured by a first or second mortgage over Australian real estate.</li>
        </ul>
      </div>

      {submitError && (
        <div
          role="alert"
          className="p-4 rounded-lg border flex items-center gap-3 mb-6 bg-red-50 border-red-200 text-red-800"
        >
          <AlertCircle className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
          <p className="font-medium">{submitError}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-12" noValidate>
        <input
          type="text"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />

        {/* 1. Contact */}
        <fieldset className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-xl p-6">
          <legend className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-teal-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
              1
            </span>
            Your Details
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="email" className={labelClass}>
                Email *
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => validateField('email')}
                required
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={fieldClass('email')}
                placeholder="your@email.com"
              />
              {errors.email && (
                <p id="email-error" className="mt-2 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="firstName" className={labelClass}>
                First Name *
              </label>
              <input
                id="firstName"
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                autoComplete="given-name"
                className={`${inputClass} border-gray-300`}
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label htmlFor="lastName" className={labelClass}>
                Last Name *
              </label>
              <input
                id="lastName"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                autoComplete="family-name"
                className={`${inputClass} border-gray-300`}
                placeholder="Enter your last name"
              />
            </div>
            <div>
              <label htmlFor="phone" className={labelClass}>
                Phone Number *
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={() => validateField('phone')}
                required
                autoComplete="tel"
                inputMode="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={fieldClass('phone')}
                placeholder="04XX XXX XXX"
              />
              {errors.phone && (
                <p id="phone-error" className="mt-2 text-sm text-red-600">
                  {errors.phone}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="borrowingEntity" className={labelClass}>
                Name of Borrowing Entity *
              </label>
              <input
                id="borrowingEntity"
                type="text"
                name="borrowingEntity"
                value={formData.borrowingEntity}
                onChange={handleChange}
                required
                autoComplete="organization"
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. Ajax Pty Ltd as Trustee for the Ajax Trust"
              />
              <p className="mt-2 text-xs text-gray-600">
                The company, incorporated body or trustee that will borrow.
              </p>
            </div>
            <div className="md:col-span-2">
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input
                  type="checkbox"
                  name="workingWithBroker"
                  checked={formData.workingWithBroker}
                  onChange={handleChange}
                  className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span>I am a broker or am applying with the help of a broker or adviser</span>
              </label>
            </div>
          </div>
        </fieldset>

        {/* 2. Loan */}
        <fieldset className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl p-6">
          <legend className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-primary-700 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
              2
            </span>
            Loan Details
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="loanAmount" className={labelClass}>
                Loan Amount Required * ({formatAud(MIN_AMOUNT)} to {formatAud(MAX_AMOUNT)})
              </label>
              <input
                id="loanAmount"
                type="text"
                name="loanAmount"
                value={displayAmount}
                onChange={handleChange}
                onBlur={() => validateField('loanAmount')}
                required
                inputMode="numeric"
                aria-invalid={Boolean(errors.loanAmount)}
                aria-describedby={errors.loanAmount ? 'loanAmount-error' : undefined}
                className={fieldClass('loanAmount')}
                placeholder={`e.g. ${formatAud(500000)}`}
              />
              {errors.loanAmount && (
                <p id="loanAmount-error" className="mt-2 text-sm text-red-600">
                  {errors.loanAmount}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="preferredTerm" className={labelClass}>
                Loan Term *
              </label>
              <select
                id="preferredTerm"
                name="preferredTerm"
                value={formData.preferredTerm}
                onChange={handleChange}
                required
                className={`${inputClass} border-gray-300`}
              >
                <option value="">Select term</option>
                <option value="1-3 months">1 to 3 months</option>
                <option value="3-6 months">3 to 6 months</option>
                <option value="6-12 months">6 to 12 months</option>
              </select>
            </div>
            <div>
              <label htmlFor="fundsRequiredDate" className={labelClass}>
                When are Funds Required? *
              </label>
              <input
                id="fundsRequiredDate"
                type="text"
                name="fundsRequiredDate"
                value={formData.fundsRequiredDate}
                onChange={handleChange}
                required
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. by 12 March, or within 2 weeks"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="loanPurpose" className={labelClass}>
                Loan Purpose and Exit Strategy *
              </label>
              <textarea
                id="loanPurpose"
                name="loanPurpose"
                value={formData.loanPurpose}
                onChange={handleChange}
                required
                rows={3}
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. Purchase a property, refinance, site amalgamation, working capital. How will the loan be repaid?"
              />
            </div>
          </div>
        </fieldset>

        {/* 3. Security */}
        <fieldset className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
          <legend className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
              3
            </span>
            Security Details
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="securityOffered" className={labelClass}>
                What security is offered? *
              </label>
              <textarea
                id="securityOffered"
                name="securityOffered"
                value={formData.securityOffered}
                onChange={handleChange}
                required
                rows={2}
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. Residential property, commercial property, plus any additional assets"
              />
            </div>
            <div>
              <label htmlFor="propertyValue" className={labelClass}>
                Estimated Value *
              </label>
              <input
                id="propertyValue"
                type="text"
                name="propertyValue"
                value={formData.propertyValue}
                onChange={handleChange}
                required
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. Agent appraisal of $1.2 million"
              />
            </div>
            <div>
              <label htmlFor="debtOwing" className={labelClass}>
                Any debt owing? To whom? *
              </label>
              <input
                id="debtOwing"
                type="text"
                name="debtOwing"
                value={formData.debtOwing}
                onChange={handleChange}
                required
                className={`${inputClass} border-gray-300`}
                placeholder="e.g. Nil owing, or $200,000 to ANZ"
              />
            </div>
            <div className="md:col-span-2">
              <p className={labelClass}>Property Address(es) (if applicable)</p>
              {formData.propertyAddresses.map((address, idx) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: addresses are positional inputs with no id
                <div key={idx} className="flex items-center mb-2">
                  <label htmlFor={`propertyAddress_${idx}`} className="sr-only">
                    Property address {idx + 1}
                  </label>
                  <input
                    id={`propertyAddress_${idx}`}
                    type="text"
                    name={`propertyAddress_${idx}`}
                    value={address}
                    onChange={(e) => handlePropertyAddressChange(idx, e.target.value)}
                    autoComplete="street-address"
                    className={`${inputClass} border-gray-300`}
                    placeholder={`Property address ${idx + 1}, suburb, state, postcode`}
                  />
                  {formData.propertyAddresses.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemovePropertyAddress(idx)}
                      className="ml-2 px-2 text-2xl leading-none text-red-500 hover:text-red-700"
                      aria-label={`Remove property address ${idx + 1}`}
                    >
                      &times;
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddPropertyAddress}
                className="mt-2 inline-flex items-center px-3 py-2 text-sm font-medium rounded bg-green-100 text-green-700 hover:bg-green-200 transition"
              >
                <Plus className="w-4 h-4 mr-1" aria-hidden="true" />
                Add another property address
              </button>
            </div>
          </div>
        </fieldset>

        {/* Terms */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-xl p-6">
          <label className="flex items-start">
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.agreeToTerms)}
              aria-describedby={errors.agreeToTerms ? 'agreeToTerms-error' : undefined}
              className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">
              I agree to the{' '}
              <Link
                href="/terms-and-conditions"
                className="text-primary-700 hover:text-primary-600 underline"
              >
                Terms and Conditions
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy-policy"
                className="text-primary-700 hover:text-primary-600 underline"
              >
                Privacy Policy
              </Link>{' '}
              *
            </span>
          </label>
          {errors.agreeToTerms && (
            <p id="agreeToTerms-error" className="mt-2 text-sm text-red-600">
              {errors.agreeToTerms}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-xl p-8 text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto inline-flex items-center justify-center px-12 py-4 text-lg font-bold rounded-lg text-white bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Submitting your application...
              </>
            ) : (
              <>
                Submit Application
                <svg
                  className="ml-2 -mr-1 w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </>
            )}
          </button>
          <p className="mt-4 text-sm text-gray-600">
            Sent securely over HTTPS and delivered to our lending team by email.
          </p>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg border">
            <p className="text-xs text-gray-600 leading-relaxed">
              By submitting this application you acknowledge that {AppConfig.name} may conduct
              credit and identity checks and will assess your application against its lending
              criteria. All loans are subject to approval. {AppConfig.name} is not licensed by ASIC
              and lends only for business and investment purposes. This application does not
              constitute financial advice; consider seeking independent financial and legal advice.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
