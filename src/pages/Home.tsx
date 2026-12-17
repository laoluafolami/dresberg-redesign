import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Compass, GraduationCap, Handshake, Plane,
  Building2, Leaf, Sparkles, Clock3, CheckCircle2, PlaneTakeoff, Store, Wheat, CircuitBoard, Container,
} from 'lucide-react';
import Globe3D from '../components/Globe3D';
import { Counter, EASE, Reveal, SplitWords, TiltCard } from '../components/motion';
import { Marquee, SectionHeading } from '../components/shared';
import { COMPANY, HERO_IMAGES, HOME_SERVICES, SERVICES, STATS, VALUES } from '../data/content';
import { POSTS } from '../data/blog';
import { useState, useEffect } from 'react';

const SERVICE_ICONS: Record<string, typeof Plane> = {
  travel: PlaneTakeoff,
  ecommerce: Store,
  agribusiness: Wheat,
  ict: CircuitBoard,
  trade: Container,
  realestate: Building2,
  learning: GraduationCap,
};

const SERVICE_IMAGES: Record<string, string> = {
  travel: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=900',
  ecommerce: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=900',
  agribusiness: '/images/agri-1.jpg',
  ict: '/images/ict-innovation.jpg',
  learning: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=900',
  trade: 'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=900',
  realestate: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=900',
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
            animate={{ opacity: 0.9, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: EASE }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/75 to-cream/15" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-cream/40" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_78%_35%,rgba(56,189,248,0.30),transparent_65%)]" aria-hidden />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_8%_80%,rgba(14,165,233,0.20),transparent_60%)]" aria-hidden />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="text-sm font-semibold text-brand-deep"
            >
              Dresberg Global Limited, Abuja, Nigeria
            </motion.span>

            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] text-deep sm:text-6xl lg:text-[4.2rem]">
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
              className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600"
            >
              Connecting people, businesses and opportunities across borders and industries — through
              innovation, strategic partnerships and sustainable enterprise.{' '}
              <strong className="text-deep">One diversified group. One vision. Endless possibilities.</strong>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.05 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-6 py-3.5 font-bold text-white shadow-glow">
                  Explore Our Services <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/partnership" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 font-bold text-deep transition hover:bg-white">
                  Partner With Us <ArrowUpRight className="h-4 w-4 text-brand-deep" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600"
            >
              <span className="inline-flex items-center gap-1.5"><BadgeCheck className="h-4 w-4 shrink-0 text-brand-deep" /> <span>Corporate Affairs Commission of Nigeria (CAC) Company registered. {COMPANY.rc}</span></span>
              <Link to="/partnership" className="inline-flex items-center gap-1.5 transition hover:text-deep"><Handshake className="h-4 w-4 text-brand-deep" /> Partner with us</Link>
              <span className="inline-flex items-center gap-1.5"><Compass className="h-4 w-4 text-brand-deep" /> 25+ countries reached</span>
            </motion.div>
          </div>

          {/* 3D globe — free-floating in the hero scene, no card */}
          <motion.div style={{ y: springY }} className="relative mx-auto w-full max-w-[640px] lg:mr-0">
            {/* warm sun-glow the globe sits inside */}
            <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.42)_0%,rgba(14,165,233,0.18)_45%,transparent_70%)] blur-2xl" aria-hidden />
            {/* slow dashed orbit rings */}
            <div className="animate-spin-slow pointer-events-none absolute inset-[2%] rounded-full border-2 border-dashed border-brand/25" aria-hidden />
            <div className="animate-pulse-ring pointer-events-none absolute inset-[16%] rounded-full border border-sun/40" aria-hidden />
            <div className="pointer-events-none absolute inset-[30%] rounded-full border border-coral/25 [transform:rotateX(62deg)]" aria-hidden />

            <motion.div
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.4 }}
              className="relative [filter:drop-shadow(0_36px_44px_rgba(13,148,136,0.28))]"
            >
              <div className="animate-floaty">
                <Globe3D className="aspect-square w-full" />
              </div>
            </motion.div>

            {/* soft levitation shadow */}
            <div className="pointer-events-none absolute bottom-[2%] left-1/2 h-8 w-3/5 -translate-x-1/2 rounded-[100%] bg-deep/25 blur-2xl" aria-hidden />

            {/* floating glass chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute -left-3 top-14 lg:-left-12"
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3D5A99] hover:bg-[#344E85] text-white"><Plane className="h-5 w-5" /></span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold text-deep">Global Mobility</span>
                  <span className="block text-xs text-slate-600">Visas · Study · Tourism</span>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute -right-3 bottom-28 [animation-delay:1.2s] lg:-right-10"
            >
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#3D5A99] hover:bg-[#344E85] text-white"><Wheat className="h-5 w-5" /></span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold text-deep">Agribusiness</span>
                </span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8, ease: EASE }}
              className="animate-floaty absolute -bottom-2 left-1 [animation-delay:2.4s] lg:-left-6"
            >
              <div className="glass flex items-center gap-2.5 rounded-full px-4 py-2.5 shadow-card">
                <GraduationCap className="h-4 w-4 text-sun-deep" />
                <span className="text-xs font-bold text-deep">Study abroad programs</span>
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
              className={`h-2.5 w-2.5 rounded-full transition-[transform,background-color] duration-300 ${i === activeImg ? 'scale-150 bg-coral' : 'bg-deep/25 hover:bg-deep/45'}`}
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
            lead="A diversified group built to connect Nigeria to the world — and the world to Nigeria. Three divisions are live today; four more are launching soon."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_SERVICES.map((s, i) => {
              const service = SERVICES.find((x) => x.id === s.serviceId)!;
              const Icon = SERVICE_ICONS[s.serviceId] ?? Sparkles;
              // The 7th division spans the row so the grid never ends on an orphan card.
              const wide = i === HOME_SERVICES.length - 1;
              return (
                <TiltCard key={s.title} className={wide ? 'h-full sm:col-span-2 lg:col-span-3' : 'h-full'}>
                  <Link
                    to={service.id === 'travel' ? '/tourism' : `/services#${service.id}`}
                    className={`group relative flex h-full overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-card transition-[border-color,box-shadow] duration-300 hover:border-coral/40 hover:shadow-glow ${wide ? 'flex-col md:flex-row' : 'flex-col'}`}
                  >
                    <span className={`relative block shrink-0 overflow-hidden ${wide ? 'h-52 md:h-auto md:w-[44%]' : 'h-44'}`}>
                      <img
                        src={SERVICE_IMAGES[s.serviceId]}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" aria-hidden />
                      {service.status === 'coming-soon' ? (
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-deep/95 px-3 py-1.5 text-[11px] font-semibold text-cream shadow-md">
                          <Clock3 className="h-3 w-3 text-sun" /> Coming soon
                        </span>
                      ) : (
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-deep shadow-md">
                          <BadgeCheck className="h-3.5 w-3.5 text-brand-deep" /> Live now
                        </span>
                      )}
                      <span className="absolute bottom-4 left-6 grid h-12 w-12 place-items-center rounded-2xl bg-white text-coral-deep shadow-card ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </span>
                    </span>
                    <span className={`flex flex-1 flex-col px-6 pb-6 pt-5 ${wide ? 'md:justify-center md:px-11 md:py-10' : ''}`}>
                      <h3 className={`font-display text-xl font-bold leading-snug text-deep ${wide ? 'md:text-3xl' : 'min-h-14'}`}>{s.title}</h3>
                      <p className={`mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 ${wide ? 'md:mt-3.5 md:max-w-xl md:text-base' : ''}`}>{s.description}</p>
                      <span className={`flex items-center justify-between border-t border-black/[0.06] pt-4 ${wide ? 'mt-6 md:mt-8 md:max-w-xl' : 'mt-6'}`}>
                        <span className="text-sm font-bold text-brand-deep">Discover more</span>
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-coral/10 text-coral-deep transition-colors duration-300 group-hover:bg-coral group-hover:text-white">
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </span>
                      </span>
                    </span>
                  </Link>
                </TiltCard>
              );
            })}
          </div>
          <Reveal delay={0.1} className="mt-10 text-center">
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
              View all services <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- STATS ---------- */}
      <section className="relative overflow-hidden border-y border-black/[0.07] bg-gradient-to-r from-sand via-cream to-sand py-16">
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-3 xl:grid-cols-6 lg:px-8">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07} y={20}>
              <div className="text-center">
                <p className="whitespace-nowrap font-display text-4xl font-extrabold text-deep sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-semibold text-brand-deep">{stat.label}</p>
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
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-deep" />
                      <div>
                        <h3 className="font-display font-bold text-deep">{t}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {VALUES.map((v, i) => (
                <Reveal key={v.title} delay={(i % 2) * 0.08 + Math.floor(i / 2) * 0.05} y={28}>
                  <div className="group h-full rounded-3xl border border-black/[0.07] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card">
                    <Leaf className="h-6 w-6 text-brand-deep transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                    <h3 className="mt-4 font-display text-lg font-bold text-deep">{v.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FEATURED INSIGHTS ---------- */}
      <section className="relative border-t border-black/[0.07] bg-white/[0.02] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading align="left" eyebrow="Insights" title={<>From the <span className="text-gradient">Dresberg journal</span></>} />
            <Reveal delay={0.15}>
              <Link to="/blog" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-bold text-deep transition hover:bg-white">
                All articles <ArrowRight className="h-4 w-4 text-brand-deep" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post, i) => (
              <TiltCard key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="group block h-full overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-card">
                  <div className="relative h-48 overflow-hidden">
                    <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden />
                    <span className="absolute left-4 top-4 rounded-full bg-sun/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-deep">{post.category}</span>
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{post.date} · {post.readTime}</p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug text-deep transition group-hover:text-brand-deep">{post.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep">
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
        <img src="https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-cream/85 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-4xl font-extrabold leading-tight text-deep sm:text-5xl">
              Ready to explore <span className="text-gradient">what's possible?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
              Whether you are looking for innovative solutions, exploring new opportunities or seeking
              a strategic business partner, Dresberg is ready to connect with you. Let's build something
              meaningful together.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-6 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                Explore Our Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-deep transition hover:bg-white">
                Talk to our team
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
