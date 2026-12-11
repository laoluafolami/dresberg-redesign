import { Link } from 'react-router-dom';
import { ArrowRight, Cookie, FileText, ShieldCheck } from 'lucide-react';
import { PageHero } from '../components/shared';
import { Reveal } from '../components/motion';
import { COOKIE_SECTIONS, COOKIE_TYPES, PRIVACY_SECTIONS, TERMS_SECTIONS, type LegalSection } from '../data/legal';
import { COMPANY } from '../data/content';

const HERO =
  'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920';

export function LegalShell({
  eyebrow,
  title,
  lead,
  sections,
  footerNote,
  image = HERO,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  sections: LegalSection[];
  footerNote?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <div>
      <PageHero eyebrow={eyebrow} title={title} lead={lead} image={image} />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {sections.map((s, i) => (
            <Reveal key={s.heading} delay={0.04} y={22}>
              <article className="mb-10">
                <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold text-deep">
                  <span className="font-mono text-sm font-bold text-brand-deep">{String(i + 1).padStart(2, '0')}</span>
                  {s.heading}
                </h2>
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mt-3.5 leading-[1.85] text-slate-600">{p}</p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 leading-relaxed text-slate-600">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand" aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}

          {children}

          {footerNote && (
            <Reveal>
              <p className="rounded-3xl glass p-6 text-sm leading-relaxed text-slate-600">{footerNote}</p>
            </Reveal>
          )}

          <Reveal delay={0.08} className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.75rem] border border-coral/30 bg-gradient-to-br from-brand/15 to-sun-deep/15 p-7">
              <p className="font-display text-lg font-bold text-deep">Questions about this policy?</p>
              <div className="flex flex-wrap gap-2.5">
                <a href={`mailto:${COMPANY.supportEmail}`} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-5 py-2.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110">
                  {COMPANY.supportEmail} <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/contact" className="rounded-full glass px-5 py-2.5 text-sm font-bold text-deep transition hover:bg-white">
                  Contact us
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export function Privacy() {
  return (
    <LegalShell
      eyebrow="Privacy Policy"
      title="Your privacy, protected."
      lead="How Dresberg Global Limited collects, uses and safeguards your personal data — in line with the Nigeria Data Protection Act (NDPA) 2023."
      sections={PRIVACY_SECTIONS}
      image="https://images.pexels.com/photos/267706/pexels-photo-267706.jpeg?auto=compress&cs=tinysrgb&w=1920"
      footerNote="Safeguards summary: access-controlled systems, encrypted connections (TLS), staff confidentiality obligations, and periodic review of our data-handling practices. No credit-card details are stored on this website."
    />
  );
}

export function Terms() {
  return (
    <LegalShell
      eyebrow="Terms of Service"
      title="The rules of the road"
      lead="The terms that govern your use of www.dresbergglobal.com and the services of Dresberg Global Limited."
      sections={TERMS_SECTIONS}
      image="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=1920"
      footerNote="By continuing to use this website you acknowledge these Terms. If any provision is found unenforceable, the remaining provisions continue in full force."
    />
  );
}

export function Cookies() {
  return (
    <LegalShell
      eyebrow="Cookie Policy"
      title="Cookies, explained clearly"
      lead="We use a small number of cookies to run the site, remember your preferences and understand how it's used. Here's every type, in plain language."
      sections={COOKIE_SECTIONS}
      image="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1920"
      footerNote="You can clear or block cookies anytime in your browser settings. Essential cookies can't be disabled without breaking core features; everything else is optional and consent-based where required."
    >
      <Reveal>
        <div className="mb-12 overflow-hidden rounded-[1.75rem] border border-black/[0.07]">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-white/[0.06] font-display text-deep">
                <th className="px-5 py-4 font-bold">Cookie type</th>
                <th className="px-5 py-4 font-bold">Purpose</th>
                <th className="hidden px-5 py-4 font-bold sm:table-cell">Typical duration</th>
              </tr>
            </thead>
            <tbody>
              {COOKIE_TYPES.map((c) => (
                <tr key={c.name} className="border-t border-black/[0.07] text-slate-600">
                  <td className="px-5 py-4 font-bold text-deep">
                    <span className="inline-flex items-center gap-2">
                      {c.name === 'Essential' ? <ShieldCheck className="h-4 w-4 text-brand-deep" /> : c.name === 'Analytics' ? <FileText className="h-4 w-4 text-brand-deep" /> : <Cookie className="h-4 w-4 text-brand-deep" />}
                      {c.name}
                    </span>
                  </td>
                  <td className="px-5 py-4">{c.purpose}</td>
                  <td className="hidden px-5 py-4 text-slate-500 sm:table-cell">{c.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </LegalShell>
  );
}
