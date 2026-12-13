import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Briefcase, CalendarDays, CheckCircle2, Coins, Globe2, HeartPulse, MapPin, Send, Sparkles, Users } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { EASE, Reveal } from '../components/motion';
import { BENEFITS, DEPARTMENTS, JOBS, type Job } from '../data/jobs';
import { COMPANY } from '../data/content';
import { markFormStart, submitForm } from '../lib/api';

const BENEFIT_ICONS = [Coins, HeartPulse, CalendarDays, Sparkles, Globe2, Users];

function JobCard({ job, index }: { job: Job; index: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.55, ease: EASE, delay: index * 0.05 }}
      className="overflow-hidden rounded-[1.75rem] border border-black/[0.07] bg-white shadow-card"
    >
      <div className="p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-xl font-bold text-deep">{job.title}</h3>
          <span className="rounded-full bg-brand/15 px-3.5 py-1.5 text-xs font-bold text-brand-deep">{job.salary}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-brand-deep" /> {job.type} · {job.experience}</span>
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-brand-deep" /> {job.location}</span>
          <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-brand-deep" /> Posted {job.posted}</span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">{job.description}</p>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="overflow-hidden"
            >
              <h4 className="mt-5 text-xs font-semibold text-brand-deep">Requirements</h4>
              <ul className="mt-3 space-y-2">
                {job.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-deep" /> {r}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            onClick={() => setExpanded((v) => !v)}
            className="rounded-full glass px-5 py-2.5 text-sm font-bold text-deep transition hover:bg-white"
          >
            {expanded ? 'Hide details' : 'View requirements'}
          </button>
          <a
            href="#apply"
            onClick={() => {
              sessionStorage.setItem('dresberg-position', job.title);
              window.dispatchEvent(new CustomEvent('dresberg-select-position', { detail: job.title }));
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-coral to-sun-deep px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
          >
            Apply now <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Careers() {
  const [dept, setDept] = useState('all');
  const jobs = useMemo(() => JOBS.filter((j) => dept === 'all' || j.department === dept), [dept]);

  const [form, setForm] = useState({ name: '', email: '', phone: '', position: '', experience: '', coverLetter: '', resume: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // sync "Apply now" position selection
  useEffect(() => {
    const handler = (e: Event) => {
      const title = (e as CustomEvent<string>).detail;
      setForm((f) => ({ ...f, position: title }));
    };
    window.addEventListener('dresberg-select-position', handler);
    const saved = sessionStorage.getItem('dresberg-position');
    if (saved) setForm((f) => ({ ...f, position: saved }));
    return () => window.removeEventListener('dresberg-select-position', handler);
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => { markFormStart('careers'); }, []);
  const [sending, setSending] = useState(false);
  const [ref, setRef] = useState('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.position) {
      setError('Please add your name, a valid email and select a position.');
      return;
    }
    setError('');
    setSending(true);
    const res = await submitForm('careers', { ...form });
    setSending(false);
    if (res.ok) {
      setRef(res.ref ?? '');
      setSubmitted(true);
      return;
    }
    const text = `Hello Dresberg, I'm ${form.name} (${form.email}) applying for ${form.position}.${form.resume ? ' Resume: ' + form.resume : ''}`;
    window.open(`${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setError('Our form server is not reachable from this preview, so we opened WhatsApp with your application ready to send.');
  };

  const inputCls =
    'w-full rounded-2xl border border-black/[0.07] bg-white/[0.05] px-4 py-3 text-sm text-deep placeholder:text-slate-500 transition focus:border-brand-bright focus:outline-none focus:ring-2 focus:ring-brand/40';

  return (
    <div>
      <PageHero
        eyebrow="Careers at Dresberg"
        title="Build the bridge between Nigeria and the world"
        lead="Join a diversified, growing group where your work touches travel, commerce, food, technology and trade. Your next chapter starts here."
        image="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <a href="#openings" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
          See open roles <ArrowRight className="h-4 w-4" />
        </a>
      </PageHero>

      {/* benefits */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Life at Dresberg" title={<>Perks that <span className="text-gradient">invest in you</span></>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map((b, i) => {
              const Icon = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
              return (
                <Reveal key={b.title} delay={(i % 3) * 0.07} y={26}>
                  <div className="group h-full rounded-3xl glass p-7 transition hover:-translate-y-1">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-coral to-sun-deep text-white shadow-glow transition-transform group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-deep">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* openings */}
      <section id="openings" className="scroll-mt-28 border-t border-black/[0.07] bg-white/[0.02] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Open positions"
            title={<>{jobs.length} role{jobs.length === 1 ? '' : 's'} <span className="text-gradient">waiting for you</span></>}
            lead="Filter by department, expand a role for full requirements, and apply in under a minute."
          />
          <Reveal y={18} className="mt-10">
            <div className="flex flex-wrap justify-center gap-2">
              {DEPARTMENTS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDept(d.id)}
                  className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition ${dept === d.id ? 'text-deep' : 'glass text-slate-600 hover:text-deep'}`}
                >
                  {dept === d.id && (
                    <motion.span layoutId="career-dept" className="absolute inset-0 rounded-full bg-gradient-to-r from-coral to-sun-deep shadow-glow" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{d.name}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <motion.div layout className="mt-10 space-y-6">
            <AnimatePresence mode="popLayout">
              {jobs.map((job, i) => (
                <JobCard key={job.id} job={job} index={i} />
              ))}
            </AnimatePresence>
            {jobs.length === 0 && (
              <p className="rounded-3xl glass p-8 text-center text-slate-600">No roles in this department right now — check back soon.</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* application */}
      <section id="apply" className="scroll-mt-28 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-black/[0.07] bg-white shadow-card">
              <div className="bg-gradient-to-r from-brand-deep to-sky-700 px-8 py-6">
                <h2 className="font-display text-2xl font-bold text-deep">Apply now</h2>
                <p className="mt-1 text-sm text-white/90">Tell us about yourself — we reply to every serious application.</p>
              </div>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="p-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-brand-deep" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-deep">Application received, {form.name.split(' ')[0]}! 🎉</h3>
                  <p className="mx-auto mt-3 max-w-md text-slate-600">
                    Thank you for applying for <strong className="text-deep">{form.position}</strong>. Our HR team will
                    review your application and reach out at <strong className="text-deep">{form.email}</strong>.{ref && <> Your reference is <strong className="text-deep">{ref}</strong>.</>}
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', position: '', experience: '', coverLetter: '', resume: '' }); }}
                    className="mt-7 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white"
                  >
                    Submit another application
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4 p-8" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="job-name" className="mb-1.5 block text-xs font-semibold text-slate-500">Full name *</label>
                      <input id="job-name" value={form.name} onChange={set('name')} placeholder="Adaeze Okafor" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="job-email" className="mb-1.5 block text-xs font-semibold text-slate-500">Email *</label>
                      <input id="job-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="job-phone" className="mb-1.5 block text-xs font-semibold text-slate-500">Phone</label>
                      <input id="job-phone" value={form.phone} onChange={set('phone')} placeholder="+234 …" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="job-position" className="mb-1.5 block text-xs font-semibold text-slate-500">Position *</label>
                      <select id="job-position" value={form.position} onChange={set('position')} className={`${inputCls} appearance-none [&>option]:text-navy-950`}>
                        <option value="">Select a role…</option>
                        {JOBS.map((j) => (
                          <option key={j.id} value={j.title}>{j.title}</option>
                        ))}
                        <option value="General Application">General Application</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="job-experience" className="mb-1.5 block text-xs font-semibold text-slate-500">Years of experience</label>
                    <input id="job-experience" value={form.experience} onChange={set('experience')} placeholder="e.g. 3 years in travel consulting" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="job-cover" className="mb-1.5 block text-xs font-semibold text-slate-500">Cover letter</label>
                    <textarea id="job-cover" rows={4} value={form.coverLetter} onChange={set('coverLetter')} placeholder="Why Dresberg? Why you?" className={`${inputCls} resize-none`} />
                  </div>
                  <div>
                    <label htmlFor="job-resume" className="mb-1.5 block text-xs font-semibold text-slate-500">Resume link (Google Drive / PDF URL)</label>
                    <input id="job-resume" value={form.resume} onChange={set('resume')} placeholder="https://…" className={inputCls} />
                  </div>
                  {error && <p className="rounded-2xl bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-300">{error}</p>}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" /> {sending ? 'Sending…' : 'Submit application'}
                  </motion.button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
