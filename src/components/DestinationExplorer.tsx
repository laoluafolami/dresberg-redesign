import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { COMPANY } from '../data/content';
import { REGIONS, destSrc, type Destination } from '../data/destinations';
import { EASE, Reveal } from './motion';

const GAP = 24;

const wa = (msg: string) => `${COMPANY.whatsapp}?text=${encodeURIComponent(msg)}`;

const perViewFor = (width: number) => (width >= 1024 ? 3 : width >= 640 ? 2 : 1);

function DestinationCard({ d, width }: { d: Destination; width: number }) {
  return (
    <article
      style={{ width }}
      className="group relative h-[430px] shrink-0 overflow-hidden rounded-[1.75rem] shadow-card"
    >
      <img
        src={destSrc(d.image, 1200)}
        alt={`${d.name}: ${d.place}`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/35 to-deep/5" aria-hidden />
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-deep backdrop-blur">
        {d.days}
      </span>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-sun">
          <MapPin className="h-3.5 w-3.5 shrink-0" /> {d.place}
        </p>
        <h3 className="mt-1 font-display text-3xl font-extrabold">{d.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{d.blurb}</p>
        <a
          href={wa(`Hello Dresberg, I'd like to book a trip to ${d.name} (${d.place}). Please share the itinerary and price.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-deep transition hover:bg-sun"
        >
          Book now <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}

export default function DestinationExplorer() {
  const [regionIdx, setRegionIdx] = useState(0);
  const [slide, setSlide] = useState(0);
  const [width, setWidth] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const region = REGIONS[regionIdx];
  const perView = perViewFor(width);
  const cardW = width > 0 ? (width - GAP * (perView - 1)) / perView : 0;
  const maxSlide = Math.max(0, region.destinations.length - perView);
  const canSlide = maxSlide > 0;

  useLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      setWidth(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    setSlide((i) => Math.min(i, maxSlide));
  }, [maxSlide]);

  const selectRegion = (i: number) => {
    if (i === regionIdx) return;
    setRegionIdx(i);
    setSlide(0);
  };

  const step = (delta: number) => {
    if (!canSlide) return;
    setSlide((i) => (i + delta + (maxSlide + 1)) % (maxSlide + 1));
  };

  const arrowCls =
    'grid h-11 w-11 place-items-center rounded-full border border-black/10 bg-white text-deep shadow-card transition hover:border-[#3D5A99]/40 hover:bg-[#3D5A99] hover:text-white';

  return (
    <section id="destinations" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-96 w-96 rounded-full bg-coral/10 blur-3xl" aria-hidden />

      <div ref={wrapRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-sm font-semibold text-coral-deep">Where to next</p>
          <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-deep sm:text-5xl">
            Destinations we love to plan
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
            From Abuja, Lagos and Calabar to Paris, Tokyo, New York and Sydney — pick a region and slide through
            where our travellers are heading. Every route is adjusted to your dates, interests and budget.
          </p>
        </Reveal>

        {/* Region tabs */}
        <div className="mt-10 -mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="Destination regions"
            className="relative inline-flex gap-1 rounded-full border border-black/[0.06] bg-white p-1.5 shadow-card"
          >
            {REGIONS.map((r, i) => {
              const active = i === regionIdx;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectRegion(i)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition-colors sm:px-5 ${
                    active ? 'text-white' : 'text-slate-600 hover:text-deep'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="region-pill"
                      className="absolute inset-0 rounded-full bg-[#3D5A99] shadow-glow"
                      transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{r.name}</span>
                  <span className={`relative ml-1.5 text-[11px] font-semibold ${active ? 'text-white/70' : 'text-slate-400'}`}>
                    {r.destinations.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active region panel */}
        <div className="relative mt-8">
          <div className="pointer-events-none absolute -top-16 right-0 select-none overflow-hidden" aria-hidden>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={region.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="block whitespace-nowrap font-display text-[5.5rem] font-extrabold leading-none text-deep/[0.05] sm:text-[8rem]"
              >
                {region.name}
              </motion.span>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={region.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <div className="relative flex flex-wrap items-end justify-between gap-4">
                <p className="max-w-2xl text-base leading-relaxed text-slate-600">
                  <span className="font-display text-lg font-bold text-deep">{region.name}.</span> {region.tagline}
                </p>
                {canSlide && (
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => step(-1)} aria-label="Previous destinations" className={arrowCls}>
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <span className="w-14 text-center text-sm font-bold tabular-nums text-deep" aria-live="polite">
                      {String(slide + 1).padStart(2, '0')} / {String(maxSlide + 1).padStart(2, '0')}
                    </span>
                    <button type="button" onClick={() => step(1)} aria-label="Next destinations" className={arrowCls}>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Sliding track */}
              <div className="mt-6 overflow-hidden pb-1">
                {cardW > 0 && (
                  <motion.div
                    className="flex"
                    style={{ gap: GAP }}
                    animate={{ x: -slide * (cardW + GAP) }}
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 32 }}
                  >
                    {region.destinations.map((d) => (
                      <DestinationCard key={d.name} d={d} width={cardW} />
                    ))}
                  </motion.div>
                )}
              </div>

              {canSlide && (
                <div className="mt-6 flex justify-center gap-2">
                  {Array.from({ length: maxSlide + 1 }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlide(i)}
                      aria-label={`Show destinations ${i + 1} to ${Math.min(i + perView, region.destinations.length)} of ${region.destinations.length}`}
                      aria-current={i === slide}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === slide ? 'w-8 bg-[#3D5A99]' : 'w-4 bg-deep/15 hover:bg-deep/30'
                      }`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-slate-400">
          Destination photos are illustrative. Prefer somewhere not listed? We plan tailor-made trips to any destination —
          just tell us where you have in mind.
        </p>
      </div>
    </section>
  );
}
