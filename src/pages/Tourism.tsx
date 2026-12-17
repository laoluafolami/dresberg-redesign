import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, CalendarCheck, Camera, ChevronDown, Compass,
  Heart, Mail, MapPin, MessageCircle, MessagesSquare, Mountain, Phone, ShieldCheck, Ship, Umbrella, Users,
} from 'lucide-react';
import { COMPANY } from '../data/content';
import { ALL_DESTINATIONS } from '../data/destinations';
import DestinationExplorer from '../components/DestinationExplorer';
import { EASE, Reveal } from '../components/motion';
import { submitFormQuiet } from '../lib/api';

const img = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const wa = (msg: string) => `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;

const EXPERIENCES = [
  { icon: Camera, title: 'Safari & wildlife', image: 247502, text: 'Dawn game drives, walking safaris and sundowners where the only traffic is elephants.' },
  { icon: Umbrella, title: 'Island escapes', image: 3581916, text: 'Barefoot luxury on quiet shores — swim, sail and do gloriously little.' },
  { icon: Heart, title: 'Honeymoons', image: 1010657, text: 'Private, unhurried journeys built around the two of you, from first call to final sunset.' },
  { icon: Mountain, title: 'Guided adventures', image: 888734, text: 'Highland trails, crater lakes and viewpoint lodges with guides who know every path.' },
];

const WHY = [
  { icon: MapPin, title: 'Based in Abuja, travelling everywhere', text: 'A registered Nigerian company with an office you can walk into — and partners on the ground at every destination.' },
  { icon: ShieldCheck, title: 'Visas handled with your trip', text: 'Our mobility team prepares your applications alongside your itinerary, so paperwork never ambushes your plans.' },
  { icon: Compass, title: 'Tailor-made, not off-the-shelf', text: 'Every route is drawn around your dates, budget and pace. No copy-paste packages, no rushed group timetables.' },
  { icon: MessagesSquare, title: 'One contact, start to finish', text: 'The consultant who plans your trip stays your point person while you travel — one thread, no hand-offs.' },
];

const FAQS = [
  { q: 'How do I book a trip?', a: 'Pick a destination and tap Book now, or book a consultation (₦20,000) and we’ll shape the journey with you. Nothing is confirmed until we’ve agreed your itinerary and dates together.' },
  { q: 'Can you handle my visa and flights too?', a: 'Yes — that is home ground for us. Travel & Global Mobility is a core Dresberg division, so visas, flights and hotels are planned as one joined-up trip.' },
  { q: 'When is the best time for a safari?', a: 'It depends on the country and what you want to see — migration season, calving season and the green season each do something different. Tell us your month and we’ll match the right place to it.' },
  { q: 'Do you arrange group and corporate trips?', a: 'We do — family reunions, faith groups, school tours and company retreats. Share your group size in the booking bar above and we’ll build around it.' },
];

const HERO_SLIDES = [
  { image: 3601426, caption: 'Kenya', sub: 'Masai Mara & Nairobi', alt: 'Elephants grazing before Mount Kilimanjaro at sunset' },
  { image: 247502, caption: 'African Safari', sub: 'Big cats, up close', alt: 'A lion resting in golden grassland' },
  { image: 457882, caption: 'Zanzibar', sub: 'Tanzanian coast', alt: 'Turquoise lagoon and white-sand beach in Zanzibar' },
  { image: 1805139, caption: 'Türkiye', sub: 'Cappadocia balloon sunrise', alt: 'Hot-air balloons drifting over Cappadocia fairy chimneys at sunrise' },
  { image: 3225538, caption: 'Cape Town', sub: 'Table Mountain by cable car', alt: 'Cable car ascending a green mountainside towards Table Mountain' },
  { image: 1526493, caption: 'Dubai', sub: 'A modern skyline', alt: 'Glass towers of Dubai rising against a blue sky' },
  { image: 1054218, caption: 'Morocco', sub: 'Sahara dunes', alt: 'Golden sand dunes of the Sahara desert in Morocco' },
  { image: 1010657, caption: 'Honeymoons', sub: 'Just the two of you', alt: 'A couple holding hands on a beach at sunset' },
  { image: 3555615, caption: 'Alpine Lakes', sub: 'Mountain escapes', alt: 'A turquoise alpine lake beneath snow-capped peaks' },
  { image: 290386, caption: 'Coastal Escapes', sub: 'Harbours at golden hour', alt: 'Boats moored in a coastal harbour town at sunset' },
];

const DUBAI_SLIDES = [
  { src: '/images/dubai/01-downtown.webp', caption: 'Downtown Dubai & the Burj Khalifa', alt: 'Downtown Dubai skyline with the Burj Khalifa at dusk' },
  { src: '/images/dubai/02-burj-khalifa.webp', caption: 'The Burj Khalifa, up close', alt: 'The Burj Khalifa rising into a clear blue sky' },
  { src: '/images/dubai/03-dubai-fountain.webp', caption: 'The Dubai Fountain show', alt: 'The Dubai Fountain performing at night in Downtown Dubai' },
  { src: '/images/dubai/04-dubai-mall.webp', caption: 'The Dubai Mall', alt: 'Inside The Dubai Mall, a grand multi-level shopping atrium' },
  { src: '/images/dubai/05-marina-night.webp', caption: 'Dubai Marina at night', alt: 'Dubai Marina towers lit up at night' },
  { src: '/images/dubai/06-burj-al-arab.webp', caption: 'Burj Al Arab at sunset', alt: 'Burj Al Arab hotel on Jumeirah beach at sunset' },
  { src: '/images/dubai/07-atlantis.webp', caption: 'Atlantis, The Palm Jumeirah', alt: 'Atlantis The Palm resort on Palm Jumeirah seen from the beach' },
  { src: '/images/dubai/08-dubai-creek.webp', caption: 'Dubai Creek & a traditional abra', alt: 'A traditional abra boat on Dubai Creek with the Deira skyline behind' },
  { src: '/images/dubai/09-miracle-garden.webp', caption: 'Dubai Miracle Garden', alt: 'Colourful floral displays at Dubai Miracle Garden' },
  { src: '/images/dubai/10-jumeirah-beach.webp', caption: 'Jumeirah Beach', alt: 'People relaxing on Jumeirah Beach with the Burj Al Arab behind' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Tourism() {
  const [where, setWhere] = useState(ALL_DESTINATIONS[0].name);
  const [month, setMonth] = useState('June');
  const [travellers, setTravellers] = useState('2 travellers');
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [dubaiIdx, setDubaiIdx] = useState(0);
  const [dubaiPaused, setDubaiPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    HERO_SLIDES.forEach((s) => { const im = new Image(); im.src = img(s.image, 1920); });
    DUBAI_SLIDES.forEach((s) => { const im = new Image(); im.src = s.src; });
  }, []);

  useEffect(() => {
    if (heroPaused || reduceMotion) return;
    const id = setTimeout(() => setHeroIdx((i) => (i + 1) % HERO_SLIDES.length), 6000);
    return () => clearTimeout(id);
  }, [heroIdx, heroPaused, reduceMotion]);

  useEffect(() => {
    if (dubaiPaused || reduceMotion) return;
    const id = setTimeout(() => setDubaiIdx((i) => (i + 1) % DUBAI_SLIDES.length), 4500);
    return () => clearTimeout(id);
  }, [dubaiIdx, dubaiPaused, reduceMotion]);

  const hero = HERO_SLIDES[heroIdx];
  const dubai = DUBAI_SLIDES[dubaiIdx];

  const bookMsg = `Hello Dresberg, I'd like to book a trip to ${where} in ${month} for ${travellers}. Please share the itinerary and price.`;

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-deep text-white">
        <AnimatePresence initial={false}>
          <motion.img
            key={hero.image}
            src={img(hero.image, 1920)}
            alt={hero.alt}
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.1, ease: EASE }, scale: { duration: 7, ease: 'linear' } }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/35 to-deep/20" aria-hidden />
        <div className="relative mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-end px-4 pb-14 pt-36 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 }} className="max-w-3xl">
            <p className="text-sm font-semibold text-sun">Dresberg Tourism</p>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
              See the world,<br />beautifully handled.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Tailor-made holidays across Nigeria, Africa and beyond — visas, flights and stays planned as one journey, from our Abuja office to wherever you’re headed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#destinations" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                Browse destinations <ArrowRight className="h-4 w-4" />
              </a>
              <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20">
                Book a consultation
              </a>
            </div>
          </motion.div>

          {/* Booking bar */}
          <motion.form
            initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.35 }}
            className="mt-12 grid gap-3 rounded-3xl bg-white p-4 text-deep shadow-card sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-end"
            onSubmit={(e) => { e.preventDefault(); submitFormQuiet('tourism', { destination: where, month, travellers, message: bookMsg }); window.open(wa(bookMsg), '_blank', 'noopener,noreferrer'); }}
          >
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-600"><MapPin className="h-4 w-4 text-coral-deep" /> Where to?</span>
              <select value={where} onChange={(e) => setWhere(e.target.value)} className="w-full rounded-2xl border border-black/10 bg-cream px-4 py-3 font-semibold text-deep outline-none focus:border-coral">
                {ALL_DESTINATIONS.map((d) => <option key={d.name} value={d.name}>{d.name} — {d.place}</option>)}
                <option>Somewhere tailor-made</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-600"><CalendarCheck className="h-4 w-4 text-coral-deep" /> Travel month</span>
              <select value={month} onChange={(e) => setMonth(e.target.value)} className="w-full rounded-2xl border border-black/10 bg-cream px-4 py-3 font-semibold text-deep outline-none focus:border-coral">
                {MONTHS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 flex items-center gap-1.5 text-sm font-semibold text-slate-600"><Users className="h-4 w-4 text-coral-deep" /> Travellers</span>
              <select value={travellers} onChange={(e) => setTravellers(e.target.value)} className="w-full rounded-2xl border border-black/10 bg-cream px-4 py-3 font-semibold text-deep outline-none focus:border-coral">
                <option>1 traveller</option><option>2 travellers</option><option>3–4 travellers</option><option>5+ travellers</option><option>A group</option>
              </select>
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
              Book now <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.form>

          {/* Rotating hero caption + slide controls */}
          <div
            className="mt-5 flex flex-wrap items-center justify-between gap-3"
            onMouseEnter={() => setHeroPaused(true)}
            onMouseLeave={() => setHeroPaused(false)}
            onFocus={() => setHeroPaused(true)}
            onBlur={() => setHeroPaused(false)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={hero.image}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="text-sm text-white/85"
                aria-live="polite"
              >
                <span className="font-display text-base font-bold text-white">{hero.caption}</span>
                <span className="mx-2 text-white/50" aria-hidden>·</span>
                {hero.sub}
              </motion.p>
            </AnimatePresence>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((slide, i) => (
                <button
                  key={slide.image}
                  onClick={() => setHeroIdx(i)}
                  aria-label={`Show ${slide.caption} photo`}
                  aria-current={i === heroIdx}
                  className={`h-2 rounded-full backdrop-blur transition-all duration-500 ${i === heroIdx ? 'w-8 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destinations — region tabs + sliding carousel */}
      <DestinationExplorer />

      {/* Cruise ship trips — available on request */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#0A1230] text-white shadow-card">
              {/* The ship photo drifts very slowly so the card feels at sea.
                  On phones it is a full-width picture at the top of the card; from
                  lg it fills the card entire, with the ship on the right. */}
              <motion.img
                src="/images/cruise-ship.webp"
                alt="A cruise liner gliding across calm open water under a clear sky"
                loading="lazy"
                animate={reduceMotion ? undefined : { scale: [1.02, 1.08, 1.02] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-x-0 top-0 h-52 w-full object-cover object-center sm:h-72 lg:inset-0 lg:h-full lg:object-[60%_45%]"
              />
              <div
                className="absolute inset-x-0 top-0 h-52 bg-gradient-to-t from-[#0A1230] via-[#0A1230]/25 via-45% to-transparent sm:h-72 lg:hidden"
                aria-hidden
              />
              {/* Desktop: navy scrim on the reading side, clearing to show the ship */}
              <div
                className="absolute inset-0 hidden bg-gradient-to-r from-[#0A1230] via-[#0E1738]/85 via-50% to-transparent lg:block"
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 hidden h-44 bg-gradient-to-t from-[#0A1230] to-transparent lg:block" aria-hidden />

              <div className="relative z-10 flex flex-col justify-center px-6 pb-52 pt-[12.5rem] sm:px-10 sm:pb-36 sm:pt-[17.5rem] lg:min-h-[34rem] lg:px-14 lg:pb-36 lg:pt-16">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-200 ring-1 ring-white/20 backdrop-blur">
                    <Ship className="h-4 w-4" /> Available on request
                  </span>
                  <h2 className="mt-5 font-display text-[2rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
                    Cruise Ship Trips
                  </h2>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-sky-50/95 sm:mt-5 sm:text-lg">
                    Ready to explore the world by sea? Enjoy exciting cruise ship experiences tailored to your travel
                    preferences. Cruise ship trips are available upon request. For enquiries, reservations and further
                    information, please contact us through any of our official communication channels.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={wa("Hello Dresberg, I'd like to enquire about cruise ship trips.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-[#1A2456] shadow-card transition hover:bg-sun"
                    >
                      Enquire on WhatsApp
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </a>
                    <Link
                      to="/contact"
                      className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20"
                    >
                      Contact the team
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Glass contact strip anchored to the waterline */}
              <div className="absolute inset-x-3 bottom-3 z-20 sm:inset-x-6 sm:bottom-6 lg:inset-x-10 lg:bottom-8">
                <ul className="grid overflow-hidden rounded-[1.35rem] border border-white/15 bg-[#0A1230]/70 backdrop-blur-md sm:grid-cols-3 sm:bg-[#0A1230]/55">
                  {[
                    { icon: Phone, label: 'Call us', value: COMPANY.phoneDisplay, href: COMPANY.phoneHref },
                    { icon: MessageCircle, label: 'WhatsApp', value: 'Message the team', href: COMPANY.whatsapp, external: true },
                    { icon: Mail, label: 'Email', value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                  ].map((c) => (
                    <li
                      key={c.label}
                      className="border-b border-white/10 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
                    >
                      <a
                        href={c.href}
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-white/[0.07] sm:px-5 sm:py-4"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-400/20 text-sky-100 ring-1 ring-white/10 sm:h-10 sm:w-10">
                          <c.icon className="h-4.5 w-4.5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.65rem] font-bold uppercase tracking-[0.16em] text-sky-200/80">
                            {c.label}
                          </span>
                          <span className="block truncate text-sm font-semibold text-white">{c.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experiences */}
      <section className="bg-sand/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold text-coral-deep">Ways to travel</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-deep sm:text-5xl">Experiences, not just places</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCES.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-black/[0.07] bg-white shadow-card">
                  <div className="relative h-44 overflow-hidden">
                    <img src={img(x.image, 900)} alt={x.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
                    <span className="absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-card">
                      <x.icon className="h-5 w-5 text-coral-deep" />
                    </span>
                  </div>
                  <div className="flex grow flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-deep">{x.title}</h3>
                    <p className="mt-2 grow leading-relaxed text-slate-600">{x.text}</p>
                    <a href={wa(`Hello Dresberg, I'm interested in ${x.title.toLowerCase()}. Please share ideas and prices.`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep hover:gap-2.5 transition-all">
                      Plan it with us <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey spotlight */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div
              className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-card sm:aspect-[5/4] lg:aspect-[4/5]"
              onMouseEnter={() => setDubaiPaused(true)}
              onMouseLeave={() => setDubaiPaused(false)}
              onFocus={() => setDubaiPaused(true)}
              onBlur={() => setDubaiPaused(false)}
            >
              <AnimatePresence initial={false}>
                <motion.img
                  key={dubai.src}
                  src={dubai.src}
                  alt={dubai.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1.09 }}
                  exit={{ opacity: 0 }}
                  transition={{ opacity: { duration: 1.1, ease: EASE }, scale: { duration: 5, ease: 'linear' } }}
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-deep/70 via-deep/25 to-transparent p-4 pt-12">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={dubai.caption}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="rounded-full bg-deep/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur"
                    aria-live="polite"
                  >
                    {dubai.caption}
                  </motion.span>
                </AnimatePresence>
                <div className="flex shrink-0 items-center gap-1.5 pb-1.5">
                  {DUBAI_SLIDES.map((slide, i) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => setDubaiIdx(i)}
                      aria-label={`Show ${slide.caption} photo`}
                      aria-current={i === dubaiIdx}
                      className={`h-2 rounded-full backdrop-blur transition-all duration-500 ${i === dubaiIdx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm font-semibold text-coral-deep">Journey spotlight</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-deep sm:text-5xl">Dubai, from skyline to desert</h2>
            <p className="mt-4 leading-relaxed text-slate-600">A tailor-made escape the way we like to build them: iconic skylines by day, souks and creeks at golden hour, and a desert evening under the stars.</p>
            <ul className="mt-8 space-y-5">
              {[
                ['Days 1–2 · Downtown Dubai', 'Burj Khalifa views, the Dubai Fountain and an evening in Dubai Mall, with dinner overlooking the lake.'],
                ['Days 3–4 · Old Dubai & the Marina', 'Cross Dubai Creek by abra, wander the gold and spice souks, then sunset at the Marina and JBR.'],
                ['Days 5–7 · Desert & Palm Jumeirah', 'Palm Jumeirah and Atlantis by day, then a desert safari — dune drive, barbecue dinner and falcon shows under night skies.'],
              ].map(([h, t]) => (
                <li key={h} className="flex gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-coral/15 text-coral-deep"><Compass className="h-4 w-4" /></span>
                  <div><h3 className="font-display font-bold text-deep">{h}</h3><p className="mt-1 leading-relaxed text-slate-600">{t}</p></div>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={wa("Hello Dresberg, I'd like to book the Dubai journey (skyline to desert). Please share dates and prices.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                Book this journey <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link to="/services#travel" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-7 py-3.5 font-bold text-deep transition hover:border-coral/50">
                All travel services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works + why */}
      <section className="bg-sand/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold text-coral-deep">How it works</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-deep sm:text-5xl">Three steps to wheels-up</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { icon: CalendarCheck, title: 'Tell us the trip', text: 'Tap Book now anywhere on this page, or book a consultation. Dates, budget, dream list — two minutes is plenty to start.' },
              { icon: Compass, title: 'We craft & book it', text: 'Your consultant draws the route and handles visas, flights and stays, then sends one clear itinerary and price.' },
              { icon: MessagesSquare, title: 'Travel, supported', text: 'One contact from first call to final touchdown, with help on the road if plans shift. You just enjoy the trip.' },
            ].map((step, i) => (
              <Reveal key={step.title} delay={i * 0.08} className="h-full">
                <div className={`group relative h-full overflow-hidden rounded-[1.75rem] border p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-coral/30 hover:shadow-glow sm:p-8 ${i === 1 ? 'border-[#B9D4F2] bg-[#DCEBFA]' : i === 2 ? 'border-white/10 bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F]' : 'border-black/[0.06] bg-white'}`}>
                  <span aria-hidden className={`pointer-events-none absolute -right-2 -top-4 font-display text-[5.5rem] font-extrabold leading-none transition-colors duration-500 ${i === 2 ? 'text-white/[0.14] group-hover:text-sun/30' : 'text-deep/[0.08] group-hover:text-coral/20'}`}>0{i + 1}</span>
                  <span className={`relative flex h-12 w-12 items-center justify-center rounded-2xl shadow-glow transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3 ${i === 2 ? 'bg-white text-[#2C3E7A]' : 'bg-[#3D5A99] hover:bg-[#344E85] text-white'}`}>
                    <step.icon className="h-6 w-6" />
                  </span>
                  <h3 className={`relative mt-5 font-display text-[1.35rem] font-bold ${i === 2 ? 'text-white' : 'text-deep'}`}>{step.title}</h3>
                  <p className={`relative mt-2.5 text-[15px] leading-relaxed ${i === 1 ? 'text-slate-700' : i === 2 ? 'text-[#E6EEF9]' : 'text-slate-600'}`}>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <Reveal className="h-full">
              <div className="lg:sticky lg:top-28">
                <p className="text-sm font-semibold text-coral-deep">Why Dresberg</p>
                <h2 className="mt-3 font-display text-4xl font-extrabold text-deep">Travel with a team, not a call centre</h2>
                <p className="mt-4 leading-relaxed text-slate-600">Tourism sits inside Travel & Global Mobility — one of our live divisions — so the people planning your holiday are the same people who handle visas and study placements every day.</p>
                <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] p-6 shadow-card">
                  <p className="font-display text-lg font-bold text-white">Talk it through first — no commitment</p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[#E6EEF9]">A two-minute call is often enough to price a trip properly, dates, visas and all.</p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a href={wa('Hello Dresberg, I would like to talk through a trip before booking.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1A2456] shadow-glow transition hover:bg-[#E6EEF9]">
                      Chat with a consultant <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <a href={`tel:${COMPANY.phoneHref.replace('tel:', '')}`} className="text-sm font-bold text-white hover:text-sun">{COMPANY.phoneDisplay}</a>
                  </div>
                </div>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2">
              {WHY.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.06} className="h-full">
                  <div className={`group h-full rounded-[1.5rem] border p-6 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-brand-deep/30 sm:p-7 ${i === 1 ? 'border-[#B9D4F2] bg-[#DCEBFA]' : i === 3 ? 'border-white/10 bg-gradient-to-br from-[#2C3E7A] to-[#46679F]' : 'border-black/[0.06] bg-white'}`}>
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-500 ${i === 3 ? 'bg-white text-[#2C3E7A] group-hover:bg-white/85' : 'bg-brand-deep/10 text-brand-deep group-hover:bg-brand-deep group-hover:text-white'}`}>
                      <w.icon className="h-5 w-5" />
                    </span>
                    <h3 className={`mt-4 font-display text-lg font-bold ${i === 3 ? 'text-white' : 'text-deep'}`}>{w.title}</h3>
                    <p className={`mt-2 text-[15px] leading-relaxed ${i === 1 ? 'text-slate-700' : i === 3 ? 'text-[#E6EEF9]' : 'text-slate-600'}`}>{w.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-sm font-semibold text-coral-deep">Good questions</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-deep">Before you book</h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {FAQS.map((f) => (
              <Reveal key={f.q}>
                <details className="group rounded-2xl border border-black/[0.07] bg-white px-6 py-5 shadow-card open:border-coral/40">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-deep [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-coral-deep transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Book now CTA */}
      <section className="relative overflow-hidden bg-deep text-white">
        <img src={img(1642125, 1920)} alt="Turquoise island coast from above" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-deep/90 via-deep/60 to-deep/25" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Your next story starts with a date.</h2>
            <p className="mt-4 leading-relaxed text-white/85">Tell us where and when — we’ll come back with a route and a price. Prefer to talk it through first? Book the ₦20,000 consultation and bring your questions.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={wa('Hello Dresberg, I’d like to book a tourism trip. Please help me plan it.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                Book now <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-bold text-white ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20">
                Book consultation (₦20,000)
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
