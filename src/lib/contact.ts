export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  city: string;
  message: string;
  /** Honeypot — must stay empty. Bots that fill every field get rejected. */
  website: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export type ContactResult =
  | { status: 'sent'; message: string }
  | { status: 'dev'; message: string }
  | { status: 'error'; message: string };

export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/contact.php';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s-]{6,20}$/;

export const LIMITS = { name: 100, phone: 20, email: 150, city: 100, message: 5000 } as const;

export const validateContact = (p: ContactPayload): ContactErrors => {
  const errors: ContactErrors = {};
  const name = p.name.trim();
  const email = p.email.trim();
  const message = p.message.trim();
  const phone = p.phone.trim();

  if (name.length < 2) errors.name = 'Please enter your full name.';
  else if (name.length > LIMITS.name) errors.name = 'Name is too long.';

  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email) || email.length > LIMITS.email) errors.email = 'Please enter a valid email address.';

  if (phone && !PHONE_RE.test(phone)) errors.phone = 'Please enter a valid phone number.';
  if (p.city.trim().length > LIMITS.city) errors.city = 'City / country is too long.';

  if (message.length < 10) errors.message = 'Please share a little more detail (10+ characters).';
  else if (message.length > LIMITS.message) errors.message = 'Message is too long.';

  return errors;
};

const DEV_NOTE =
  'Dev mode: PHP does not run under `vite dev`, so nothing was emailed. The form validated correctly — on cPanel it posts to /contact.php.';

/** POSTs JSON to the contact endpoint and normalizes every outcome. */
export const submitContact = async (payload: ContactPayload): Promise<ContactResult> => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email.trim(),
        city: payload.city.trim(),
        message: payload.message.trim(),
        website: payload.website,
      }),
      signal: controller.signal,
    });

    const isJson = (res.headers.get('content-type') ?? '').includes('application/json');
    if (!isJson) {
      // Typical in `vite dev`: the .php file is served as plain text / 404.
      if (import.meta.env.DEV) return { status: 'dev', message: DEV_NOTE };
      return { status: 'error', message: 'The mail service returned an unexpected response. Please email me directly.' };
    }

    const data = (await res.json()) as { ok?: boolean; message?: string };
    if (res.ok && data.ok) {
      return { status: 'sent', message: data.message ?? 'Thanks! Your message has been received.' };
    }
    return { status: 'error', message: data.message ?? 'Something went wrong. Please try again.' };
  } catch (err) {
    if (import.meta.env.DEV) return { status: 'dev', message: DEV_NOTE };
    const aborted = err instanceof DOMException && err.name === 'AbortError';
    return {
      status: 'error',
      message: aborted ? 'The request timed out. Please try again.' : 'Network error. Please check your connection and try again.',
    };
  } finally {
    window.clearTimeout(timeout);
  }
};
