import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { Reveal, SplitWords, EASE } from './motion';

/** Eyebrow + title + lead block used across sections */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = 'center',
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  align?: 'center' | 'left';
}) {
  const centered = align === 'center';
  return (
    <div className={`max-w-3xl ${centered ? 'mx-auto text-center' : ''}`}>
      <Reveal>
        <span className={`inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-bright ${centered ? '' : ''}`}>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Cinematic hero band for sub-pages */
export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-20 pt-40 sm:pb-28">
      <motion.img
        src={image}
        alt=""
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/80 via-navy-950/70 to-ink" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.18),transparent_55%)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-bright"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
          {eyebrow}
        </motion.span>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          <SplitWords text={title} delay={0.15} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-200"
        >
          {lead}
        </motion.p>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
            className="mt-9"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Marquee strip of phrases */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-white/[0.03] py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.2em] text-slate-300">
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-brand-bright" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Floating WhatsApp / Dresbot button with expanding panel */
import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { MessageCircle, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/content';

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-3xl glass shadow-card"
          >
            <div className="bg-gradient-to-r from-brand-deep to-sky-700 px-5 py-4">
              <p className="font-display font-bold text-white">Dresbot Assistant</p>
              <p className="text-xs text-teal-100">Typically replies within minutes</p>
            </div>
            <div className="space-y-3 bg-navy-900/90 p-5 text-sm text-slate-200">
              <p className="rounded-2xl rounded-bl-md bg-white/10 p-3 leading-relaxed">
                Hello! 👋 I'm your Dresberg assistant. Ask about visas, study abroad, e-commerce or any of our
                services — or chat with our team instantly on WhatsApp.
              </p>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 font-bold text-white transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
              <p className="text-center text-xs text-slate-400">
                Prefer email? <a className="font-semibold text-brand-bright hover:underline" href={`mailto:${COMPANY.supportEmail}`}>{COMPANY.supportEmail}</a>
              </p>
              <Link to="/contact" className="flex items-center justify-center gap-1.5 font-semibold text-brand-bright hover:underline">
                Visit our contact page <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileTap={{ scale: 0.92 }}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        className="animate-pulse-ring grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-brand-bright to-sky-600 text-white shadow-glow"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>
  );
}
