// Sends a form to the society's inbox. Set VITE_FORM_ENDPOINT in a .env file
// (a Formspree form URL works as-is). Until it is set, the visitor's email app opens
// with the message already written, addressed to the society.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const INBOX = 'gbdasoc@gmail.com';

export const FORM_ERROR = "That didn't send. DM us on Instagram @gbdasoc instead.";

// One "Label: value" line per field, for the email body.
function asEmail(fields) {
  const { form, ...rest } = fields;
  const body = Object.entries(rest).filter(([, v]) => String(v).trim()).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join('\n');
  return `mailto:${INBOX}?subject=${encodeURIComponent(form || 'Website message')}&body=${encodeURIComponent(body)}`;
}

// Returns 'sent' when the form service took it, or 'email' when it opened the email app instead.
export async function sendForm(form, extra = {}) {
  const fields = { ...Object.fromEntries(new FormData(form)), ...extra };
  if (!ENDPOINT) { location.href = asEmail(fields); return 'email'; }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(fields),
  });
  if (!res.ok) throw new Error('Form service returned ' + res.status);
  return 'sent';
}
