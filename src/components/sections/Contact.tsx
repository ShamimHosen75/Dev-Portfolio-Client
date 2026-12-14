import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, Loader2, Mail, Send } from 'lucide-react';
import { mailtoHref, site, whatsappHref } from '../../data/site';
import { useToast } from '../../context/ToastContext';
import { LIMITS, submitContact, validateContact, type ContactErrors, type ContactPayload } from '../../lib/contact';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../ui/BrandIcons';
import { PulseDot } from '../ui/PulseDot';
import { SectionHeading } from '../ui/SectionHeading';

const emptyForm: ContactPayload = { name: '', phone: '', email: '', city: '', message: '', website: '' };

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
};

const Field = ({ id, label, error, children }: FieldProps) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="sr-only">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} className="text-xs text-rose-400 pl-1">
        {error}
      </p>
    )}
  </div>
);

export const Contact = () => {
  const { showToast } = useToast();
  const uid = useId();
  const [form, setForm] = useState<ContactPayload>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const fieldId = (name: keyof ContactPayload) => `${uid}-${name}`;

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof ContactPayload;
    setForm((f) => ({ ...f, [name]: e.target.value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const a11y = (name: keyof ContactPayload) => ({
    id: fieldId(name),
    name,
    value: form[name],
    onChange,
    disabled: submitting,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${fieldId(name)}-error` : undefined,
  });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const found = validateContact(form);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof ContactPayload)[])[0];
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      showToast('Check the form', found[firstInvalid] ?? 'Please fix the highlighted fields.', 'error');
      return;
    }

    setSubmitting(true);
    const result = await submitContact(form);
    setSubmitting(false);

    if (result.status === 'error') {
      showToast('Message not sent', result.message, 'error');
      return;
    }
    const first = form.name.trim().split(/\s+/)[0] || 'friend';
    if (result.status === 'dev') showToast('Dev preview', result.message);
    else showToast('Message Sent', `Thank you, ${first}! ${result.message}`, 'success');
    setForm(emptyForm);
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="site-container space-y-12">
        <SectionHeading
          eyebrow="LET'S TALK"
          title="Have something in mind?"
          description="Share a little about what you're building. I'd be glad to hear about it."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <Reveal className="lg:col-span-5 min-w-0 glass-card rounded-2xl p-7 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-primary">Let&apos;s make something useful.</h3>
              <p className="text-sm text-secondary leading-relaxed">
                Available to discuss full stack web applications and desktop software projects.
              </p>
            </div>

            <div className="p-4 rounded-xl pill-neutral flex items-center gap-3">
              <PulseDot size="md" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-primary">Open to project conversations</p>
                <p className="text-xs text-muted">Web and desktop software</p>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover rounded-xl p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg pill-neutral flex items-center justify-center text-accent">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-primary">WhatsApp</span>
                    <span className="block text-xs text-muted">{site.whatsappDisplay}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </a>

              <a href={mailtoHref} className="glass-card glass-card-hover rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg pill-neutral flex items-center justify-center text-accent">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-primary">Email Directly</span>
                    <span className="block text-xs text-muted">{site.email}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-accent" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 min-w-0 glass-card rounded-2xl p-7">
            <form onSubmit={onSubmit} noValidate className="space-y-4" aria-busy={submitting} aria-label="Contact form">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field id={fieldId('name')} label="Full name (required)" error={errors.name}>
                  <input
                    {...a11y('name')}
                    type="text"
                    required
                    autoComplete="name"
                    maxLength={LIMITS.name}
                    placeholder="Your full name"
                    className="w-full px-4 py-3.5 rounded-xl text-sm form-field"
                  />
                </Field>
                <Field id={fieldId('phone')} label="Phone (optional)" error={errors.phone}>
                  <input
                    {...a11y('phone')}
                    type="tel"
                    autoComplete="tel"
                    maxLength={LIMITS.phone}
                    placeholder={site.phonePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl text-sm form-field"
                  />
                </Field>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <Field id={fieldId('email')} label="Email (required)" error={errors.email}>
                  <input
                    {...a11y('email')}
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={LIMITS.email}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3.5 rounded-xl text-sm form-field"
                  />
                </Field>
                <Field id={fieldId('city')} label="City and country (optional)" error={errors.city}>
                  <input
                    {...a11y('city')}
                    type="text"
                    autoComplete="address-level2"
                    maxLength={LIMITS.city}
                    placeholder={`City, Country (e.g., ${site.location})`}
                    className="w-full px-4 py-3.5 rounded-xl text-sm form-field"
                  />
                </Field>
              </div>

              <Field id={fieldId('message')} label="Message (required)" error={errors.message}>
                <textarea
                  {...a11y('message')}
                  rows={5}
                  required
                  maxLength={LIMITS.message}
                  placeholder="Tell me about your web or desktop software project..."
                  className="w-full px-4 py-3.5 rounded-xl text-sm form-field resize-none"
                />
              </Field>

              {/* Honeypot: hidden from people and assistive tech; bots tend to fill it */}
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor={fieldId('website')}>Website</label>
                <input
                  id={fieldId('website')}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={onChange}
                />
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold btn-accent"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
