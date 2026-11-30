/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Takes a callback request from the landing page — a name and a phone number,
 * nothing more — and sends it on with Mailjet. Nothing is stored; the email is
 * the record.
 *
 * Required environment variables (set them as encrypted secrets on the Pages
 * project, never in this file):
 *   MAILJET_API_KEY     Mailjet public key
 *   MAILJET_SECRET_KEY  Mailjet private key
 *   CONTACT_TO          where submissions land, e.g. info@enverde.md
 *   CONTACT_FROM        a sender address validated in the Mailjet account
 * Optional:
 *   CONTACT_FROM_NAME   defaults to "Enverde"
 */

const LIMITS = { name: 120, contact: 40 };

// Consent (Law 195/2024, art. 7(1)): the request is only accepted with an
// explicit, ticked consent, and the proof travels with the record — the email.
const POLICY_VERSION = '2026-10';
const CONSENT_KEYS = ['callback.v1'];

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const clean = (value, max) =>
  typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: 'invalid_json' });
  }

  // No ticked consent, no processing. Checked before anything else.
  const consent = data.consent && typeof data.consent === 'object' ? data.consent : null;
  if (!consent || consent.given !== true || consent.version !== POLICY_VERSION
      || !CONSENT_KEYS.includes(consent.key)) {
    return json(400, { error: 'consent_required' });
  }

  // Bots fill every field they can see. This one is off-screen, so anything
  // in it means the submission is not a person.
  if (clean(data.company, 200)) return json(200, { ok: true });

  const name    = clean(data.name, LIMITS.name);
  const contact = clean(data.contact, LIMITS.contact);
  const lang    = ['ro', 'ru', 'en'].includes(data.lang) ? data.lang : 'ro';

  if (!name || !contact) return json(400, { error: 'missing_fields' });

  const missing = ['MAILJET_API_KEY', 'MAILJET_SECRET_KEY', 'CONTACT_TO', 'CONTACT_FROM']
    .filter(key => !env[key]);
  if (missing.length) {
    console.error('contact: missing configuration:', missing.join(', '));
    return json(500, { error: 'not_configured' });
  }

  const ip      = request.headers.get('CF-Connecting-IP') || '—';
  const country = request.cf?.country || '—';
  const ua      = (request.headers.get('User-Agent') || '—').slice(0, 300);
  const receivedAt = new Date().toISOString();
  const consentText = clean(consent.text, 600) || '—';
  const consentAt   = clean(consent.at, 40) || '—';
  const replyTo = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact) ? contact : null;

  const text = [
    'Cerere de apel invers de pe enverde.md',
    '',
    `Nume:    ${name}`,
    `Telefon: ${contact}`,
    '',
    '—',
    `Limba paginii: ${lang}`,
    `IP: ${ip} · Țara: ${country}`,
    `Primit: ${receivedAt}`,
    '',
    'Consimțământ (Legea 195/2024, art. 7 alin. (1))',
    `Dat: da · cheie ${consent.key} · versiunea politicii ${POLICY_VERSION}`,
    `Momentul trimiterii cu acord (client): ${consentAt}`,
    `Momentul înregistrării (server): ${receivedAt}`,
    `Text acceptat: ${consentText}`,
    `User-Agent: ${ua}`,
  ].join('\n');

  const payload = {
    Messages: [{
      From: { Email: env.CONTACT_FROM, Name: env.CONTACT_FROM_NAME || 'Enverde' },
      To: [{ Email: env.CONTACT_TO }],
      Subject: `Apel invers — ${name} · ${contact}`,
      TextPart: text,
      ...(replyTo ? { ReplyTo: { Email: replyTo, Name: name } } : {}),
    }],
  };

  let res;
  try {
    res = await fetch('https://api.mailjet.com/v3.1/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Basic ' + btoa(`${env.MAILJET_API_KEY}:${env.MAILJET_SECRET_KEY}`),
      },
      body: JSON.stringify(payload),
    });
  } catch (err) {
    console.error('contact: mailjet unreachable:', err);
    return json(502, { error: 'send_failed' });
  }

  if (!res.ok) {
    // Body may carry the reason (unvalidated sender, bad key). Log, don't leak.
    console.error('contact: mailjet rejected', res.status, await res.text().catch(() => ''));
    return json(502, { error: 'send_failed' });
  }

  return json(200, { ok: true });
}

// Pages answers any other method on this route with 405 on its own; declaring
// GET here just makes the intent explicit for anyone who opens the URL.
export const onRequestGet = () => json(405, { error: 'method_not_allowed' });
