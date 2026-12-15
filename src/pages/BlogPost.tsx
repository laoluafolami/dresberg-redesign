import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, ExternalLink, User, Share2 } from 'lucide-react';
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
        <div className="absolute inset-0 bg-gradient-to-b from-cream/90 via-cream/70 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
            <Link to="/blog" className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-bold text-deep transition hover:bg-white">
              <ArrowLeft className="h-4 w-4 text-brand-deep" /> All insights
            </Link>
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="mt-8 inline-block rounded-full bg-sun/95 px-4 py-1.5 text-[11px] font-semibold text-deep"
          >
            {post.category}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-5 font-display text-4xl font-extrabold leading-tight text-deep sm:text-5xl"
          >
            {post.title}
          </motion.h1>
          {post.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.28 }}
              className="mt-4 max-w-2xl text-lg font-medium leading-relaxed text-slate-700"
            >
              {post.subtitle}
            </motion.p>
          )}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600"
          >
            <span className="inline-flex items-center gap-2"><User className="h-4 w-4 text-brand-deep" /> {post.author}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-deep" /> {post.date}</span>
            <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-brand-deep" /> {post.readTime}</span>
            <button onClick={share} className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 font-bold text-deep transition hover:bg-white">
              <Share2 className="h-4 w-4 text-brand-deep" /> {shared ? 'Link copied!' : 'Share'}
            </button>
          </motion.div>
        </div>
      </section>

      {/* body */}
      <section className="pb-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <p className="text-xl font-medium leading-relaxed text-slate-700">{post.excerpt}</p>
          </Reveal>
          {post.body.map((block, i) => (
            <Reveal key={i} delay={0.05} y={18}>
              {typeof block === 'string' ? (
                <p className="mt-6 leading-[1.85] text-slate-600">{block}</p>
              ) : 'heading' in block ? (
                <h2 className="mt-12 font-display text-2xl font-bold leading-snug text-deep sm:text-3xl">{block.heading}</h2>
              ) : (
                <figure className="mt-10">
                  <img src={block.image} alt={block.alt} loading="lazy" className="aspect-[16/9] w-full rounded-[1.75rem] object-cover shadow-card" />
                </figure>
              )}
            </Reveal>
          ))}

          {post.externalUrl && (
            <Reveal delay={0.08} className="mt-10">
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110"
              >
                Read the full article on LinkedIn <ExternalLink className="h-4 w-4" />
              </a>
            </Reveal>
          )}

          {post.tags && post.tags.length > 0 && (
            <Reveal delay={0.1} className="mt-10">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full bg-sky-100 px-3.5 py-1.5 text-xs font-semibold text-[#1A2456] ring-1 ring-sky-200">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal delay={0.1} className="mt-12">
            <div className="rounded-[2rem] border border-coral/30 bg-gradient-to-br from-brand/15 to-sun-deep/15 p-8 text-center">
              <h3 className="font-display text-2xl font-bold text-deep">Planning a move, trip or venture?</h3>
              <p className="mx-auto mt-3 max-w-xl text-slate-600">
                Talk to the Dresberg team — first consultations are free, and structured visa assessments start at {COMPANY.selarFee}.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
                  Book a consultation <ArrowRight className="h-4 w-4" />
                </a>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* related */}
      <section className="border-t border-black/[0.07] bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-deep">Keep <span className="text-gradient">reading</span></h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
{related.map((p, i) => {
              const inner = (<>
                  <div className="relative h-44 overflow-hidden">
                    <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" aria-hidden />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{p.date} · {p.readTime}</p>
                    <h3 className="mt-2 font-display text-lg font-bold text-deep transition group-hover:text-brand-deep">{p.title}</h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep">
                      {p.externalUrl ? 'Read on LinkedIn' : 'Read'} {p.externalUrl ? <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-1" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
                    </span>
                  </div>
</>);
              return (
              <TiltCard key={p.slug}>
                {p.externalUrl ? (
                  <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="group block h-full overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-card">{inner}</a>
                ) : (
                  <Link to={`/blog/${p.slug}`} className="group block h-full overflow-hidden rounded-3xl border border-black/[0.07] bg-white shadow-card">{inner}</Link>
                )}
              </TiltCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
