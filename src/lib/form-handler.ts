import { AppConfig } from '@/utils/AppConfig';

/**
 * Submits site forms to Web3Forms, which relays them by email. The site is a
 * static export with no server, so this is the only delivery path.
 */
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export type FormKind = 'contact' | 'application';

export interface FormSubmitOptions {
  kind: FormKind;
  data: Record<string, unknown>;
  onSuccess?: (result: { success: true; message: string }) => void;
  onError?: (error: string) => void;
}

const successMessages: Record<FormKind, string> = {
  contact: `Thanks for reaching out. We will get back to you ${AppConfig.responseTime}.`,
  application: `Thank you for your application. A lending specialist will contact you ${AppConfig.responseTime}.`,
};

export async function submitForm({ kind, data, onSuccess, onError }: FormSubmitOptions) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || AppConfig.web3formsKey;

  const subject =
    kind === 'contact'
      ? `New Contact Message - ${data.name || data.email || 'Website'}`
      : `New Loan Application - ${data.firstName || ''} ${data.lastName || ''}`.trim();

  const payload: Record<string, unknown> = {
    access_key: accessKey,
    from_name: `${AppConfig.name} Website`,
    subject,
    page: typeof window !== 'undefined' ? window.location.href : undefined,
    botcheck: '',
    ...data,
  };

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok || !result?.success) {
      throw new Error(
        result?.message || 'Submission failed. Please try again or email us directly.'
      );
    }
    const message = successMessages[kind];
    onSuccess?.({ success: true, message });
    return { success: true as const, message };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : 'Network error. Please try again or email us directly.';
    onError?.(message);
    throw error;
  }
}
