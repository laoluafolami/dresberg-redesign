import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Target, Eye, Leaf } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { Reveal, TiltCard } from '../components/motion';
import { DIVISIONS, STATS, VALUES } from '../data/content';
import { Counter } from '../components/motion';

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Dresberg"
        title="Driving Opportunities Beyond Borders"
        lead="Dresberg Global Limited is a diversified Nigerian group connecting people, businesses and ideas to global opportunities — with integrity, excellence and heart."
        image="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
            Explore our services <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/careers" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">
            Join our team
          </Link>
        </div>
      </PageHero>

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative">
              <img src="https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Global business" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card" />
              <div className="glass absolute -bottom-6 left-6 rounded-3xl p-5 shadow-card">
                <p className="font-display text-3xl font-extrabold text-deep"><Counter value={25} suffix="+" /></p>
                <p className="text-xs font-semibold text-brand-deep">Countries reached</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title={<>From Abuja, <span className="text-gradient">to the world.</span></>}
              lead="Dresberg Global Limited was founded on a simple belief: Nigerian talent, products and ambition deserve a global stage. What began as a travel and mobility initiative has grown into a diversified group spanning e-commerce, agribusiness, real estate, ICT, learning and international trade."
            />
            <Reveal delay={0.15}>
              <p className="mt-5 leading-relaxed text-slate-600">
                Through our divisions we help students study abroad, professionals move across borders, businesses
                sell online, farmers reach larger markets, and partners trade with confidence. Every engagement is
                guided by the same promise — opportunities beyond borders, delivered with integrity.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Reveal delay={0.1} y={20}>
                <div className="h-full rounded-3xl border border-black/[0.07] bg-white p-6">
                  <Target className="h-7 w-7 text-brand-deep" />
                  <h3 className="mt-3 font-display text-lg font-bold text-deep">Our Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To drive innovation, connect opportunities and transform lives globally through excellent,
                    technology-driven services across every sector we serve.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.18} y={20}>
                <div className="h-full rounded-3xl border border-black/[0.07] bg-white p-6">
                  <Eye className="h-7 w-7 text-sun-deep" />
                  <h3 className="mt-3 font-display text-lg font-bold text-deep">Our Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To be the trusted bridge between Nigeria and the world — a global brand recognised for
                    integrity, innovation and impact.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-black/[0.07] bg-white/[0.02] py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-4 sm:px-6 lg:grid-cols-3 xl:grid-cols-6 lg:px-8">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} y={18}>
              <div className="text-center">
                <p className="font-display text-4xl font-extrabold text-deep"><Counter value={s.value} suffix={s.suffix} /></p>
                <p className="mt-2 text-xs font-semibold text-brand-deep">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Divisions */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our divisions"
            title={<>One group, <span className="text-gradient">many doors to the world</span></>}
            lead="Six divisions work as one team, so a client can start with a visa consultation and grow into trade, study, shopping or investment — without ever leaving the Dresberg family."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d, i) => (
              <TiltCard key={d.title}>
                <div className="group h-full rounded-3xl border border-black/[0.07] bg-white p-7 transition hover:border-brand-bright/40">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-coral to-sun-deep font-display text-lg font-extrabold text-white shadow-glow">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-deep">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.description}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative overflow-hidden border-t border-black/[0.07] py-20 sm:py-28">
        <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-brand/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our values"
            title={<>The Dresberg <span className="text-gradient">operating system</span></>}
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.07} y={26}>
                <div className="group flex h-full gap-4 rounded-3xl border border-black/[0.07] bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card">
                  <Leaf className="mt-1 h-6 w-6 shrink-0 text-brand-deep transition-transform group-hover:rotate-12" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-deep">{v.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{v.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-16">
            <div className="relative overflow-hidden rounded-[2rem] border border-black/[0.07]">
              <img src="https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
              <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/75 to-transparent" aria-hidden />
              <div className="relative max-w-2xl p-8 sm:p-12">
                <Building2 className="h-8 w-8 text-brand-deep" />
                <h3 className="mt-4 font-display text-3xl font-bold text-deep">Visit us in Abuja — or anywhere, online</h3>
                <p className="mt-3 leading-relaxed text-slate-600">
                  5, Abubakar Audu Bako Crescent, Kado, FCT Abuja. Walk in weekdays 9 AM – 5 PM,
                  or reach us instantly on WhatsApp, email and phone.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-coral to-sun-deep px-6 py-3 font-bold text-white shadow-glow transition hover:brightness-110">
                    <Globe2 className="h-4 w-4" /> Contact us
                  </Link>
                  <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">
                    See our services <ArrowRight className="h-4 w-4 text-brand-deep" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
