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
        <span className="text-sm font-semibold text-coral-deep">{eyebrow}</span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-deep sm:text-4xl lg:text-5xl">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{lead}</p>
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
      <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/60 to-ink" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-cream/60 via-cream/20 to-transparent" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.28),transparent_55%)]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-sm font-semibold text-coral-deep"
        >
          {eyebrow}
        </motion.span>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] text-deep sm:text-5xl lg:text-6xl">
          <SplitWords text={title} delay={0.15} />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
          className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-slate-800"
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
    <div className="relative overflow-hidden border-y border-black/[0.07] bg-white/60 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-semibold text-slate-600">
            {item}
            <span className="h-1.5 w-1.5 rotate-45 bg-coral" />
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

export { Dresbot as ChatWidget } from './dresbot/Dresbot';
