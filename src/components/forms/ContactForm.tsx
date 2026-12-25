'use client';

import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const emptyForm = { name: '', email: '', phone: '', message: '' };

const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-teal-500 focus:ring-2 focus:ring-teal-500';

export default function ContactForm() {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    try {
      const { submitForm } = await import('@/lib/form-handler');
      await submitForm({
        kind: 'contact',
        data: formData,
        onSuccess: (result) => {
          setStatus({ type: 'success', message: result.message });
          setFormData(emptyForm);
        },
        onError: (message) => setStatus({ type: 'error', message }),
      });
    } catch {
      // Error state already set by onError.
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 sm:p-8">
      {status.type && (
        <output
          className={`mb-6 flex items-center gap-3 rounded-lg border p-4 ${
            status.type === 'success'
              ? 'bg-green-50 border-green-200 text-green-800'
              : 'bg-red-50 border-red-200 text-red-800'
          }`}
        >
          {status.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
          )}
          <p className="font-medium">{status.message}</p>
        </output>
      )}

      <form onSubmit={onSubmit} className="space-y-5">
        <input
          type="text"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            required
            autoComplete="name"
            className={inputClass}
            placeholder="Your name"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              required
              autoComplete="email"
              className={inputClass}
              placeholder="you@email.com"
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-2">
              Phone
            </label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={onChange}
              autoComplete="tel"
              className={inputClass}
              placeholder="04XX XXX XXX"
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-2">
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={onChange}
            required
            rows={5}
            className={inputClass}
            placeholder="How can we help?"
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-lg bg-primary-700 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-primary-800 disabled:opacity-50"
        >
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </button>
        <p className="text-xs text-gray-500">
          Sent securely over HTTPS and delivered to our team by email.
        </p>
      </form>
    </div>
  );
}
