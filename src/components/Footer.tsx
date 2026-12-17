import { Link } from 'react-router-dom';
import { submitForm } from '../lib/api';
import { ArrowRight, Clock, Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Twitter, Youtube } from 'lucide-react';
import { COMPANY, SERVICES, SOCIALS } from '../data/content';
import { useState } from 'react';

const ICONS: Record<string, typeof Facebook> = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  'X (Twitter)': Twitter,
  YouTube: Youtube,
  WhatsApp: MessageCircle,
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative overflow-hidden border-t border-white/10" style={{ background: 'linear-gradient(to bottom, #1A2456 0%, #2C3E7A 55%, #46679F 100%)' }}>
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-coral/25 blur-3xl" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 shadow-glow">
                <img src="/Dresberg.png" alt="Dresberg logo" className="h-10 w-10 rounded-md object-contain" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-xl font-bold text-white">
                  DRESBERG
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-200">
                  Global Limited
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-sky-200">
                  {COMPANY.rc}
                </span>
                <span className="mt-0.5 block text-[11px] italic text-slate-300">
                  …{COMPANY.shortTagline}
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300">
              Driving Opportunities Beyond Borders — a diversified enterprise connecting people, businesses
              and opportunities across industries through innovation, strategic partnerships and
              sustainable enterprise.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => {
                const Icon = ICONS[s.label] ?? MessageCircle;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-slate-100 transition hover:-translate-y-0.5 hover:bg-coral hover:text-white"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <nav className="lg:col-span-2" aria-label="Quick links">
            <h3 className="font-display text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                ['/', 'Home'],
                ['/about', 'About Us'],
                ['/services', 'Our Services'],
                ['/tourism', 'Tourism'],
                ['/partnership', 'Partner With Us'],
                ['/blog', 'Insights & Blog'],
                ['/careers', 'Careers'],
                ['/contact', 'Contact Us'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="group inline-flex items-center gap-1.5 text-slate-300 transition hover:text-sun">
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav className="lg:col-span-3" aria-label="Services">
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.id}`}
                    className="flex items-start justify-between gap-2 text-slate-300 transition hover:text-white"
                  >
                    <span>{s.title}</span>
                    {s.status === 'coming-soon' ? (
                      <span className="mt-0.5 shrink-0 whitespace-nowrap rounded-full bg-sky-300/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-sky-200 ring-1 ring-inset ring-sky-300/40">
                        Coming soon
                      </span>
                    ) : (
                      <span className="mt-0.5 shrink-0 whitespace-nowrap rounded-full bg-emerald-300/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-200 ring-1 ring-inset ring-emerald-300/40">
                        Live now
                      </span>
                    )}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="text-slate-300 transition hover:text-white">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-300 transition hover:text-white">Terms of Service</Link>
              </li>
              <li>
                <Link to="/cookies" className="text-slate-300 transition hover:text-white">Cookie Policy</Link>
              </li>
            </ul>
          </nav>

          {/* Contact + newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">Get in touch</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-300">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                <span>{COMPANY.addressLines.join(', ')}</span>
              </li>
              <li>
                <a href={COMPANY.phoneHref} className="flex gap-3 transition hover:text-sun">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {COMPANY.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.email}`} className="flex gap-3 transition hover:text-sun">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sun" /> {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                <span>Mon – Fri: 9:00 AM – 5:00 PM</span>
              </li>
            </ul>

            <form
              className="mt-6"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) {
                  setSubscribed(true);
                  void submitForm('newsletter', { email: email.trim() }, { source: 'footer-newsletter' });
                }
              }}
            >
              <label htmlFor="footer-newsletter" className="text-xs font-semibold text-slate-300">
                Global opportunities, monthly
              </label>
              {subscribed ? (
                <p className="mt-3 rounded-xl bg-brand/15 px-4 py-3 text-sm font-semibold text-sun">
                  You're on the list — welcome aboard! 🎉
                </p>
              ) : (
                <div className="mt-3 flex overflow-hidden rounded-full border border-white/15 bg-white/10 p-1">
                  <input
                    id="footer-newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-4 text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  <button type="submit" className="shrink-0 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-4 py-2 text-sm font-bold text-white transition hover:brightness-110">
                    Subscribe
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-slate-200 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="transition hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="transition hover:text-white">Terms of Service</Link>
            <Link to="/cookies" className="transition hover:text-white">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
