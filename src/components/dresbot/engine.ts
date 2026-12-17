import { COMPANY, SERVICES, SOCIALS, type Service } from '../../data/content';
import { REGIONS } from '../../data/destinations';
import { JOBS } from '../../data/jobs';
import { POSTS } from '../../data/blog';

/**
 * Dresbot knowledge engine.
 *
 * A deterministic, in-browser assistant: it understands questions about
 * Dresberg's real services, destinations, prices, booking, careers and
 * contact details, remembers context (last topic / booking details) across
 * turns, and runs a small slot-filling booking flow. It never invents
 * figures — anything not in the site data routes to the team on WhatsApp.
 */

export interface BotLink {
  label: string;
  href?: string; // internal route or external URL
  external?: boolean;
}

export interface BotReply {
  text: string;
  links?: BotLink[];
  quick?: string[];
}

export interface Booking {
  destination?: string;
  month?: string;
  travellers?: string;
  stage: 0 | 1 | 2 | 3; // 0 idle, then asks destination -> month -> travellers
}

export interface Lead {
  name: string;
  email: string;
  /** 0 none, 1 awaiting name, 2 awaiting email, 3 captured */
  stage: 0 | 1 | 2 | 3;
  purpose: string;
}

export interface Session {
  turns: number;
  greeted: boolean;
  lastTopic: string | null;
  lastDestination: string | null;
  booking: Booking;
  lead: Lead;
}

export const freshSession = (): Session => ({
  lastTopic: null,
  lastDestination: null,
  greeted: false,
  booking: { stage: 0 },
  turns: 0,
  lead: { name: '', email: '', stage: 0, purpose: '' },
});

const wa = (msg: string) => `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;

/* ------------------------------------------------------------------ data */

interface Destination {
  name: string;
  region: string;
  days: string;
  blurb: string;
  aliases: string[];
  bestFor: string;
}

// Extra search terms visitors use for each place (country, city, landmark).
// The destination list itself comes from src/data/destinations.ts so the
// Tourism page and Dresbot always name the same places.
const DEST_ALIASES: Record<string, string[]> = {
  Abuja: ['abuja', 'fct', 'federal capital territory'],
  Lagos: ['lagos', 'eko'],
  Calabar: ['calabar', 'cross river'],
  Kenya: ['kenya', 'masai mara', 'mara', 'nairobi', 'safari kenya'],
  Zanzibar: ['zanzibar', 'tanzania', 'stone town'],
  Egypt: ['egypt', 'cairo', 'giza', 'nile', 'pyramids'],
  'Cape Town': ['cape town', 'capetown', 'south africa'],
  Morocco: ['morocco', 'marrakech', 'marrakesh', 'casablanca', 'sahara'],
  Paris: ['paris', 'france'],
  London: ['london', 'united kingdom', 'uk', 'england', 'britain'],
  Rome: ['rome', 'italy'],
  Greece: ['greece', 'athens', 'santorini'],
  'Türkiye': ['turkiye', 't rkiye', 'türkiye', 'turkey', 'istanbul', 'cappadocia'],
  Tokyo: ['tokyo', 'japan'],
  Singapore: ['singapore'],
  China: ['china', 'beijing', 'great wall', 'shanghai'],
  Dubai: ['dubai', 'uae', 'emirates'],
  'New York City': ['new york', 'new york city', 'nyc', 'manhattan'],
  Toronto: ['toronto', 'niagara'],
  'Cancún': ['cancun', 'mexico', 'yucatan'],
  'Rio de Janeiro': ['rio de janeiro', 'rio', 'brazil'],
  'Buenos Aires': ['buenos aires', 'argentina'],
  Cusco: ['cusco', 'cuzco', 'peru', 'machu picchu'],
  Sydney: ['sydney'],
  Melbourne: ['melbourne'],
  Auckland: ['auckland', 'new zealand'],
};

const REGION_BEST_FOR: Record<string, string> = {
  nigeria: 'culture, food and discovering Nigeria as a destination in its own right',
  africa: 'safari, beaches and ancient history',
  europe: 'city breaks, culture and rail-smooth weekends',
  asia: 'food, skylines and temple calm',
  'north-america': 'big-city energy and family trips',
  'south-america': 'rhythm, rainforest and lost cities',
  oceania: 'harbour cities and reef-blue water',
};

// Places whose best use doesn't match the region default.
const DEST_BEST_FOR: Record<string, string> = {
  Zanzibar: 'beach escapes and honeymoons',
  'Cape Town': 'city-and-sea breaks with great food',
  Morocco: 'colourful cities, culture and desert nights',
  Dubai: 'shopping, skyline city breaks and family trips',
  China: 'history, food and epic landscapes',
  Singapore: 'food and skyline breaks',
  Cancún: 'beach escapes and family trips',
  'New York City': 'big-city energy and family trips',
};

export const DESTINATIONS: Destination[] = REGIONS.flatMap((r) =>
  r.destinations.map((d) => ({
    name: d.name,
    region: d.place,
    days: d.days,
    blurb: d.blurb,
    aliases: [norm(d.name), norm(d.place), ...(DEST_ALIASES[d.name] ?? [])],
    bestFor: DEST_BEST_FOR[d.name] ?? REGION_BEST_FOR[r.id] ?? 'a tailor-made journey',
  })),
);

// Chips for booking prompts — all 26 destinations would flood the chat.
const QUICK_DESTS = ['Abuja', 'Lagos', 'Calabar', 'Kenya', 'Cape Town', 'Paris', 'London', 'Dubai', 'Tokyo', 'New York City', 'Sydney'];

const SERVICE_KEYWORDS: Record<string, string[]> = {
  travel: ['visa', 'travel', 'tourism', 'mobility', 'passport', 'study abroad', 'abroad', 'residency', 'citizenship', 'destination management', 'corporate travel', 'flight', 'relocat', 'work abroad', 'live abroad', 'move abroad', 'trip', 'holiday', 'tour', 'hotel', 'schengen', 'japa'],
  ecommerce: ['ecommerce', 'e-commerce', 'e commerce', 'shop', 'marketplace', 'online store', 'sell online', 'digital markets', 'digital market', 'online shopping', 'grocery', 'groceries', 'smart retail'],
  agribusiness: ['agribusiness', 'agriculture', 'farming', 'farm', 'food processing', 'livestock', 'crop', 'yam', 'catfish', 'chicken', 'poultry', 'maize', 'groundnut'],
  realestate: ['real estate', 'property', 'house', 'housing', 'land', 'apartment', 'rent'],
  ict: ['ict', 'it services', 'software', 'technology', 'tech', 'app', 'website', 'digital transformation', 'innovation hub', 'innovation', 'dlie', 'crm'],
  learning: ['learning', 'training', 'course', 'education program', 'professional development', 'class', 'coaching', 'edu-tourism', 'edu tourism', 'exchange program', 'summer school', 'leadership development'],
  trade: ['trade', 'logistics', 'import', 'export', 'procurement', 'shipping', 'cargo', 'supply chain', 'freight'],
};

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

export const JOB_TITLES = [
  'Business Development Manager',
  'Travel Consultant',
  'Education Program Coordinator',
  'Frontend Developer',
  'Operations Assistant',
  'Marketing Specialist',
];

const QUICK_MAIN = ['What services do you offer?', 'I need visa help', 'Plan a trip', 'How much does booking cost?', 'Talk to a human', 'Leave my details'];

/* --------------------------------------------------------------- helpers */

function norm(s: string) {
  return s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9₦\s']/g, ' ').replace(/\s+/g, ' ').trim();
}

const has = (t: string, ...words: string[]) => words.some((w) => t.includes(w));

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Start of a word — lets stem keywords ("relocat") match but stops "shop" firing on "workshop". */
const startsWord = (t: string, kw: string) => new RegExp(`(^|[^a-z0-9])${escapeRe(kw.trim())}`).test(t);

/** Whole words only — for destination aliases, so "rio" never fires on "period". */
const mentionsWord = (t: string, kw: string) =>
  new RegExp(`(^|[^a-z0-9])${escapeRe(kw.trim())}([^a-z0-9]|$)`).test(t);

function findDestination(t: string): Destination | null {
  // longest alias wins so "new york" beats "york"-style shorter overlaps
  let best: Destination | null = null;
  let bestLen = 0;
  for (const d of DESTINATIONS) {
    for (const a of d.aliases) {
      if (a.length > bestLen && mentionsWord(t, a)) {
        best = d;
        bestLen = a.length;
      }
    }
  }
  return best;
}

function findService(t: string): Service | null {
  // longest keyword match wins so "study abroad" beats generic words
  let best: Service | null = null;
  let bestLen = 0;
  for (const s of SERVICES) {
    for (const kw of SERVICE_KEYWORDS[s.id] ?? []) {
      if (kw.length > bestLen && startsWord(t, kw)) {
        best = s;
        bestLen = kw.length;
      }
    }
    const title = norm(s.title);
    if (mentionsWord(t, title) && title.length > bestLen) {
      best = s;
      bestLen = title.length;
    }
  }
  return best;
}

function serviceById(id: string): Service {
  return SERVICES.find((s) => s.id === id) ?? SERVICES[0];
}

const serviceLinks = (s: Service): BotLink[] => [
  { label: `See ${s.title.split('&')[0].split(',')[0].trim()} details`, href: s.id === 'travel' ? '/tourism' : `/services#${s.id}` },
  { label: 'Chat on WhatsApp', href: wa(`Hello Dresberg, I'm interested in ${s.title}. Please share more information.`), external: true },
];

function destinationReply(d: Destination): BotReply {
  return {
    text:
      `${d.name} (${d.region}) — a tailor-made trip of ${d.days}. ${d.blurb}\n\n` +
      `Great for ${d.bestFor}. Every itinerary is tailor-made: we handle visas, flights and stays together, and nothing is confirmed until we've agreed your dates and price.`,
    links: [
      { label: `Book ${d.name} trip`, href: wa(`Hello Dresberg, I'd like to book a trip to ${d.name} (${d.region}). Please share the itinerary and price.`) },
      { label: 'See tourism page', href: '/tourism' },
    ],
    quick: ['Plan this trip', 'What does it cost?', 'Other destinations'],
  };
}

function destinationListReply(): BotReply {
  const lines = REGIONS.map(
    (r) => `• ${r.name} — ${r.destinations.map((d) => (d.place === d.name ? d.name : `${d.name} (${d.place})`)).join(', ')}`,
  ).join('\n');
  return {
    text:
      `We plan tailor-made journeys to ${DESTINATIONS.length} destinations across ${REGIONS.length} regions:\n${lines}\n\n` +
      `We also arrange Cruise Ship Trips on request — ask me about cruises for details.\n\n` +
      `Every trip is built around your dates and budget — we handle the visa, flights and stays as one joined-up plan. Which one catches your eye?`,
    links: [{ label: 'Open Tourism page', href: '/tourism' }],
    quick: ['Plan a trip', 'Cruise ship trips', 'Abuja', 'Paris', 'Tokyo'],
  };
}

function cruiseReply(): BotReply {
  return {
    text:
      `Cruise Ship Trips 🚢\nReady to explore the world by sea? Enjoy exciting cruise ship experiences tailored to your travel preferences.\n\n` +
      `Cruise ship trips are available upon request. For enquiries, reservations and further information, please contact us through any of our official communication channels.`,
    links: [
      { label: 'Enquire on WhatsApp', href: wa("Hello Dresberg, I'd like to enquire about cruise ship trips."), external: true },
      { label: 'Email the team', href: `mailto:${COMPANY.email}` },
      { label: 'Open Tourism page', href: '/tourism' },
    ],
    quick: ['Talk to a human', 'Plan a trip'],
  };
}

/* ------------------------------------------------------------ main brain */

export function welcomeReply(name?: string): BotReply {
  return {
    text:
      `Hello${name ? `, ${String(name).trim().split(' ')[0]}` : ''}! 👋 I'm Dresbot, Dresberg's assistant. I can answer questions about our services, visas and study abroad, tourism trips and prices, careers, and how to reach the team.\n\n` +
      `Try asking, for example: “Do you help with UK visas?”, “Show me safari destinations”, or tap a topic below.`,
    quick: [...QUICK_MAIN],
  };
}

function bookingQuestions(session: Session): BotReply | null {
  const b = session.booking;
  if (b.stage === 1) {
    return {
      text: 'Wonderful — let’s plan it. Which destination are you dreaming of?',
      quick: QUICK_DESTS,
    };
  }
  if (b.stage === 2) {
    const d = b.destination ?? 'your trip';
    return { text: `Great choice — ${d}. Roughly when would you like to travel? (a month is plenty)`, quick: ['June', 'July', 'August', 'December', 'Flexible'] };
  }
  if (b.stage === 3) {
    return { text: `Perfect. And how many travellers is this for?`, quick: ['Just me', '2 travellers', '3–5 travellers', '6+ travellers'] };
  }
  return null;
}

const reply = (r: BotReply): BotReply => r;

const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

export const extractEmail = (raw: string): string => raw.match(EMAIL_RE)?.[0].toLowerCase() ?? '';

const NAME_STOP = new Set(['back', 'later', 'please', 'when', 'tomorrow', 'today', 'at', 'on', 'now', 'me', 'us', 'a', 'an', 'the', 'it', 'again']);

export function cleanName(raw: string): string {
  let n = raw.trim().replace(/[.!?,;]+$/g, '');
  n = n.replace(/^(my name is|i am|i'm|this is|it's|call me|name is)\s+/i, '');
  n = n.replace(/\s+(please|thank you|thanks)$/i, '');
  n = n.replace(/[^A-Za-z .'-]/g, ' ').replace(/\s+/g, ' ').trim();
  const words = n.split(' ').filter((w) => w.length > 0);
  if (words.length === 0 || NAME_STOP.has(words[0].toLowerCase())) return '';
  return words
    .map((w) => (w.length > 1 && /[A-Z]/.test(w.slice(1)) ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()))
    .join(' ')
    .slice(0, 60);
}

const firstName = (name: string) => name.split(' ')[0] || name;

function leadComplete(session: Session, context?: string): BotReply {
  session.lead.stage = 3;
  const name = session.lead.name;
  const email = session.lead.email;
  const purpose = session.lead.purpose || 'your enquiry';
  return reply({
    text:
      `Thank you${name ? `, ${firstName(name)}` : ''}! ✅ I've saved your details${email ? ` (${email})` : ''} on ${purpose}, and the Dresberg team can now reply to you directly from your inbox — no need to repeat yourself.

` +
      (context ? `${context}\n\n` : '') +
      `For an instant reply, you can also continue on WhatsApp — I've put your name and email in the message so the team has them straight away.`,
    links: [
      { label: 'Continue on WhatsApp', href: wa(`Hello Dresberg, I'm ${name || 'reaching out'}${email ? ` (${email})` : ''}. I'm following up on ${purpose}.`) },
      { label: 'Contact page', href: '/contact' },
    ],
    quick: QUICK_MAIN,
  });
}

export function leadAskName(session: Session, purpose: string, context?: string): BotReply {
  session.lead.stage = 1;
  session.lead.purpose = purpose;
  return reply({
    text: `${context ? `${context}\n\n` : ''}I can take your details right here so the team can reply to you directly — what's your name? Just type it, or say "skip".`,
    quick: ['Skip for now'],
  });
}

export function leadAskEmail(session: Session, context?: string): BotReply {
  session.lead.stage = 2;
  return reply({
    text: `${context ? `${context}\n\n` : ''}Nice to meet you, ${firstName(session.lead.name)}! What's the best email address for a reply? (e.g. you@example.com) — or type "skip" and we'll just use this chat.`,
    quick: ['Skip for now'],
  });
}

function leadAnswer(session: Session, rawInput: string, t: string): BotReply | null {
  const atStartGate = session.lead.purpose === 'starting your chat';
  if (!atStartGate && has(t, 'plan a trip', 'what services', 'visa help', 'how much', 'talk to a human', 'study abroad')) {
    session.lead.stage = 0;
    return null;
  }
  if (has(t, 'skip', 'cancel', 'no thanks', 'never mind', 'not now', 'later')) {
    session.lead.stage = 0;
    return reply({
      text: 'No problem at all — nothing is saved unless you share it. You can also reach us any time via WhatsApp or the Contact page, and I am still here if you have questions.',
      links: [{ label: 'WhatsApp the team', href: wa('Hello Dresberg, I have a question.') }],
      quick: QUICK_MAIN,
    });
  }
  if (!atStartGate && t.includes('?')) {
    // Visitor asked a question instead of sharing details — answer it.
    session.lead.stage = 0;
    return null;
  }
  if (session.lead.stage === 1) {
    const name = cleanName(rawInput);
    if (!name || name.split(' ').length > 4) {
      return reply({ text: 'I did not quite catch that — please type your name (first name is enough), or type "skip".', quick: ['Skip for now'] });
    }
    session.lead.name = name;
    const em = extractEmail(rawInput);
    if (em) session.lead.email = em;
    if (session.lead.email) return leadComplete(session);
    return leadAskEmail(session);
  }
  if (session.lead.stage === 2) {
    const em = extractEmail(rawInput);
    if (!em) {
      return reply({ text: 'That does not look like a complete email address — please type it like you@example.com, or type "skip".', quick: ['Skip for now'] });
    }
    session.lead.email = em;
    return leadComplete(session);
  }
  return null;
}

function startLead(session: Session, purpose: string, context?: string): BotReply | null {
  if (session.lead.name && session.lead.email) {
    session.lead.purpose = purpose;
    return leadComplete(session, context);
  }
  if (session.lead.name) return leadAskEmail(session, context);
  return leadAskName(session, purpose, context);
}

function bookingComplete(session: Session): BotReply {
  const b = session.booking;
  const summary = `${b.destination ?? 'a Dresberg trip'} in ${b.month ?? 'a flexible month'} for ${b.travellers ?? 'some travellers'}`;
  session.booking = { stage: 0 };
  const summaryText =
    `Here’s your trip summary so far:\n• Destination: ${b.destination}\n• When: ${b.month}\n• Travellers: ${b.travellers}\n\n` +
    `Tap below and our travel consultant will pick it up from here with an itinerary and price. Prefer to talk first? The ₦20,000 consultation covers shaping the whole journey with you.`;
  const lead = startLead(session, `my trip (${summary})`, summaryText);
  if (lead) return lead;
  return {
    text: summaryText,
    links: [
      { label: 'Send to travel consultant', href: wa(`Hello Dresberg, I'd like to book ${summary}. Please share the itinerary and price.`) },
      { label: `Book ₦20,000 consultation`, href: COMPANY.selar },
    ],
    quick: ['What services do you offer?', 'Talk to a human'],
  };
}

export function respond(session: Session, rawInput: string): BotReply {
  const t = norm(rawInput);
  const reply = (r: BotReply) => r;
  session.turns += 1;

  /* lead capture in progress (name -> email) takes priority */
  if (session.lead.stage === 1 || session.lead.stage === 2) {
    const leadReply = leadAnswer(session, rawInput, t);
    if (leadReply) return reply(leadReply);
  }

  /* explicit "leave my details" triggers — checked before name capture so
     phrases like "call me back" are never mistaken for a name */
  if (has(t, 'leave my details', 'my details', 'book a callback', 'callback', 'call me back', 'get back to me', 'contact me', 'email me', 'reach out to me', 'leave my email', 'leave my name', 'take my details', 'my contact details')) {
    const purpose = session.lead.purpose || 'a reply from the Dresberg team';
    const leadReply = startLead(session, purpose);
    if (leadReply) return reply(leadReply);
  }

  /* details volunteered in passing, e.g. "my name is Ada" / an email address */
  const foundEmail = extractEmail(rawInput);
  if (foundEmail && !session.lead.email) session.lead.email = foundEmail;
  const nameMatch = rawInput.match(/\b(my name is|i am|i'm|call me)\s+([A-Za-z][A-Za-z .'-]{1,40})/i);
  const volName = nameMatch ? cleanName(nameMatch[2]) : '';
  if (volName && !session.lead.name) session.lead.name = volName;
  const contactOnly = t.split(' ').filter(Boolean).length <= 6 && (foundEmail !== '' || volName !== '');
  if (contactOnly && (foundEmail !== '' || volName !== '')) {
    if (!session.lead.name) return reply(leadAskName(session, session.lead.purpose || 'following up on your chat'));
    if (!session.lead.email) return reply(leadAskEmail(session));
    return reply(leadComplete(session));
  }

  /* booking slot-filling takes priority while active */
  if (session.booking.stage > 0) {
    const b = session.booking;
    if (t === 'cancel' || t.includes('cancel') || t.includes('stop') || t.includes('never mind')) {
      session.booking = { stage: 0 };
      return reply({ text: 'No problem — booking cancelled. Ask me anything else, or tap a topic below.', quick: [...QUICK_MAIN] });
    }
    if (b.stage === 1) {
      const d = findDestination(t);
      if (!d && !has(t, 'other', 'somewhere else', 'surprise')) {
        return reply({ text: `I don't have “${rawInput.trim()}” on our current destination list, but we plan tailor-made trips beyond it too. Either pick one below, or tell me the country and I'll pass it to our consultant.`, quick: QUICK_DESTS });
      }
      b.destination = d ? d.name : rawInput.trim();
      b.stage = 2;
      return reply(bookingQuestions(session)!);
    }
    if (b.stage === 2) {
      const month = MONTHS.find((m) => t.includes(m));
      b.month = month ? month[0].toUpperCase() + month.slice(1) : rawInput.trim();
      b.stage = 3;
      return reply(bookingQuestions(session)!);
    }
    if (b.stage === 3) {
      b.travellers = rawInput.trim();
      b.stage = 0;
      return reply(bookingComplete(session));
    }
  }

  /* cruise ship trips — available on request (before destination matching so
     "a cruise to Greece" is answered as a cruise, not a Greece city break) */
  if (has(t, 'cruise', 'by sea', 'sea trip', 'sea holiday', 'sailing holiday', 'ship trip') || mentionsWord(t, 'ship') || mentionsWord(t, 'ships')) {
    session.lastTopic = 'tourism';
    return reply(cruiseReply());
  }

  /* destination entity — specific places beat generic intents */
  const dest = findDestination(t);
  const isDestinationQuestion =
    dest &&
    !has(t, 'best time', 'when should', 'safari season', 'migration', 'dry season', 'wet season', 'when is the best') &&
    (has(t, 'trip', 'travel', 'visit', 'cost', 'price', 'how much', 'plan', 'book', 'safari', 'holiday', 'vacation', 'tour', 'about') || /\bgo(ing|es)?\b/.test(t) || t === dest.name || dest.aliases.includes(t));
  if (isDestinationQuestion) {
    session.lastDestination = dest.name;
    session.lastTopic = 'tourism';
    if (has(t, 'book', 'plan')) {
      session.booking = { destination: dest.name, stage: 2 };
      return reply(bookingQuestions(session)!);
    }
    return reply(destinationReply(dest));
  }

  /* Nigeria as a destination (Abuja / Lagos / Calabar) */
  if (mentionsWord(t, 'nigeria') && has(t, 'trip', 'travel', 'visit', 'holiday', 'vacation', 'tour', 'destination', 'tourist') && !has(t, 'plan', 'book')) {
    session.lastTopic = 'tourism';
    const ng = REGIONS.find((r) => r.id === 'nigeria')!;
    return reply({
      text:
        `Nigeria is a destination in its own right — and one we're proud to promote.\n` +
        ng.destinations.map((d) => `• ${d.name} (${d.place}) — ${d.days}: ${d.blurb}`).join('\n') +
        `\n\nTell me which city catches your eye, or tap Plan a trip and I'll shape it with you.`,
      links: [{ label: 'See destination photos', href: '/tourism' }],
      quick: [...ng.destinations.map((d) => d.name), 'Plan a trip'],
    });
  }

  /* greetings — whole words only, so "China" or "relationship" never counts as "hi" */
  if (!session.greeted && (mentionsWord(t, 'hi') || mentionsWord(t, 'hello') || mentionsWord(t, 'hey') || has(t, 'good morning', 'good afternoon', 'good evening'))) {
    session.greeted = true;
    return reply({
      text: `Hello! Great to see you. 👋 I can help with our services (visas, study abroad, tourism trips, agribusiness, ICT…), prices, or getting you to the right human. What would you like to know?`,
      quick: [...QUICK_MAIN],
    });
  }
  session.greeted = true;

  /* buying agribusiness products (before generic cost handling) */
  if (has(t, 'yam', 'catfish', 'chicken', 'poultry', 'maize', 'groundnut') && has(t, 'buy', 'order', 'price', 'cost', 'sell', 'get some', 'purchase')) {
    session.lastTopic = 'agribusiness';
    return reply({
      text:
        `Our agribusiness division produces and supplies quality Nigerian farm produce — including Benue yams, catfish, poultry and seasonal crops — for buyers, processors and distributors.\n\n` +
        `Tell the team what you'd like to buy, in what quantity, and they'll confirm current prices and delivery. Or leave your name and email here and they'll reply with the price list.`,
      links: [
        { label: 'Order / ask prices on WhatsApp', href: wa('Hello Dresberg, I would like to buy agribusiness produce. Please share current prices and quantities.') },
        { label: 'See agribusiness on Services', href: '/services#agribusiness' },
      ],
      quick: ['Leave my details', 'What services do you offer?'],
    });
  }

  /* follow-ups using context */
  if (has(t, 'how much', 'cost', 'price', 'charge', 'fee', 'expensive') || t === 'and how much' || t === 'what about cost') {
    if (session.lastDestination) {
      const d = DESTINATIONS.find((x) => x.name === session.lastDestination)!;
      return reply({
        text:
          `For ${d.name}, trips are tailor-made (typically ${d.days}), so the price depends on your dates, flights and hotels — we quote one clear figure after shaping the itinerary with you.\n\n` +
          `To start, tap “Book now” to send us your dates, or book the ₦20,000 consultation and we'll build the route and price with you.`,
        links: [
          { label: `Get my ${d.name} price on WhatsApp`, href: wa(`Hello Dresberg, I'd like the price for a ${d.name} trip (${d.region}). Please share the itinerary and price.`) },
          { label: 'Book ₦20,000 consultation', href: COMPANY.selar },
        ],
        quick: ['Plan this trip', 'Other destinations'],
      });
    }
    if (session.lastTopic === 'travel') {
      return reply({
        text:
          `Our Travel & Global Mobility consultation is ₦20,000 — a one-to-one session where we map out your visa route, study-abroad plan or trip and the exact next steps.\n\n` +
          `Beyond the consultation, visa and application fees depend on the country, so we confirm them in your session before anything is submitted.`,
        links: [{ label: 'Book consultation (₦20,000)', href: COMPANY.selar }],
        quick: ['I need visa help', 'Study abroad', 'Talk to a human'],
      });
    }
    return reply({
      text:
        `Our published price is the Travel & Tourism consultation: ₦20,000, one-to-one with a consultant who maps your journey and next steps.\n\n` +
        `Trips, visas and business services are quoted after we understand your case — no hidden fees, and nothing is confirmed until you agree. Which service is your question about?`,
      links: [{ label: 'Book consultation (₦20,000)', href: COMPANY.selar }],
      quick: ['I need visa help', 'Plan a trip', 'What services do you offer?'],
    });
  }

  if (has(t, 'tell me more', 'more about it', 'more details', 'elaborate', 'and then')) {
    if (session.lastDestination) return reply(destinationReply(DESTINATIONS.find((x) => x.name === session.lastDestination)!));
    if (session.lastTopic) {
      const s = serviceById(session.lastTopic);
      return reply(serviceReply(s));
    }
    return reply({ text: 'Happy to go deeper — what would you like to hear more about?', quick: [...QUICK_MAIN] });
  }

  /* booking intents */
  if (has(t, 'plan a trip', 'plan a holiday', 'plan my trip', 'plan a vacation', 'book a trip', 'book a holiday', "i'd like to travel", 'i want to travel', 'start booking', 'plan this trip')) {
    session.booking = { stage: 1, destination: session.lastDestination ?? undefined };
    if (session.lastDestination && has(t, 'this trip', 'this')) {
      session.booking = { stage: 2, destination: session.lastDestination };
    }
    session.lastTopic = 'tourism';
    return reply(bookingQuestions(session)!);
  }
  if (has(t, 'book now', 'book consultation', 'book a consultation', 'appointment', 'schedule')) {
    return reply({
      text:
        `You can book in two ways:\n• Book the ₦20,000 consultation — a one-to-one with our team to shape your visa route, studies or trip.\n• Or message us on WhatsApp with your destination and dates and we'll take it from there.`,
      links: [
        { label: 'Book consultation (₦20,000)', href: COMPANY.selar },
        { label: 'WhatsApp the team', href: wa('Hello Dresberg, I would like to make a booking. Please help me.') },
      ],
      quick: ['Plan a trip', 'I need visa help'],
    });
  }

  /* expanded knowledge: meta, privacy, complaints, contacts, socials */
  if (has(t, 'are you a bot', 'are you ai', 'are you an ai', 'are you real', 'are you human', 'are you a machine', 'chatgpt', 'robot')) {
    return reply({
      text: `I'm Dresbot — Dresberg's virtual assistant. I answer from what's on this website (services, trips, prices, jobs) and I'm honest when I don't know: then I hand you straight to a real member of the team.\n\nWhat would you like to ask?`,
      links: [{ label: 'Talk to a real person', href: wa('Hello Dresberg, I would like to speak with a member of the team.') }],
      quick: [...QUICK_MAIN],
    });
  }
  if (has(t, 'privacy', 'my data', 'your data', 'data protection', 'how do you store', 'sell my', 'share my details', 'personal information', 'gdpr')) {
    return reply({
      text: `Good question. Details you share here (like your name and email, if you choose to leave them) are stored securely in Dresberg's own admin system so the team can reply to you — they're never sold or shared for marketing. This chat also works without giving any details at all.\n\nOur full policy is on the Privacy page.`,
      links: [{ label: 'Read our Privacy Policy', href: '/privacy' }],
      quick: ['Leave my details', 'Talk to a human'],
    });
  }
  if (has(t, 'complaint', 'complain', 'refund', 'unhappy', 'wrong charge', 'problem with my booking', 'dispute')) {
    return reply({
      text: `I'm sorry something's gone wrong — let's get it in front of the team right away. WhatsApp or email ${COMPANY.supportEmail} with your name, what you booked/agreed, and what happened, and a member of the team will respond. If you paid for a consultation, include the payment reference if you have it.\n\nYou can also leave your name and email here and we'll make sure it reaches the team with your details attached.`,
      links: [
        { label: 'WhatsApp support', href: wa('Hello Dresberg, I have a complaint / issue I need help with. Please assist me.') },
        { label: 'Email support', href: `mailto:${COMPANY.supportEmail}` },
      ],
      quick: ['Leave my details', 'Talk to a human'],
    });
  }
  if (has(t, 'your email', 'email address', 'contact email', 'support email', 'partnerships email', 'partnership email')) {
    const partnerMail = has(t, 'partner');
    return reply({
      text: partnerMail
        ? `For partnerships and collaborations, write to partnerships@dresbergglobal.com — or use the enquiry form on our Partner With Us page.`
        : `Our general/support email is ${COMPANY.supportEmail}. For partnerships specifically, it's partnerships@dresbergglobal.com.\n\nEmails are answered during office hours (Mon–Fri, 9:00 AM – 5:00 PM). Faster still: WhatsApp ${COMPANY.phoneDisplay}.`,
      links: [
        { label: partnerMail ? 'Email partnerships' : 'Email support', href: `mailto:${partnerMail ? 'partnerships@dresbergglobal.com' : COMPANY.supportEmail}` },
        { label: 'Open contact page', href: '/contact' },
      ],
      quick: ['Leave my details', 'Talk to a human'],
    });
  }
  if (has(t, 'facebook', 'instagram', 'twitter', 'linkedin', 'youtube', 'tiktok', 'social media', 'follow you')) {
    return reply({
      text: `You can follow Dresberg Global on all our channels:\n${SOCIALS.filter((x) => x.label !== 'WhatsApp').map((x) => `• ${x.label}`).join('\n')}\n\nWe share travel inspiration, study-abroad tips, business insights and openings there.`,
      links: SOCIALS.filter((x) => x.label !== 'WhatsApp').map((x) => ({ label: x.label, href: x.href, external: true })),
      quick: [...QUICK_MAIN],
    });
  }
  if (has(t, 'newsletter', 'subscribe', 'mailing list')) {
    return reply({
      text: `Our newsletter goes out with travel ideas, study-abroad guidance and business insights from the blog. You'll find the subscribe box in the footer of every page — drop your email there and you're on the list.\n\nIn the meantime, the latest articles are on the Blog page.`,
      links: [{ label: 'Read the blog', href: '/blog' }],
      quick: ['Leave my details', 'What services do you offer?'],
    });
  }

  /* founder, values, registration */
  if (has(t, 'founder', 'ceo', 'andrew', 'who owns', 'who runs', 'who started', 'owner of dresberg')) {
    return reply({
      text: `Dresberg Global Limited was founded by Andrew Inalegwu Ochagla, who leads the group from Abuja. His philosophy shapes everything we do: we see possibilities where others see boundaries.\n\nYou can read more about Andrew and the team on our About page.`,
      links: [
        { label: 'Meet the team on About', href: '/about' },
        { label: "Andrew on LinkedIn", href: 'https://www.linkedin.com/in/andrewochagla/', external: true },
      ],
      quick: ['What services do you offer?', 'Partner with us'],
    });
  }
  if (has(t, 'core values', 'your values', 'mission', 'vision', 'philosophy', 'what drives you', 'your purpose')) {
    return reply({
      text: `Our guiding philosophy is simple: “We see possibilities where others see boundaries.” Everything at Dresberg — from a student's visa route to a farmer's harvest reaching a wider market — is about opening a door that looked closed.\n\nOur Vision, Mission and seven Core Values are set out in full on the About page.`,
      links: [{ label: 'Read our vision & values', href: '/about' }],
      quick: ['What services do you offer?', 'Partner with us'],
    });
  }
  if (has(t, 'rc number', 'rc ', 'rc:', 'cac', 'registered number', 'registration number', 'company number', 'is it registered')) {
    return reply({
      text: `Dresberg Global Limited is registered with the Corporate Affairs Commission of Nigeria (CAC) — RC 9245679. You'll also see the RC number under our logo in the site header.`,
      links: [{ label: 'About Dresberg', href: '/about' }],
      quick: [...QUICK_MAIN],
    });
  }

  /* how we work */
  if (has(t, 'how does it work', 'how do i start', 'how to start', 'how it works', 'the process', 'your process', 'what are the steps', 'how do we start')) {
    return reply({
      text: `Here's how working with us usually goes:\n\n• You tell us your goal — a visa route, a study-abroad plan, a trip, or a business need.\n• A consultant maps your options and gives you one clear price before anything is submitted or charged.\n• We execute together and support you until the outcome — visa approved, journey completed, product delivered.\n\nThe fastest start is the ₦20,000 one-to-one consultation, or simply leave your name and email here and the team will reply with next steps.`,
      links: [
        { label: 'Book consultation (₦20,000)', href: COMPANY.selar },
        { label: 'See all services', href: '/services' },
      ],
      quick: ['Leave my details', 'How much does booking cost?'],
    });
  }

  /* partnerships & DLIE platform */
  if (has(t, 'partner', 'partnership', 'collaborat', 'distributor', 'franchise', 'partner with')) {
    return reply({
      text: `We'd love to explore that. Our Partner With Us page sets out how collaboration works at Dresberg — who we partner with, the models available (from service delivery to co-creation), and a short enquiry form that goes straight to partnerships@dresbergglobal.com.\n\nPrefer to talk first? Leave your name and email here and the partnerships team will reply, or message us on WhatsApp.`,
      links: [
        { label: 'Open Partner With Us page', href: '/partnership' },
        { label: 'Email partnerships', href: 'mailto:partnerships@dresbergglobal.com' },
      ],
      quick: ['Leave my details', 'Talk to a human'],
    });
  }
  if (has(t, 'dlie', 'crm', 'lead generation', 'lead intelligence', 'digital lead')) {
    return reply({
      text: `That's our DLIE platform — the Digital Lead Intelligence & Engagement system from our ICT division. It helps businesses find, track and engage customers smarter, turning enquiries into real opportunities.\n\nIf you'd like a walkthrough for your business, WhatsApp the team and mention DLIE, or leave your name and email here.`,
      links: [
        { label: 'See DLIE on Services', href: '/services#ict' },
        { label: 'Ask for a DLIE demo', href: wa('Hello Dresberg, I would like a walkthrough / demo of the DLIE platform for my business.') },
      ],
      quick: ['Leave my details', 'What ICT services do you offer?'],
    });
  }

  /* tourism experience intents */
  if (has(t, 'best time', 'when should', 'safari season', 'migration', 'dry season', 'wet season', 'when is the best')) {
    return reply({
      text: `It depends on the destination — as a guide:\n• Kenya safari: the dry months (roughly June–October) bring the Great Migration river crossings and the easiest wildlife viewing.\n• Zanzibar & the coast: drier, sunnier December–March is classic beach weather.\n• Egypt: October–April is cooler and far more comfortable for sightseeing than the summer heat.\n• Cape Town: November–March for warm, dry summer days.\n• Dubai: November–March, when the heat eases for desert safaris and sightseeing.\n• Paris & London: April–October for long, bright days (December for the festive markets).\n• Japan: late March–May (cherry blossom) and October–November (autumn colour).\n• Morocco: March–May and September–November for warm days without the desert summer.\n• Sydney, Melbourne & Auckland: September–November and March–May — the southern-hemisphere spring and autumn.\n\nTell me where you're dreaming of and your rough month, and I'll shape ideas around it — or tap Plan a trip and we'll build it properly.`,
      links: [{ label: 'Plan my trip', href: '/tourism' }],
      quick: ['Plan a trip', 'Safari destinations'],
    });
  }
  if (has(t, 'group trip', 'corporate retreat', 'company retreat', 'school trip', 'church trip', 'retreat', 'reunion', 'group travel', 'team trip', 'company trip', 'office trip')) {
    session.lastTopic = 'tourism';
    return reply({
      text: `Group journeys are very much our thing — family reunions, company retreats, school and faith-group trips, even weddings away from home. We handle the logistics end to end (group visas where needed, flights, stays and experiences) so the organiser doesn't have to.\n\nTell me the group size and destination in mind — start with Plan a trip, or leave your name and email and our team will come back with ideas.`,
      links: [
        { label: 'Plan a group trip on WhatsApp', href: wa('Hello Dresberg, I am planning a group trip. Please help me with options.') },
        { label: 'Open Tourism page', href: '/tourism' },
      ],
      quick: ['Leave my details', 'Plan a trip'],
    });
  }
  if (has(t, 'honeymoon', 'island escape', 'beach escape', 'romantic getaway', 'anniversary trip')) {
    session.lastTopic = 'tourism';
    session.lastDestination = 'Zanzibar';
    return reply({
      text: `A honeymoon deserves to be unforgettable. Zanzibar is our classic romantic escape — white-sand beaches, dhow sails at dusk and slow days in Stone Town — and we shape longer island journeys tailor-made around you both.\n\nTap below for Zanzibar ideas, or start Plan a trip and tell us your dates.`,
      links: [{ label: 'See Zanzibar journey', href: '/tourism' }],
      quick: ['Plan this trip', 'Other destinations'],
    });
  }
  if (has(t, 'relocat', 'move abroad', 'live abroad', 'work abroad', 'move to another country', 'live in another country')) {
    session.lastTopic = 'travel';
    return reply({
      text: `Relocation is part of our Travel & Global Mobility division: we help people plan the move properly — choosing the right route (work, study, family, residency), preparing documents, and handling visa applications step by step so nothing is left to chance.\n\nOur blog series “Beyond Borders” also walks through these journeys. A ₦20,000 consultation is the best first step — we'll map your route and the honest costs before you commit to anything.`,
      links: [
        { label: 'Book consultation (₦20,000)', href: COMPANY.selar },
        { label: 'Read Beyond Borders on the blog', href: '/blog' },
      ],
      quick: ['I need visa help', 'Study abroad', 'Leave my details'],
    });
  }
  if (has(t, 'book a flight', 'flight only', 'flights only', 'book flights', 'hotel booking', 'book a hotel', 'accommodation', 'passport renewal', 'renew my passport', 'renew passport')) {
    return reply({
      text: `We can help with that as part of a joined-up plan — flights, hotels and travel documents are exactly what our Travel division bundles for clients, so your booking, visa and itinerary all line up.\n\nMessage us on WhatsApp with your route/dates (or your passport question) and the team will confirm what's available and the price. Leaving your name and email here works too.`,
      links: [{ label: 'Ask on WhatsApp', href: wa('Hello Dresberg, I need help booking a flight / hotel / passport renewal. Please assist me.') }],
      quick: ['Leave my details', 'Talk to a human'],
    });
  }

  /* human / contact escalation */
  if (has(t, 'human', 'person', 'agent', 'real person', 'talk to someone', 'call you', 'whatsapp', 'phone number', 'contact', 'reach you', 'email', 'support', 'complaint', 'speak to')) {
    if (!session.lead.email && session.lead.stage === 0) {
      session.lead.purpose = session.lead.purpose || 'a reply from the Dresberg team';
      session.lead.stage = session.lead.name ? 2 : 1;
    }
    return reply({
      text:
        `Of course — a real member of the Dresberg team is one tap away:\n• WhatsApp / call: ${COMPANY.phoneDisplay}\n• Email: ${COMPANY.email}\n• Office: ${COMPANY.addressLines.join(', ')}\n\nOffice hours are Mon–Fri, 9:00 AM – 5:00 PM. We typically reply within minutes during work hours.\n\nWant us to come to you instead? Just type your name next and I'll take your email too — then the team can reply directly to your inbox.`,
      links: [
        { label: 'Chat on WhatsApp', href: wa('Hello Dresberg, I have a question. Please help me.') },
        { label: 'Call us', href: COMPANY.phoneHref },
        { label: 'Visit contact page', href: '/contact' },
      ],
      quick: [...QUICK_MAIN],
    });
  }

  /* location / hours */
  if (has(t, 'where are you', 'location', 'address', 'office', 'based', 'abuja', 'nigeria')) {
    return reply({
      text: `We're based in Abuja, Nigeria:\n${COMPANY.addressLines.join('\n')}\n\nYou're welcome to walk in during office hours — Mon–Fri, 9:00 AM – 5:00 PM.`,
      links: [{ label: 'Open contact page & map details', href: '/contact' }],
      quick: ['Talk to a human', 'What services do you offer?'],
    });
  }
  if (has(t, 'open', 'hours', 'closing time', 'when are you')) {
    return reply({
      text: `Our office hours:\n• Monday – Friday: 9:00 AM – 5:00 PM\n• Saturday – Sunday: Closed\n\nWhatsApp (${COMPANY.phoneDisplay}) is monitored during work hours.`,
      links: [{ label: 'Chat on WhatsApp', href: COMPANY.whatsapp }],
      quick: ['Talk to a human'],
    });
  }

  /* tourism generic */
  if (has(t, 'tourism', 'destinations', 'holiday', 'vacation', 'safari', 'trip', 'travel plans', 'where can i go', 'other destinations')) {
    session.lastTopic = 'tourism';
    return reply(destinationListReply());
  }

  /* careers */
  if (has(t, 'job', 'career', 'hiring', 'vacancy', 'apply', 'work with', 'employment', 'intern')) {
    return reply({
      text:
        `Yes — we're hiring. Open roles right now:\n${JOBS.map((j) => `• ${j.title}`).join('\n')}\n\n` +
        `You can see full role details and apply on our Careers page.${has(t, 'salary', 'pay', 'earn', 'remuneration') ? `\n\nSalary ranges: ${JOBS.map((j) => `${j.title}: ${j.salary}`).join('; ')}.` : ''} Benefits include competitive salary with bonuses, health insurance and paid time off.`,
      links: [{ label: 'See open roles & apply', href: '/careers' }],
      quick: ['What services do you offer?', 'Talk to a human'],
    });
  }

  /* about / company */
  if (has(t, 'about', 'who are you', 'what is dresberg', 'what does dresberg do', 'company') && !findService(t)) {
    const liveDiv = SERVICES.filter((s) => s.status === 'active');
    const soonDiv = SERVICES.filter((s) => s.status === 'coming-soon');
    return reply({
      text:
        `${COMPANY.name} — “${COMPANY.tagline}.” We're a diversified group based in Abuja connecting Nigeria to the world (and the world to Nigeria) across seven divisions.\n\n` +
        `Live now:\n${liveDiv.map((s) => `• ${s.title}`).join('\n')}\n\n` +
        `Coming soon:\n${soonDiv.map((s) => `• ${s.title}`).join('\n')}\n\n` +
        `Registration: Corporate Affairs Commission of Nigeria (CAC) Company registered — RC 9245679. Want the details?`,
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Partner with us', href: '/partnership' },
        { label: 'Meet our services', href: '/services' },
      ],
      quick: ['What services do you offer?', 'Plan a trip'],
    });
  }

  /* blog — topic-aware search over the real article list */
  if (has(t, 'blog', 'article', 'news', 'read')) {
    const stopWords = new Set(['blog', 'article', 'articles', 'read', 'news', 'about', 'tell', 'show', 'give', 'please', 'some', 'your', 'with', 'from']);
    const words = t.split(' ').filter((w) => w.length > 3 && !stopWords.has(w));
    const matches = POSTS.filter(
      (post) => !post.externalUrl && words.some((w) => `${post.title} ${post.category} ${(post.tags ?? []).join(' ')}`.toLowerCase().includes(w)),
    ).slice(0, 3);
    return reply({
      text: matches.length
        ? `From our blog, these look like a fit for you:\n${matches.map((post) => `• ${post.title}`).join('\n')}\n\nTap one to read it — and there's plenty more on travel, study abroad, tourism and business.`
        : `Our blog covers travel guides, study-abroad advice, tourism and business insights from the Dresberg team — 38 articles and counting. Tell me a topic (e.g. “AfCFTA”, “artificial intelligence”, “study abroad”) and I'll point you to the right reads.`,
      links: [
        ...matches.map((post) => ({ label: post.title.length > 55 ? `${post.title.slice(0, 55)}…` : post.title, href: `/blog/${post.slug}` })),
        { label: 'Browse all articles', href: '/blog' },
      ],
      quick: [...QUICK_MAIN],
    });
  }

  /* payment */
  if (
    has(t, 'pay', 'payment', 'how do i pay', 'transfer', 'bank') &&
    !(has(t, 'salary', 'salaries') && has(t, 'job', 'role', 'vacancy', 'career', 'hiring'))
  ) {
    return reply({
      text:
        `The consultation (₦20,000) is paid securely on our booking page. For trips and services, we send you one clear agreed price first — nothing is charged until you approve your itinerary or plan.\n\n` +
        `If you'd like to pay any other way, WhatsApp us and the team will guide you.`,
      links: [
        { label: 'Book consultation (₦20,000)', href: COMPANY.selar },
        { label: 'Ask on WhatsApp', href: wa('Hello Dresberg, I would like to ask about payment options.') },
      ],
      quick: ['How much does booking cost?', 'Talk to a human'],
    });
  }

  /* specific services via entity match */
  const service = findService(t);
  if (service) {
    session.lastTopic = service.id;
    return reply(serviceReply(service, t));
  }

  /* services overview */
  if (has(t, 'services', 'offer', 'do you do', 'what can you')) {
    const live = SERVICES.filter((s) => s.status === 'active');
    const soon = SERVICES.filter((s) => s.status === 'coming-soon');
    return reply({
      text:
        `Dresberg has seven divisions. Live today:\n${live.map((s) => `• ${s.title}`).join('\n')}\n\n` +
        `Launching soon:\n${soon.map((s) => `• ${s.title} (coming soon)`).join('\n')}\n\n` +
        `Ask about any one by name — e.g. “Tell me about study abroad” — or tap below.`,
      links: [{ label: 'See all services', href: '/services' }],
      quick: ['I need visa help', 'Study abroad', 'Plan a trip', 'E-commerce'],
    });
  }

  /* thanks / bye */
  if (has(t, 'thank', 'thanks', 'great', 'perfect', 'awesome')) {
    return reply({ text: `You're very welcome! 😊 Anything else — a trip, a visa question, or a chat with the team?`, quick: [...QUICK_MAIN] });
  }
  if (has(t, 'bye', 'goodbye', 'see you')) {
    return reply({ text: `Goodbye for now — safe travels wherever you're headed. We'll be right here when you're ready. 🌍`, quick: [...QUICK_MAIN] });
  }

  /* fallback — honest, with escalation */
  if (!session.lead.name && !session.lead.purpose) {
    session.lead.purpose = `my question: ${rawInput.trim().slice(0, 90)}`;
  }
  session.lastTopic = null;
  return reply({
    text:
      `Good question — that one's a bit beyond what I can answer confidently from our site information, and I'd rather get you an accurate answer than guess.\n\n` +
      `A member of the Dresberg team can help right away on WhatsApp, or tell me if it's about visas, trips, prices, jobs or contacts and I'll do my best.\n\nOr just say “leave my details” — I'll take your name and email here, attach your question, and the team will reply to you directly.`, 
    links: [
      { label: 'Ask the team on WhatsApp', href: wa(`Hello Dresberg, I have a question: ${rawInput.trim()}`) },
      { label: 'Visit contact page', href: '/contact' },
    ],
    quick: [...QUICK_MAIN],
  });
}

function serviceReply(s: Service, t = ''): BotReply {
  const live = s.status === 'active';
  const featureLines = s.features.slice(0, 6).map((f) => `• ${f}`).join('\n');

  if (s.id === 'travel') {
    const isVisa = has(t, 'visa', 'passport');
    const isStudy = has(t, 'study', 'abroad', 'school', 'university', 'student');
    if (isStudy) {
      return {
        text:
          `Yes — Study Abroad Programs are part of our Travel & Global Mobility division, alongside Edu-Tourism & Academic Exchange.\n\n` +
          `We help you choose the right destination and program, then handle the application and visa paperwork with you. The ₦20,000 consultation is the fastest way to map your options properly.`,
        links: serviceLinks(s).concat([{ label: 'Book consultation (₦20,000)', href: COMPANY.selar }]),
        quick: ['I need visa help', 'How much does booking cost?', 'Plan a trip'],
      };
    }
    if (isVisa) {
      return {
        text:
          `We can help. Our Travel & Global Mobility team handles:\n• Visa Advisory & Applications\n• Study Abroad Programs\n• Citizenship & Residency by Investment\n• Corporate Travel Solutions\n\n` +
          `Requirements differ by country, so a consultant will check your exact case first — book the ₦20,000 consultation or message us your destination country and we'll advise.`,
        links: serviceLinks(s).concat([{ label: 'Book consultation (₦20,000)', href: COMPANY.selar }]),
        quick: ['Study abroad', 'How much does booking cost?', 'Talk to a human'],
      };
    }
    return {
      text:
        `${s.title} is ${live ? 'live now' : 'coming soon'} — one of our flagship divisions.\n${s.description}\n\nWhat we cover:\n${featureLines}`,
      links: serviceLinks(s),
      quick: ['I need visa help', 'Study abroad', 'Plan a trip', 'How much does booking cost?'],
    };
  }

  return {
    text:
      `${s.title} is ${live ? 'live now' : 'coming soon — currently under development'}.\n${s.description}\n\nHighlights:\n${featureLines}` +
      (live ? '' : `\n\n${s.note ?? "We're putting the finishing touches on it."} Message us and we'll keep you posted, or point you to the closest live service.`),
    links: serviceLinks(s),
    quick: live ? ['Talk to a human', 'What services do you offer?'] : ['What services do you offer?', 'Talk to a human'],
  };
}
