/**
 * Talks to the PHP backend in /api (Hostinger). On hosts without PHP
 * (Netlify preview) every call resolves to { ok:false } and callers fall
 * back to WhatsApp / email so visitors are never stranded.
 */

export type FormType = 'contact' | 'careers' | 'newsletter' | 'tourism' | 'quote' | 'partnership';

export interface SubmitResult {
  ok: boolean;
  ref?: string;
  error?: string;
}

const formStartedAt: Record<string, number> = {};

export function markFormStart(key: string) {
  if (!formStartedAt[key]) formStartedAt[key] = Date.now();
}

async function postJson(url: string, body: unknown, timeoutMs = 8000): Promise<any | null> {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    });
    clearTimeout(t);
    if (!res.ok && res.status !== 422) return null;
    return await res.json().catch(() => null);
  } catch {
    return null;
  }
}

export async function submitForm(
  type: FormType,
  fields: Record<string, string>,
  opts: { source?: string; honeypot?: string } = {},
): Promise<SubmitResult> {
  const startedAt = formStartedAt[type] ?? Date.now();
  const data = await postJson('/api/submit.php', {
    type,
    fields,
    source: opts.source ?? (typeof window !== 'undefined' ? window.location.pathname : ''),
    startedAt,
    website: opts.honeypot ?? '',
  });
  delete formStartedAt[type];
  if (data?.ok) return { ok: true, ref: data.ref };
  return { ok: false, error: data?.error ?? 'Could not reach the server. Please try WhatsApp instead.' };
}

/** Fire-and-forget save (tourism booking bar still opens WhatsApp immediately). */
export function submitFormQuiet(type: FormType, fields: Record<string, string>) {
  void submitForm(type, fields).catch(() => undefined);
}

export interface ChatMessageLite {
  role: 'bot' | 'user';
  text: string;
}

export function extractContacts(messages: ChatMessageLite[]) {
  const userText = messages.filter((m) => m.role === 'user').map((m) => m.text).join(' ');
  const email = userText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/)?.[0] ?? '';
  const phoneMatch = userText.match(/\+?\d[\d\s()\-]{7,}\d/);
  const phone = phoneMatch && (phoneMatch[0].match(/\d/g) ?? []).length >= 9 ? phoneMatch[0].trim() : '';
  return { name: '', email: email.toLowerCase(), phone };
}

/** Save a Dresbot transcript. Called debounced from the chat component. */
export function saveChat(
  sessionId: string,
  messages: ChatMessageLite[],
  contactOverride?: { name?: string; email?: string; phone?: string },
) {
  if (!sessionId || messages.length === 0) return;
  const extracted = extractContacts(messages);
  const contact = {
    name: contactOverride?.name || extracted.name,
    email: (contactOverride?.email || extracted.email).toLowerCase(),
    phone: contactOverride?.phone || extracted.phone,
  };
  const body = {
    sessionId,
    page: typeof window !== 'undefined' ? window.location.pathname : '',
    messages,
    contact,
  };
  // sendBeacon survives page close; fetch fallback for older browsers.
  try {
    const blob = new Blob([JSON.stringify(body)], { type: 'application/json' });
    if (navigator.sendBeacon?.('/api/chat.php', blob)) return;
  } catch {
    /* fall through */
  }
  void postJson('/api/chat.php', body, 5000);
}
