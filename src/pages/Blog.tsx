import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Clock3, ExternalLink, Search, User } from 'lucide-react';
import { PageHero } from '../components/shared';
import { EASE, Reveal } from '../components/motion';
import { CATEGORIES, POSTS, type Post } from '../data/blog';

function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  const cardBody = (
    <>
        <div className={`relative overflow-hidden ${large ? 'h-72 sm:h-80' : 'h-52'}`}>
          <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/95 via-transparent to-transparent" aria-hidden />
          <span className="absolute left-5 top-5 rounded-full bg-sun/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-deep">
            {post.category}
          </span>
        </div>
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5 text-brand-deep" /> {post.date}</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-brand-deep" /> {post.readTime}</span>
            <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-brand-deep" /> {post.author}</span>
          </div>
          <h3 className={`mt-3 font-display font-bold leading-snug text-deep transition group-hover:text-brand-deep ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
            {post.title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep">
            {post.externalUrl ? 'Read on LinkedIn' : 'Read article'} {post.externalUrl ? <ExternalLink className="h-4 w-4" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
          </span>
        </div>
    </>
  );
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.55, ease: EASE }}
      className={`group overflow-hidden rounded-[1.75rem] border border-black/[0.07] bg-white shadow-card ${large ? 'md:col-span-2' : ''}`}
    >
      {post.externalUrl ? (
        <a href={post.externalUrl} target="_blank" rel="noopener noreferrer" className="block">
          {cardBody}
        </a>
      ) : (
        <Link to={`/blog/${post.slug}`} className="block">
          {cardBody}
        </Link>
      )}
    </motion.article>
  );
}

export default function Blog() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      POSTS.filter((p) => {
        const inCat = category === 'all' || p.category === category;
        const q = query.trim().toLowerCase();
        const inQuery = !q || `${p.title} ${p.subtitle ?? ''} ${p.excerpt} ${p.category} ${(p.tags ?? []).join(' ')}`.toLowerCase().includes(q);
        return inCat && inQuery;
      }),
    [category, query],
  );

  return (
    <div>
      <PageHero
        eyebrow="Insights & journal"
        title="Stories from the global frontier"
        lead="Practical guidance on mobility, study, tourism and trade — written by the Dresberg team, for the journeys you're planning."
        image="https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal y={18}>
            <div className="flex flex-col items-center gap-5">
              <div className="flex w-full max-w-xl items-center gap-2 rounded-full glass p-1.5 pl-5">
                <Search className="h-4.5 w-4.5 shrink-0 text-slate-500" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search insights…"
                  aria-label="Search articles"
                  className="w-full bg-transparent text-sm text-deep placeholder:text-slate-500 focus:outline-none"
                />
                {query && (
                  <button onClick={() => setQuery('')} className="shrink-0 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold text-deep transition hover:bg-white/20">
                    Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Article categories">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    role="tab"
                    aria-selected={category === c.id}
                    onClick={() => setCategory(c.id)}
                    className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition ${category === c.id ? 'text-deep' : 'glass text-slate-600 hover:text-deep'}`}
                  >
                    {category === c.id && (
                      <motion.span
                        layoutId="blog-cat"
                        className="absolute inset-0 rounded-full bg-[#3D5A99] shadow-glow"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <div className="mt-16 rounded-[2rem] glass p-10 text-center">
              <p className="font-display text-xl font-bold text-deep">No articles match your search</p>
              <p className="mt-2 text-slate-600">Try a different keyword — or browse everything.</p>
              <button
                onClick={() => { setQuery(''); setCategory('all'); }}
                className="mt-6 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <motion.div layout className="mt-12 grid gap-7 md:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((post, i) => (
                  <PostCard key={post.slug} post={post} large={i === 0 && category === 'all' && !query} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
