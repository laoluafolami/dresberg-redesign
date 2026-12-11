import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Home } from 'lucide-react';
import { EASE } from '../components/motion';

export default function NotFound() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden px-4 pb-24 pt-32">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_40%,rgba(45,212,191,0.16),transparent_65%)]" aria-hidden />
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative text-center"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto grid h-20 w-20 place-items-center rounded-[1.6rem] bg-gradient-to-br from-brand to-sky-600 shadow-glow"
        >
          <Compass className="h-10 w-10 text-white" />
        </motion.div>
        <h1 className="mt-8 font-display text-7xl font-extrabold text-white sm:text-8xl">
          4<span className="text-gradient">0</span>4
        </h1>
        <p className="mt-4 font-display text-2xl font-bold text-white">You've drifted off the map</p>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-300">
          The page you're looking for doesn't exist — but plenty of global opportunities do. Let's get you back on course.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110">
            <Home className="h-4 w-4" /> Back home
          </Link>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-white transition hover:bg-white/15">
            Explore services <ArrowRight className="h-4 w-4 text-brand-bright" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
