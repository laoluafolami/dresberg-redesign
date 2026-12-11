import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock3 } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { EASE, Reveal } from '../components/motion';
import { COMPANY, SERVICES, type Service } from '../data/content';

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const active = service.status === 'active';
  return (
    <motion.article
      id={service.id}
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: EASE, delay: (index % 2) * 0.08 }}
      className="group relative scroll-mt-32 overflow-hidden rounded-[2rem] border border-black/[0.07] bg-white shadow-card"
    >
      <div className="relative h-56 overflow-hidden sm:h-64">
        <img src={service.image} alt={service.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/30 to-transparent" aria-hidden />
        <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-10 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-20`} aria-hidden />
        <span className={`absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold shadow-lg ${active ? 'bg-brand text-white' : 'bg-deep text-cream'}`}>
          {active ? <><CheckCircle2 className="h-3.5 w-3.5" /> Available now</> : <><Clock3 className="h-3.5 w-3.5" /> Coming soon</>}
        </span>
        <span className="absolute bottom-4 right-5 font-display text-5xl font-extrabold text-deep/15">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="p-7 sm:p-9">
        <h3 className="font-display text-2xl font-bold text-deep sm:text-[1.7rem]">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-slate-600">{service.description}</p>

        <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {service.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
              <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-deep" />
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {service.cta ? (
            <a
              href={service.cta.href}
              target={service.cta.external ? '_blank' : undefined}
              rel={service.cta.external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110"
            >
              {service.cta.label} <ArrowRight className="h-4 w-4" />
            </a>
          ) : active ? (
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
              Get started <ArrowRight className="h-4 w-4" />
            </a>
          ) : (
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">
              Join the waitlist <ArrowRight className="h-4 w-4 text-brand-deep" />
            </Link>
          )}
          <Link to="/contact" className="text-sm font-bold text-brand-deep hover:underline">
            Talk to our team
          </Link>
          {service.id === 'travel' && (
            <Link to="/tourism" className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-bold text-white shadow-card transition hover:bg-brand-deep">
              Explore tourism <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
        {service.note && (
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-sand px-4 py-3 text-sm font-medium text-slate-600">
            <Clock3 className="h-4 w-4 shrink-0 text-coral-deep" /> {service.note}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export default function Services() {
  const [filter, setFilter] = useState<'all' | 'available' | 'soon'>('all');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
    }
  }, [location.hash]);

  const visible = SERVICES.filter(
    (s) => filter === 'all' || (filter === 'available' ? s.status === 'active' : s.status === 'coming-soon'),
  );

  return (
    <div>
      <PageHero
        eyebrow="Our services"
        title="Seven divisions. One standard: excellence."
        lead="Travel and e-commerce are live today. Five more divisions are in active development — join the waitlist and be first in line."
        image="https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="relative py-16 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-24 h-96 w-[900px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* filter pills */}
          <Reveal y={18}>
            <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter services">
              {([
                ['all', 'All services'],
                ['available', 'Available now'],
                ['soon', 'Coming soon'],
              ] as const).map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={filter === id}
                  onClick={() => setFilter(id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition ${
                    filter === id ? 'text-deep' : 'glass text-slate-600 hover:text-deep'
                  }`}
                >
                  {filter === id && (
                    <motion.span
                      layoutId="service-filter"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-coral to-sun-deep shadow-glow"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="grid gap-8 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={SERVICES.indexOf(s)} />
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal delay={0.1} className="mt-16">
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading
                eyebrow="Not sure where to start?"
                title={<>Book a <span className="text-gradient">free consultation</span></>}
                lead={`A ${COMPANY.selarFee} visa consultation with our mobility team — credited when you proceed with your application. No obligation, just clarity.`}
              />
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
                  Book now on Selar <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-deep transition hover:bg-white">
                  Ask us anything
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
