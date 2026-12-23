'use client';

import { LoaderCircle } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { site } from '@/data/site';
import { CONTACT_LIMITS, contactFields, parseContact, type ContactErrors, type ContactField } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'not-connected' | 'too-many';

const labels: Record<ContactField, string> = { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' };
const autoComplete: Partial<Record<ContactField, string>> = { name: 'name', email: 'email' };

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const { errors: found } = parseContact(values);
    setErrors(found);
    const firstInvalid = contactFields.find((field) => found[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name=${firstInvalid}]`)?.focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, elapsed: Date.now() - openedAt.current }),
      });
      if (response.ok) {
        form.reset();
        setStatus('sent');
      } else {
        setStatus(response.status === 503 ? 'not-connected' : response.status === 429 ? 'too-many' : 'failed');
      }
    } catch {
      setStatus('failed');
    }
  };

  const clearError = (field: ContactField) => {
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {contactFields.map((field) => {
        const shared = {
          id: `contact-${field}`,
          name: field,
          required: true,
          maxLength: CONTACT_LIMITS[field],
          autoComplete: autoComplete[field],
          'aria-invalid': Boolean(errors[field]),
          'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
          onChange: () => clearError(field),
          className:
            'w-full rounded-xl border border-ink/45 bg-field px-4 py-3 text-ink transition-colors hover:border-ink/70 focus:border-accent aria-invalid:border-alert',
        };
        return (
          <div key={field} className={field === 'name' || field === 'email' ? '' : 'sm:col-span-2'}>
            <label htmlFor={shared.id} className="mb-2 block font-semibold">{labels[field]}</label>
            {field === 'message' ? <textarea rows={6} {...shared} /> : <input type={field === 'email' ? 'email' : 'text'} {...shared} />}
            {errors[field] && <p id={`contact-${field}-error`} className="mt-1.5 text-alert">{errors[field]}</p>}
          </div>
        );
      })}

      {/* Bots fill this in. People never see it. */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>Topic code<input type="text" name="topic_code" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={status === 'sending'} className="button button-solid disabled:opacity-70">
          {status === 'sending' && <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />}
          {status === 'sending' ? 'Sending' : 'Send message'}
        </button>
        <div role="status" className="min-w-0 flex-1 basis-60">
          {status === 'sent' && <p className="font-medium">Message sent. I will reply to the address you gave.</p>}
          {status === 'too-many' && <p className="text-alert">That is a lot of messages in a short time. Wait ten minutes, then send it again.</p>}
          {status === 'failed' && <p className="text-alert">The message did not go through, and your text is still here. Check your connection and send it again.</p>}
          {status === 'not-connected' && (
            <p className="text-alert">
              This form is not connected to an inbox yet, so nothing was sent. Your text is still here. You can reach me on{' '}
              <a href={site.github} className="underline underline-offset-4">GitHub</a>.
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
