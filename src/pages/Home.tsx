import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Compass, GraduationCap, Handshake, Plane, ShoppingBag,
  Sprout, Building2, LineChart, Cpu, Leaf, Sparkles, CheckCircle2,
} from 'lucide-react';
import Globe3D from '../components/Globe3D';
import { Counter, EASE, Reveal, SplitWords, TiltCard } from '../components/motion';
import { Marquee, SectionHeading } from '../components/shared';
import { COMPANY, HERO_IMAGES, HOME_SERVICES, SERVICES, STATS, VALUES } from '../data/content';
import { POSTS } from '../data/blog';
import { useState, useEffect } from 'react';

const SERVICE_ICONS: Record<string, typeof Plane> = {
  travel: Plane,
  ecommerce: ShoppingBag,
  agribusiness: Sprout,
  ict: Cpu,
  trade: LineChart,
  realestate: Building2,
};

function useHeroImages() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % HERO_IMAGES.length), 6000);
    return () => clearInterval(t);
  }, []);
  return [idx, setIdx] as const;
}

export default function Home() {
  const [activeImg, setActiveImg] = useHeroImages();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const globeY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const springY = useSpring(globeY, { stiffness: 60, damping: 20 });

  const featuredPosts = POSTS.slice(0, 3);

  return (
    <div className="relative">
      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="relative flex min-h-svh items-center overflow-hidden pb-24 pt-32">
        {/* rotating crossfade backdrop */}
        <AnimatePresence mode="popLayout">
          <motion.img
            key={activeImg}
            src={HERO_IMAGES[activeImg].url}
            alt=""
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 0.32, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/55 to-ink" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgba(45,212,191,0.16),transparent_65%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_75%,rgba(99,102,241,0.14),transparent_60%)]" aria-hidden />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-bright"
            >
              <Sparkles className="h-3.5 w-3.5" /> Dresberg Global Limited · Est. Abuja, Nigeria
            </motion.span>

            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-[4.2rem]">
              <SplitWords text="Driving Innovation." delay={0.15} />
              <br />
              <span className="text-gradient">
                <SplitWords text="Connecting Opportunities." delay={0.45} />
              </span>
              <br />
              <SplitWords text="Transforming Lives Globally." delay={0.85} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200"
            >
              From visa advisory and study abroad to e-commerce, agribusiness and international trade —
              one diversified group, one promise: <strong className="text-white">opportunities beyond borders</strong>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <motion.a
                href={COMPANY.selar}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-7 py-3.5 font-bold text-white shadow-glow"
              >
                Book Free Visa Consultation <ArrowRight className="h-4 w-4" />
              </motion.a>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-white transition hover:bg-white/15">
                  Explore Our Services <ArrowUpRight className="h-4 w-4 text-brand-bright" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300"
            >
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 text-brand-bright" /> RC-registered Nigerian company</span>
              <span className="inline-flex items-center gap-1.5"><Handshake className="h-4 w-4 text-brand-bright" /> Partner with us</span>
              <span className="inline-flex items-center gap-1.5"><Compass className="h-4 w-4 text-brand-bright" /> 25+ countries reached</span>
            </motion.div>
          </div>

          {/* 3D globe */}
          <motion.div style={{ y: springY }} className="relative mx-auto aspect-square w-full max-w-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
              className="h-full w-full"
            >
              <Globe3D className="h-full w-full" />
            </motion.div>

            {/* floating glass chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute -left-2 top-10 sm:left-2"
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white"><Plane className="h-5 w-5" /></span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold text-white">Global Mobility</span>
                  <span className="block text-xs text-slate-300">Visas · Study · Tourism</span>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute -right-2 bottom-14 [animation-delay:1.2s] sm:right-2"
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white"><ShoppingBag className="h-5 w-5" /></span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold text-white">E-Commerce</span>
                  <span className="block text-xs text-slate-300">Open 9 AM – 9 PM daily</span>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute bottom-2 left-8 [animation-delay:2.4s]"
            >
              <div className="glass flex items-center gap-2.5 rounded-full px-4 py-2.5 shadow-card">
                <GraduationCap className="h-4 w-4 text-gold" />
                <span className="text-xs font-bold text-white">Study abroad programs</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* hero index dots for backdrop */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2" aria-hidden>
          {HERO_IMAGES.map((img, i) => (
            <button
              key={img.title}
              onClick={() => setActiveImg(i)}
              aria-label={`Show ${img.title}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === activeImg ? 'w-10 bg-brand-bright' : 'w-4 bg-white/30 hover:bg-white/60'}`}
            />
          ))}
        </div>
      </section>

      <Marquee items={['Travel & Global Mobility', 'E-Commerce', 'Agribusiness', 'Real Estate', 'ICT & Innovation', 'Learning & Development', 'International Trade & Logistics']} />

      {/* ---------- SERVICES ---------- */}
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What we do"
            title={<>Seven divisions. <span className="text-gradient">One global promise.</span></>}
            lead="A diversified group built to connect Nigeria to the world — and the world to Nigeria. Two divisions are live today; five more are launching soon."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((s, i) => {
              const service = SERVICES.find((x) => x.id === s.serviceId)!;
              const Icon = SERVICE_ICONS[s.serviceId] ?? Sparkles;
              return (
                <TiltCard key={s.title} className={i === 5 ? 'lg:last:col-span-1' : ''}>
                  <Link
                    to={`/services#${service.id}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 shadow-card transition-colors hover:border-brand-bright/40"
                  >
                    <div className={`absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${service.accent} opacity-25 blur-2xl transition-opacity duration-500 group-hover:opacity-50`} aria-hidden />
                    <span className={`relative grid h-13 w-13 place-items-center rounded-2xl bg-gradient-to-br ${service.accent} p-3.5 text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="relative mt-6 font-display text-xl font-bold text-white">{s.title}</h3>
                    <p className="relative mt-3 flex-1 text-sm leading-relaxed text-slate-300">{s.description}</p>
                    <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-bright">
                      Discover more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    {service.status === 'coming-soon' && (
                      <span className="absolute right-5 top-5 rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-gold">Coming soon</span>
                    )}
                  </Link>
                </TiltCard>
              );
            })}
          </div>
          <Reveal delay={0.1} className="mt-10 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-navy-800/60 via-navy-900 to-navy-800/60 py-16">
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-3 xl:grid-cols-6 lg:px-8">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07} y={20}>
              <div className="text-center">
                <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-bright">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- WHY / VALUES ---------- */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Why Dresberg"
                title={<>Built on values.<br /><span className="text-gradient">Driven by people.</span></>}
                lead="Every division shares one operating system: integrity in execution, excellence in service, and a relentless focus on the client on the other side of the screen."
              />
              <div className="mt-10 space-y-4">
                {[
                  ['Registered & accountable', 'A duly registered Nigerian limited company, reachable at our Abuja head office any weekday.'],
                  ['End-to-end guidance', 'From first consultation to arrival — documents, bookings and follow-through handled for you.'],
                  ['Global network', 'Partners and pathways across 25+ countries, with local expertise at home.'],
                ].map(([t, d], i) => (
                  <Reveal key={t} delay={i * 0.1} y={20}>
                    <div className="flex gap-4 rounded-2xl glass p-5">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-bright" />
                      <div>
                        <h3 className="font-display font-bold text-white">{t}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">{d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.05} y={28}>
                  <div className={`group h-full rounded-3xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 ${i % 2 === 0 ? 'bg-white/[0.04]' : 'bg-gradient-to-br from-brand/15 to-sky-600/10'}`}>
                    <Leaf className="h-6 w-6 text-brand-bright transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{v.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FEATURED INSIGHTS ---------- */}
      <section className="relative border-t border-white/10 bg-white/[0.02] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading align="left" eyebrow="Insights" title={<>From the <span className="text-gradient">Dresberg journal</span></>} />
            <Reveal delay={0.15}>
              <Link to="/blog" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15">
                All articles <ArrowRight className="h-4 w-4 text-brand-bright" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <TiltCard key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="group block h-full overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-card">
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 rounded-full bg-brand/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{post.category}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{post.date} · {post.readTime}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white transition group-hover:text-brand-bright">{post.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-bright">
                      Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden py-24 sm:py-28">
        <img src="https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-navy-950/80 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
              Ready to go <span className="text-gradient">beyond borders?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
              Book a consultation, explore a service, or partner with us on your next venture.
              The world is closer than you think.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                Book Consultation ({COMPANY.selarFee}) <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-white transition hover:bg-white/15">
                Talk to our team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
