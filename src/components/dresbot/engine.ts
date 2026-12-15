import { COMPANY, SERVICES, type Service } from '../../data/content';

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

export interface Session {
  lastTopic: string | null;
  lastDestination: string | null;
  greeted: boolean;
  booking: Booking;
  turns: number;
}

export const freshSession = (): Session => ({
  lastTopic: null,
  lastDestination: null,
  greeted: false,
  booking: { stage: 0 },
  turns: 0,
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

export const DESTINATIONS: Destination[] = [
  { name: 'Kenya', region: 'Masai Mara & Nairobi', days: '5–7 days', blurb: 'Game drives across the Mara at golden hour, with Nairobi’s skyline as your bookends.', aliases: ['kenya', 'masai mara', 'mara', 'nairobi', 'safari kenya'], bestFor: 'safari and first-time Africa trips' },
  { name: 'Zanzibar', region: 'Tanzanian coast', days: '4–6 days', blurb: 'White-sand beaches, dhow sails at dusk and slow island days in Stone Town’s shadow.', aliases: ['zanzibar', 'tanzania', 'stone town'], bestFor: 'beach escapes and honeymoons' },
  { name: 'Egypt', region: 'Cairo, Giza & the Nile', days: '5–8 days', blurb: 'Stand before the pyramids at first light, then drift the Nile past ancient temples.', aliases: ['egypt', 'cairo', 'giza', 'nile', 'pyramids'], bestFor: 'history lovers and classic sightseeing' },
  { name: 'Cape Town', region: 'Western Cape, South Africa', days: '4–7 days', blurb: 'Table Mountain mornings, wineland afternoons and penguins at Boulders Beach.', aliases: ['cape town', 'south africa', 'capetown'], bestFor: 'city-and-sea breaks with great food' },
  { name: 'Dubai', region: 'United Arab Emirates', days: '3–5 days', blurb: 'Record-breaking towers, desert safaris and souks — the city break that does everything.', aliases: ['dubai', 'uae', 'emirates', 'abu dhabi'], bestFor: 'shopping, skyline city breaks and family trips' },
  { name: 'Türkiye', region: 'Istanbul & Cappadocia', days: '6–9 days', blurb: 'Sunrise balloons over fairy chimneys and two continents in a single Istanbul afternoon.', aliases: ['türkiye', 'turkiye', 'turkey', 'istanbul', 'cappadocia'], bestFor: 'culture, food and once-in-a-lifetime balloon flights' },
];

const SERVICE_KEYWORDS: Record<string, string[]> = {
  travel: ['visa', 'travel', 'tourism', 'mobility', 'passport', 'study abroad', 'abroad', 'residency', 'citizenship', 'destination management', 'corporate travel', 'flight'],
  ecommerce: ['ecommerce', 'e-commerce', 'e commerce', 'shop', 'marketplace', 'online store', 'sell online', 'digital market'],
  agribusiness: ['agribusiness', 'agriculture', 'farming', 'farm', 'food processing', 'livestock', 'crop'],
  realestate: ['real estate', 'property', 'house', 'housing', 'land', 'apartment', 'rent'],
  ict: ['ict', 'it services', 'software', 'technology', 'tech', 'app', 'website', 'digital transformation', 'innovation hub'],
  learning: ['learning', 'training', 'course', 'education program', 'professional development', 'class', 'coaching'],
  trade: ['trade', 'logistics', 'import', 'export', 'procurement', 'shipping', 'cargo', 'supply chain'],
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

const QUICK_MAIN = ['What services do you offer?', 'I need visa help', 'Plan a trip', 'How much does booking cost?', 'Talk to a human'];

/* --------------------------------------------------------------- helpers */

const norm = (s: string) =>
  s.toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9₦\s']/g, ' ').replace(/\s+/g, ' ').trim();

const has = (t: string, ...words: string[]) => words.some((w) => t.includes(w));

function findDestination(t: string): Destination | null {
  return DESTINATIONS.find((d) => d.aliases.some((a) => t.includes(a))) ?? null;
}

function findService(t: string): Service | null {
  // longest keyword match wins so "study abroad" beats generic words
  let best: Service | null = null;
  let bestLen = 0;
  for (const s of SERVICES) {
    for (const kw of SERVICE_KEYWORDS[s.id] ?? []) {
      if (t.includes(kw) && kw.length > bestLen) {
        best = s;
        bestLen = kw.length;
      }
    }
    if (t.includes(s.title.toLowerCase()) && s.title.length > bestLen) {
      best = s;
      bestLen = s.title.length;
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
      `${d.name} (${d.region}) — a ${d.days} trip. ${d.blurb}\n\n` +
      `Great for ${d.bestFor}. Every itinerary is tailor-made: we handle visas, flights and stays together, and nothing is confirmed until we've agreed your dates and price.`,
    links: [
      { label: `Book ${d.name} trip`, href: wa(`Hello Dresberg, I'd like to book a trip to ${d.name} (${d.region}). Please share the itinerary and price.`) },
      { label: 'See tourism page', href: '/tourism' },
    ],
    quick: ['Plan this trip', 'What does it cost?', 'Other destinations'],
  };
}

function destinationListReply(): BotReply {
  const lines = DESTINATIONS.map((d) => `• ${d.name} — ${d.region} (${d.days})`).join('\n');
  return {
    text: `Here are the journeys we plan most on our Tourism page:\n${lines}\n\nEvery trip is tailor-made around your dates and budget — we handle the visa, flights and stays as one joined-up plan. Which one catches your eye?`,
    links: [{ label: 'Open Tourism page', href: '/tourism' }],
    quick: DESTINATIONS.slice(0, 3).map((d) => d.name) .concat(['Plan a trip']),
  };
}

/* ------------------------------------------------------------ main brain */

export function welcomeReply(): BotReply {
  return {
    text:
      `Hello! 👋 I'm Dresbot, Dresberg's assistant. I can answer questions about our services, visas and study abroad, tourism trips and prices, careers, and how to reach the team.\n\n` +
      `Try asking, for example: “Do you help with UK visas?”, “Show me safari destinations”, or tap a topic below.`,
    quick: [...QUICK_MAIN],
  };
}

function bookingQuestions(session: Session): BotReply | null {
  const b = session.booking;
  if (b.stage === 1) {
    return {
      text: 'Wonderful — let’s plan it. Which destination are you dreaming of?',
      quick: DESTINATIONS.map((d) => d.name),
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

function bookingComplete(session: Session): BotReply {
  const b = session.booking;
  const summary = `${b.destination ?? 'a Dresberg trip'} in ${b.month ?? 'a flexible month'} for ${b.travellers ?? 'some travellers'}`;
  session.booking = { stage: 0 };
  return {
    text:
      `Here’s your trip summary so far:\n• Destination: ${b.destination}\n• When: ${b.month}\n• Travellers: ${b.travellers}\n\n` +
      `Tap below and our travel consultant will pick it up from here with an itinerary and price. Prefer to talk first? The ₦15,000 consultation covers shaping the whole journey with you.`,
    links: [
      { label: 'Send to travel consultant', href: wa(`Hello Dresberg, I'd like to book ${summary}. Please share the itinerary and price.`) },
      { label: `Book ₦15,000 consultation`, href: COMPANY.selar },
    ],
    quick: ['What services do you offer?', 'Talk to a human'],
  };
}

export function respond(session: Session, rawInput: string): BotReply {
  const t = norm(rawInput);
  const reply = (r: BotReply) => r;
  session.turns += 1;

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
        return reply({ text: `I don't have “${rawInput.trim()}” on our current destination list, but we plan tailor-made trips beyond it too. Either pick one below, or tell me the country and I'll pass it to our consultant.`, quick: DESTINATIONS.map((x) => x.name) });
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

  /* destination entity — specific places beat generic intents */
  const dest = findDestination(t);
  const isDestinationQuestion = dest && (has(t, 'trip', 'travel', 'go', 'visit', 'cost', 'price', 'how much', 'plan', 'book', 'safari', 'holiday', 'vacation', 'about') || t === dest.name || dest.aliases.includes(t));
  if (isDestinationQuestion) {
    session.lastDestination = dest.name;
    session.lastTopic = 'tourism';
    if (has(t, 'book', 'plan')) {
      session.booking = { destination: dest.name, stage: 2 };
      return reply(bookingQuestions(session)!);
    }
    return reply(destinationReply(dest));
  }

  /* greetings */
  if (!session.greeted && has(t, 'hi', 'hello', 'hey', 'good morning', 'good afternoon')) {
    session.greeted = true;
    return reply({
      text: `Hello! Great to see you. 👋 I can help with our services (visas, study abroad, e-commerce…), tourism trips, prices, or getting you to the right human. What would you like to know?`,
      quick: [...QUICK_MAIN],
    });
  }
  session.greeted = true;

  /* follow-ups using context */
  if (has(t, 'how much', 'cost', 'price', 'charge', 'fee', 'expensive') || t === 'and how much' || t === 'what about cost') {
    if (session.lastDestination) {
      const d = DESTINATIONS.find((x) => x.name === session.lastDestination)!;
      return reply({
        text:
          `For ${d.name}, trips are tailor-made (typically ${d.days}), so the price depends on your dates, flights and hotels — we quote one clear figure after shaping the itinerary with you.\n\n` +
          `To start, tap “Book now” to send us your dates, or book the ₦15,000 consultation and we'll build the route and price with you.`,
        links: [
          { label: `Get my ${d.name} price on WhatsApp`, href: wa(`Hello Dresberg, I'd like the price for a ${d.name} trip (${d.region}). Please share the itinerary and price.`) },
          { label: 'Book ₦15,000 consultation', href: COMPANY.selar },
        ],
        quick: ['Plan this trip', 'Other destinations'],
      });
    }
    if (session.lastTopic === 'travel') {
      return reply({
        text:
          `Our Travel & Global Mobility consultation is ₦15,000 — a one-to-one session where we map out your visa route, study-abroad plan or trip and the exact next steps.\n\n` +
          `Beyond the consultation, visa and application fees depend on the country, so we confirm them in your session before anything is submitted.`,
        links: [{ label: 'Book consultation (₦15,000)', href: COMPANY.selar }],
        quick: ['I need visa help', 'Study abroad', 'Talk to a human'],
      });
    }
    return reply({
      text:
        `Our published price is the Travel & Tourism consultation: ₦15,000, one-to-one with a consultant who maps your journey and next steps.\n\n` +
        `Trips, visas and business services are quoted after we understand your case — no hidden fees, and nothing is confirmed until you agree. Which service is your question about?`,
      links: [{ label: 'Book consultation (₦15,000)', href: COMPANY.selar }],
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
        `You can book in two ways:\n• Book the ₦15,000 consultation — a one-to-one with our team to shape your visa route, studies or trip.\n• Or message us on WhatsApp with your destination and dates and we'll take it from there.`,
      links: [
        { label: 'Book consultation (₦15,000)', href: COMPANY.selar },
        { label: 'WhatsApp the team', href: wa('Hello Dresberg, I would like to make a booking. Please help me.') },
      ],
      quick: ['Plan a trip', 'I need visa help'],
    });
  }

  /* human / contact escalation */
  if (has(t, 'human', 'person', 'agent', 'real person', 'talk to someone', 'call you', 'whatsapp', 'phone number', 'contact', 'reach you', 'email', 'support', 'complaint', 'speak to')) {
    return reply({
      text:
        `Of course — a real member of the Dresberg team is one tap away:\n• WhatsApp / call: ${COMPANY.phoneDisplay}\n• Email: ${COMPANY.supportEmail}\n• Office: ${COMPANY.addressLines.join(', ')}\n\nOffice hours are Mon–Fri, 9:00 AM – 5:00 PM (e-commerce support runs 9 AM – 9 PM daily). We typically reply within minutes during work hours.`,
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
      text: `Our office hours:\n• Monday – Friday: 9:00 AM – 5:00 PM\n• Saturday – Sunday: Closed\n• E-Commerce support: 9:00 AM – 9:00 PM daily\n\nWhatsApp(${COMPANY.phoneDisplay}) is monitored during work hours.`,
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
        `Yes — we're hiring. Open roles right now:\n${JOB_TITLES.map((j) => `• ${j}`).join('\n')}\n\n` +
        `You can see full role details and apply on our Careers page. Benefits include competitive salary with bonuses, health insurance and paid time off.`,
      links: [{ label: 'See open roles & apply', href: '/careers' }],
      quick: ['What services do you offer?', 'Talk to a human'],
    });
  }

  /* about / company */
  if (has(t, 'about', 'who are you', 'what is dresberg', 'what does dresberg do', 'company')) {
    return reply({
      text:
        `${COMPANY.name} — “${COMPANY.tagline}.” We're a diversified group based in Abuja connecting Nigeria to the world (and the world to Nigeria) across travel & tourism, e-commerce and learning & development — with agribusiness, real estate, ICT and trade launching soon.\n\n` +
        `Three divisions are live today, four more are on the way. Want the details?`,
      links: [
        { label: 'About us', href: '/about' },
        { label: 'Partner with us', href: '/partnership' },
        { label: 'Meet our services', href: '/services' },
      ],
      quick: ['What services do you offer?', 'Plan a trip'],
    });
  }

  /* blog */
  if (has(t, 'blog', 'article', 'news', 'read')) {
    return reply({
      text: `Our blog covers travel guides, study-abroad advice and business insights from the Dresberg team.`,
      links: [{ label: 'Read the blog', href: '/blog' }],
      quick: [...QUICK_MAIN],
    });
  }

  /* payment */
  if (has(t, 'pay', 'payment', 'how do i pay', 'transfer', 'bank')) {
    return reply({
      text:
        `The consultation (₦15,000) is paid securely on our booking page. For trips and services, we send you one clear agreed price first — nothing is charged until you approve your itinerary or plan.\n\n` +
        `If you'd like to pay any other way, WhatsApp us and the team will guide you.`,
      links: [
        { label: 'Book consultation (₦15,000)', href: COMPANY.selar },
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
  session.lastTopic = null;
  return reply({
    text:
      `Good question — that one's a bit beyond what I can answer confidently from our site information, and I'd rather get you an accurate answer than guess.\n\n` +
      `A member of the Dresberg team can help right away on WhatsApp, or tell me if it's about visas, trips, prices, jobs or contacts and I'll do my best.`,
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
          `We help you choose the right destination and program, then handle the application and visa paperwork with you. The ₦15,000 consultation is the fastest way to map your options properly.`,
        links: serviceLinks(s).concat([{ label: 'Book consultation (₦15,000)', href: COMPANY.selar }]),
        quick: ['I need visa help', 'How much does booking cost?', 'Plan a trip'],
      };
    }
    if (isVisa) {
      return {
        text:
          `We can help. Our Travel & Global Mobility team handles:\n• Visa Advisory & Applications\n• Study Abroad Programs\n• Citizenship & Residency by Investment\n• Corporate Travel Solutions\n\n` +
          `Requirements differ by country, so a consultant will check your exact case first — book the ₦15,000 consultation or message us your destination country and we'll advise.`,
        links: serviceLinks(s).concat([{ label: 'Book consultation (₦15,000)', href: COMPANY.selar }]),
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
      (live ? '' : `\n\nWe're putting the finishing touches on it — message us and we'll keep you posted or point you to the closest live service.`),
    links: serviceLinks(s),
    quick: live ? ['Talk to a human', 'What services do you offer?'] : ['What services do you offer?', 'Talk to a human'],
  };
}
