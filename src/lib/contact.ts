export type ContactField = 'name' | 'email' | 'subject' | 'message';
export type ContactMessage = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS: Record<ContactField, number> = { name: 100, email: 254, subject: 150, message: 5000 };
const MIN_MESSAGE = 10;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const contactFields = Object.keys(CONTACT_LIMITS) as ContactField[];

/** Shared by the form and the API route, so both sides apply the same rules. */
export function parseContact(input: unknown): { message: ContactMessage; errors: ContactErrors } {
  const source = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const read = (field: ContactField) => {
    const value = source[field];
    const text = typeof value === 'string' ? value.trim() : '';
    // Line breaks in single-line fields could be used to inject email headers.
    return field === 'message' ? text : text.replace(/[\r\n]+/g, ' ');
  };
  const message: ContactMessage = {
    name: read('name'),
    email: read('email'),
    subject: read('subject'),
    message: read('message'),
  };

  const errors: ContactErrors = {};
  if (!message.name) errors.name = 'Enter your name.';
  if (!EMAIL.test(message.email)) errors.email = 'Enter an email address like name@example.com.';
  if (!message.subject) errors.subject = 'Enter a subject.';
  if (message.message.length < MIN_MESSAGE) errors.message = `Write at least ${MIN_MESSAGE} characters.`;
  for (const field of contactFields) {
    if (message[field].length > CONTACT_LIMITS[field]) errors[field] = `Keep this under ${CONTACT_LIMITS[field]} characters.`;
  }
  return { message, errors };
}
