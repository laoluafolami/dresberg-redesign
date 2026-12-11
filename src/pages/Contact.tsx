import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHero } from '../components/shared';
import { EASE, Reveal } from '../components/motion';
import { COMPANY, SERVICES, SOCIALS } from '../data/content';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setError('Please add your name, a valid email, and a message of at least 10 characters.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const inputCls =
    'w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-brand-bright focus:outline-none focus:ring-2 focus:ring-brand/40';

  const mapSrc =
    'https://www.openstreetmap.org/export/embed.html?bbox=7.4000%2C9.0400%2C7.4600%2C9.1000&layer=mapnik&marker=9.0750%2C7.4300';

  return (
    <div>
      <PageHero
        eyebrow="Contact us"
        title="Let's start your journey"
        lead="Questions about visas, study, shopping or partnership? Reach out — a real human (usually within one business day) will reply."
        image="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* info column */}
          <div className="space-y-5 lg:col-span-2">
            <Reveal>
              <div className="rounded-[1.75rem] glass p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand to-sky-600 text-white shadow-glow">
                  <MapPin className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Head office</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {COMPANY.addressLines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <a href={`mailto:${COMPANY.email}`} className="group block rounded-[1.75rem] glass p-7 transition hover:bg-white/[0.08]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-glow transition-transform group-hover:-rotate-6">
                  <Mail className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Email us</h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-bright">{COMPANY.email}</p>
                <p className="text-sm text-slate-400">Support: {COMPANY.supportEmail}</p>
              </a>
            </Reveal>
            <Reveal delay={0.16}>
              <a href={COMPANY.phoneHref} className="group block rounded-[1.75rem] glass p-7 transition hover:bg-white/[0.08]">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-glow transition-transform group-hover:-rotate-6">
                  <Phone className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Call or WhatsApp</h3>
                <p className="mt-1.5 text-sm font-semibold text-brand-bright">{COMPANY.phoneDisplay}</p>
                <p className="text-sm text-slate-400">Fastest response — chat anytime.</p>
              </a>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="rounded-[1.75rem] glass p-7">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 text-white shadow-glow">
                  <Clock3 className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Office hours</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                  {COMPANY.hours.map((h) => (
                    <li key={h.label} className="flex justify-between gap-3">
                      <span className="text-slate-400">{h.label}</span>
                      <span className="font-semibold text-white">{h.value}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-bold text-slate-200 transition hover:bg-brand hover:text-white"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* form column */}
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-navy-900 shadow-card">
              <div className="bg-gradient-to-r from-brand-deep to-sky-700 px-8 py-6">
                <h2 className="flex items-center gap-2.5 font-display text-2xl font-bold text-white">
                  <MessageCircle className="h-6 w-6" /> Send us a message
                </h2>
                <p className="mt-1 text-sm text-teal-100">We typically reply within one business day.</p>
              </div>
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="p-10 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-brand-bright" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">Message sent — thank you, {form.name.split(' ')[0]}! 🎉</h3>
                  <p className="mx-auto mt-3 max-w-md text-slate-300">
                    We've received your message{form.service ? <> about <strong className="text-white">{form.service}</strong></> : ''} and
                    will reply to <strong className="text-white">{form.email}</strong> shortly. Need us faster? WhatsApp us at {COMPANY.phoneDisplay}.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white transition hover:brightness-110">
                      <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
                    </a>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', subject: '', message: '' }); }}
                      className="rounded-full glass px-6 py-3 font-bold text-white transition hover:bg-white/15"
                    >
                      Send another message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="space-y-4 p-8" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Full name *</label>
                      <input id="c-name" value={form.name} onChange={set('name')} placeholder="Your name" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Email *</label>
                      <input id="c-email" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" className={inputCls} />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Phone (optional)</label>
                      <input id="c-phone" value={form.phone} onChange={set('phone')} placeholder="+234 …" className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="c-service" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Service of interest</label>
                      <select id="c-service" value={form.service} onChange={set('service')} className={`${inputCls} appearance-none [&>option]:text-navy-950`}>
                        <option value="">Select a service…</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                        <option value="Partnership">Partnership</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Subject</label>
                    <input id="c-subject" value={form.subject} onChange={set('subject')} placeholder="How can we help?" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-slate-400">Message *</label>
                    <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} placeholder="Tell us about your plans, questions or goals…" className={`${inputCls} resize-none`} />
                  </div>
                  {error && <p className="rounded-2xl bg-red-500/15 px-4 py-3 text-sm font-semibold text-red-300">{error}</p>}
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-sky-600 px-7 py-3.5 font-bold text-white shadow-glow transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" /> Send message
                  </motion.button>
                  <p className="text-center text-xs text-slate-500">
                    Prefer a structured consultation? <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className="font-bold text-brand-bright hover:underline">Book on Selar ({COMPANY.selarFee}) <ArrowRight className="inline h-3 w-3" /></a>
                  </p>
                </form>
              )}

              {/* map */}
              <div className="border-t border-white/10">
                <iframe
                  title="Dresberg Global office location — Kado, Abuja"
                  src={mapSrc}
                  className="h-64 w-full grayscale-[35%]"
                  loading="lazy"
                />
                <p className="bg-navy-950/60 px-6 py-3 text-xs text-slate-400">
                  📍 {COMPANY.addressLines.join(', ')} — approximate area shown.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
