import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Globe2, Handshake, Leaf, Lightbulb, Send, TrendingUp } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { EASE, Reveal, TiltCard } from '../components/motion';
import { COMPANY } from '../data/content';
import { markFormStart, submitForm } from '../lib/api';

const WAYS = [
  {
    icon: Handshake,
    title: 'Strategic partnerships',
    text: 'Join forces with a diversified group connecting Nigeria to the world — across travel, commerce, learning and enterprise.',
  },
  {
    icon: TrendingUp,
    title: 'Business & trade collaboration',
    text: 'Distribution, sourcing, agency and joint-venture opportunities across our live and launching divisions.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation & new ventures',
    text: 'Bring an idea, a product or a market. We build sustainable enterprise through innovation and shared vision.',
  },
  {
    icon: Leaf,
    title: 'Sustainable enterprise',
    text: 'Partnerships that create lasting value for communities, customers and investors — locally and globally.',
  },
];

const WHY = [
  'One diversified group across industries',
  'Based in Abuja, connected to the world',
  'Innovation-led, partnership-driven',
  'Built for sustainable, long-term growth',
];

export default function Partnership() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', organisation: '', type: 'Strategic partnership', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [ref, setRef] = useState('');

  useEffect(() => { markFormStart('partnership'); }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 10) {
      setError('Please add your name, a valid email, and a message of at least 10 characters.');
      return;
    }
    setError('');
    setSending(true);
    const res = await submitForm('partnership', { ...form, subject: `Partnership: ${form.type}` });
    setSending(false);
    if (res.ok) {
      setRef(res.ref ?? '');
      setSubmitted(true);
      return;
    }
    const text = `Hello Dresberg, I'm ${form.name}${form.organisation ? ` from ${form.organisation}` : ''}. I'd like to talk about a ${form.type.toLowerCase()}. ${form.message}`;
    window.open(`${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setError('Our form server is not reachable from this preview, so we opened WhatsApp with your message ready to send.');
  };

  const inputCls =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-deep shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20';

  return (
    <div>
      <PageHero
        eyebrow="Partner with us"
        title="Partner with Dresberg"
        lead="Whether you are looking for innovative solutions, exploring new opportunities or seeking a strategic business partner — let's build something meaningful together."
        image="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ways to partner"
            title={<>How we can work <span className="text-gradient">together</span></>}
            lead="Connecting people, businesses and opportunities across borders and industries — through innovation, strategic partnerships and sustainable enterprise."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WAYS.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.08}>
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-slate-200/70 bg-white p-7 shadow-card transition hover:shadow-lift">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#3D5A99] text-white shadow-glow">
                      <w.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-deep">{w.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{w.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <img
              src="https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Business partners planning together"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
            />
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why Dresberg"
              title={<>One group. <span className="text-gradient">Endless possibilities.</span></>}
              lead="A diversified enterprise built to connect Nigeria to the world — and the world to Nigeria."
            />
            <ul className="mt-8 space-y-4">
              {WHY.map((item, i) => (
                <Reveal key={item} delay={i * 0.07}>
                  <li className="flex items-center gap-3 font-medium text-deep">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sky-100 text-[#0284C7]">
                      <Globe2 className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Start the conversation"
            title={<>Tell us about your <span className="text-gradient">partnership idea</span></>}
            lead="Share a few details and our team will respond. Prefer to talk now? Message us on WhatsApp."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-[2rem] border border-slate-200/70 bg-white p-6 shadow-card sm:p-9">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-deep">Thank you — partnership enquiry received</h3>
                  <p className="mx-auto mt-3 max-w-md text-slate-600">
                    We've noted your interest{form.type ? ` in a ${form.type.toLowerCase()}` : ''}. Our team will be in touch shortly.
                    {ref && <> Reference: <span className="font-semibold text-deep">{ref}</span></>}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Your name *</span>
                    <input required value={form.name} onChange={set('name')} className={inputCls} placeholder="Full name" autoComplete="name" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Email *</span>
                    <input required type="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="you@company.com" autoComplete="email" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Phone / WhatsApp</span>
                    <input value={form.phone} onChange={set('phone')} className={inputCls} placeholder="+234 ..." autoComplete="tel" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Organisation</span>
                    <input value={form.organisation} onChange={set('organisation')} className={inputCls} placeholder="Company or organisation (optional)" />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Type of partnership</span>
                    <select value={form.type} onChange={set('type')} className={inputCls}>
                      <option>Strategic partnership</option>
                      <option>Business collaboration</option>
                      <option>Distribution / agency</option>
                      <option>Joint venture</option>
                      <option>Investment enquiry</option>
                      <option>Something else</option>
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-semibold text-deep">Your message *</span>
                    <textarea required rows={5} value={form.message} onChange={set('message')} className={inputCls} placeholder="Tell us about your idea, goals and timeline…" />
                  </label>
                  {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 sm:col-span-2">{error}</p>}
                  <button
                    type="submit"
                    disabled={sending}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3D5A99] px-7 py-3.5 font-bold text-white shadow-glow transition hover:bg-[#344E85] disabled:opacity-60 sm:col-span-2"
                  >
                    {sending ? 'Sending…' : <>Send partnership enquiry <Send className="h-4 w-4" /></>}
                  </button>
                  <p className="text-center text-sm text-slate-500 sm:col-span-2">
                    Or WhatsApp us directly: <a className="font-semibold text-[#0284C7] hover:underline" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">{COMPANY.phoneDisplay}</a>
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold text-deep sm:text-4xl">
              Ready to explore <span className="text-gradient">what's possible?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Let's build something meaningful together — for your business, your customers and our shared future.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3.5 font-bold text-white shadow-glow transition hover:bg-[#344E85]">
              Chat with our team <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
