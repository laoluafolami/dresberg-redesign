import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, User, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { EASE, Reveal, TiltCard } from '../components/motion';
import { POSTS } from '../data/blog';
import { COMPANY } from '../data/content';
import { useState } from 'react';

export default function BlogPost() {
  const { slug } = useParams();
  const post = POSTS.find((p) => p.slug === slug);
  const [shared, setShared] = useState(false);

  if (!post) return <Navigate to="/blog" replace />;

  const related = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: post.title, url }); } catch { /* user cancelled */ }
    } else {
      try { await navigator.clipboard.writeText(url); setShared(true); setTimeout(() => setShared(false), 2500); } catch { /* clipboard unavailable */ }
    }
  };

  return (
    <div>
      {/* header */}
      <section className="relative overflow-hidden pb-16 pt-40">
        <motion.img
          src={post.image}
          alt=""
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/75 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Link to="/blog" className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-white transition hover:bg-white/15">
              <ArrowLeft className="h-4 w-4 text-brand-bright" /> All insights
            </Link>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="mt-8 inline-block rounded-full bg-brand/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white"
          >
            {post.category}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl"
          >
            {post.title}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-200"
          >
            <span className="inline-flex items-center gap-2"><User className="h-4 w-4 text-brand-bright" /> {post.author}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-bright" /> {post.date}</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-brand-bright" /> {post.readTime}</span>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 font-bold text-white transition hover:bg-white/15">
              <Share2 className="h-4 w-4 text-brand-bright" /> {shared ? 'Link copied!' : 'Share'}
            </button>
          </motion.div>
        </div>
      </section>

      {/* body */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xl font-medium leading-relaxed text-slate-100">{post.excerpt}</p>
          </Reveal>
          {post.body.map((para, i) => (
            <Reveal key={i} delay={0.05} y={18}>
              <p className="mt-6 leading-[1.85] text-slate-300">{para}</p>
            </Reveal>
          ))}

          <Reveal delay={0.1} className="mt-12">
            <div className="rounded-[2rem] border border-brand-bright/25 bg-gradient-to-br from-brand/15 to-sky-600/10 p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-white">Planning a move, trip or venture?</h3>
              <p className="mx-auto mt-3 max-w-xl text-slate-200">
                Talk to the Dresberg team — first consultations are free, and structured visa assessments start at {COMPANY.selarFee}.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
                  Book a consultation <ArrowRight className="h-4 w-4" />
                </a>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-white transition hover:bg-white/15">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* related */}
      <section className="border-t border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-white">Keep <span className="text-gradient">reading</span></h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <TiltCard key={p.slug}>
                <Link to={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-card">
                  <div className="relative h-44 overflow-hidden">
                    <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 to-transparent" aria-hidden />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{p.date} · {p.readTime}</p>
                    <h3 className="mt-2 font-display text-lg font-bold text-white transition group-hover:text-brand-bright">{p.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-bright">
                      Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
