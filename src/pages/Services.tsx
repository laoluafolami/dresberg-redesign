import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock3,
  Cpu,
  Globe2,
  GraduationCap,
  Landmark,
  Plane,
  ShoppingCart,
  Sparkles,
  Sprout,
  Users,
} from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { Reveal } from '../components/motion';
import { COMPANY } from '../data/content';

const primaryBtn =
  'inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:bg-[#344E85]';
const ghostBtn =
  'inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-bold text-deep transition hover:bg-white';

function SoonBadge({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold ring-1 ${
        dark ? 'bg-sky-300/20 text-sky-100 ring-sky-300/40' : 'bg-sky-100 text-[#1A2456] ring-sky-300/60'
      }`}
    >
      <Clock3 className="h-3.5 w-3.5" /> Under Development — Coming Soon
    </span>
  );
}

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3D5A99] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
      <Sparkles className="h-3.5 w-3.5" /> Available now
    </span>
  );
}

function DivisionHead({
  num,
  badge,
  title,
  tagline,
}: {
  num: string;
  badge: React.ReactNode;
  title: string;
  tagline: string;
}) {
  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap items-center gap-3">
        {badge}
        <span className="font-display text-sm font-bold tracking-[0.25em] text-slate-400">{num}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-deep sm:text-[2.6rem] sm:leading-[1.1]">
        {title}
      </h2>
      <p className="mt-2 font-display text-lg font-bold text-[#3D5A99]">{tagline}</p>
    </div>
  );
}

function TickList({ items, className = '' }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-x-6 gap-y-2.5 sm:grid-cols-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-600">
          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#3D5A99]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------- Travel tabs data ---------------------------------- */

const MOBILITY_AREAS = [
  {
    id: 'travel',
    label: 'Travel & Tourism',
    icon: Plane,
    title: 'Travel and Tourism',
    intro:
      'We provide professional travel support designed to help individuals and organizations plan journeys with confidence.',
    bullets: [
      'Flight bookings and reservations.',
      'Hotel bookings and accommodation support.',
      'Travel planning, itineraries and holiday planning.',
      'Leisure, business and faith-based travel.',
      'Airport transfers and travel logistics support.',
    ],
  },
  {
    id: 'education',
    label: 'Education Abroad',
    icon: GraduationCap,
    title: 'International Education and Study Abroad',
    intro:
      'We support students and prospective students seeking international education opportunities.',
    bullets: [
      'University admissions guidance.',
      'Study visa application support and documentation.',
      'Pre-departure briefing and relocation guidance.',
      'Post-arrival support.',
      'Connections with international educational institutions and partner organizations.',
    ],
  },
  {
    id: 'visa',
    label: 'Visa Advisory',
    icon: Landmark,
    title: 'Visa Advisory and Documentation Support',
    intro:
      'We provide structured guidance to help clients understand visa requirements and prepare for their applications.',
    bullets: [
      'Visa type assessment and guidance.',
      'Document checklists and application preparation.',
      'Visitor, study, work, family and business visa guidance.',
      'Appointment preparation support.',
      'General guidance on travel documentation requirements.',
    ],
  },
  {
    id: 'relocation',
    label: 'Relocation & Residency',
    icon: Globe2,
    title: 'Relocation, Residency and Second Citizenship',
    intro:
      'We provide advisory and facilitation support for individuals exploring relocation and long-term international settlement options.',
    bullets: [
      'Residency by investment guidance and referrals.',
      'Citizenship by investment advisory support.',
      'Relocation planning and destination guidance.',
      'Connections with reputable legal and advisory partners.',
      'Family relocation planning support.',
    ],
  },
  {
    id: 'workforce',
    label: 'Workforce Mobility',
    icon: Users,
    title: 'Workforce and Talent Mobility',
    intro:
      'We support professional mobility and international employment pathways for skilled individuals and organizations.',
    bullets: [
      'International job search support.',
      'Work visa guidance and application support.',
      'Professional placement connections.',
      'Skilled worker mobility support.',
      'Employer and talent mobility partnerships.',
    ],
  },
];

/* ---------------------------------- Page ---------------------------------- */

export default function Services() {
  const [activeArea, setActiveArea] = useState(MOBILITY_AREAS[0].id);
  const area = MOBILITY_AREAS.find((a) => a.id === activeArea) ?? MOBILITY_AREAS[0];

  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Diverse Solutions. Connected Opportunities. Lasting Value."
        lead="At Dresberg Global Limited, meaningful progress is driven by innovation, strategic partnerships, and access to opportunities. We are a diversified group connecting people, businesses and markets across borders."
        image="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <div className="flex flex-wrap gap-3">
          <a href="#travel" className={primaryBtn}>
            Explore our divisions <ArrowRight className="h-4 w-4" />
          </a>
          <Link to="/partnership" className={ghostBtn}>
            Partner with us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      {/* Jump-nav chips */}
      <section className="border-b border-black/[0.05] bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-5 sm:px-6 lg:px-8">
          <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Jump to
          </span>
          {[
            ['#travel', 'Travel & Mobility'],
            ['#agribusiness', 'Agribusiness'],
            ['#ict', 'ICT & Innovation'],
            ['#ecommerce', 'E-Commerce'],
            ['#realestate', 'Real Estate'],
            ['#learning', 'Learning'],
            ['#trade', 'Trade & Logistics'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full bg-sky-100 px-4 py-2 text-[13px] font-semibold text-[#1A2456] ring-1 ring-sky-200/70 transition hover:bg-sky-200/80"
            >
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* 01 Travel & Global Mobility — tabbed */}
      <section id="travel" className="scroll-mt-32 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DivisionHead
              num="01"
              badge={<LiveBadge />}
              title="Travel, Tourism and Global Mobility"
              tagline="Connecting People to Global Opportunities."
            />
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-600">
              Our mobility division supports individuals, students, professionals, families and organizations
              seeking international travel, education, employment, relocation and settlement opportunities. Explore
              each area below.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Mobility service areas">
              {MOBILITY_AREAS.map((a) => {
                const Icon = a.icon;
                const selected = a.id === activeArea;
                return (
                  <button
                    key={a.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveArea(a.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                      selected
                        ? 'bg-[#3D5A99] text-white shadow-glow'
                        : 'bg-white text-deep ring-1 ring-black/[0.08] hover:ring-[#3D5A99]/40'
                    }`}
                  >
                    <Icon className="h-4 w-4" /> {a.label}
                  </button>
                );
              })}
            </div>

            <div key={area.id} className="mt-6 rounded-[2rem] border border-black/[0.06] bg-white p-7 shadow-card sm:p-10">
              <h3 className="font-display text-2xl font-extrabold text-deep">{area.title}</h3>
              <p className="mt-2 max-w-2xl text-slate-600">{area.intro}</p>
              <TickList items={area.bullets} className="mt-6 max-w-4xl" />
              {area.id === 'travel' && (
                <div className="mt-8">
                  <Link to="/tourism" className={primaryBtn}>
                    Explore Tourism <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </Reveal>

          {/* Edu-Tourism feature */}
          <Reveal>
            <div className="mt-8 grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] text-white shadow-lift lg:grid-cols-5">
              <div className="p-7 sm:p-10 lg:col-span-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200">
                  A Dresberg Initiative
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                  Edu-Tourism — Where Education Meets Exploration
                </h3>
                <p className="mt-4 leading-relaxed text-sky-100/90">
                  Dresberg Edu-Tourism is a specialist division of Dresberg Global Limited, created to combine
                  international education, enriching travel experiences and global exposure into one seamless
                  promotional and placement pathway.
                </p>
                <p className="mt-3 leading-relaxed text-sky-100/90">
                  It connects students, academic institutions, educators and prospective study-abroad clients with
                  international learning, cultural exploration and career-direction opportunities.
                </p>
              </div>
              <div className="border-t border-white/15 p-7 sm:p-10 lg:col-span-2 lg:border-l lg:border-t-0">
                <p className="font-display font-bold">Our focus includes</p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    'International education and study-abroad opportunities.',
                    'Educational travel and cultural immersion experiences.',
                    'Student mobility and global exposure programs.',
                    'Partnerships with schools, institutions and education providers.',
                    'Career guidance and international pathway support.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-sky-100/90">
                      <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-sky-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-500">
              Please note: Dresberg Global Limited provides advisory, facilitation and preparatory support.
              Immigration decisions remain solely with the relevant embassies, governments and approving authorities.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/partnership" className={primaryBtn}>
                Enquire now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/tourism" className={ghostBtn}>
                Explore Tourism <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                Book Flight and Hotel Reservation <ArrowRight className="h-4 w-4" />
              </a>
              <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                Book Paid Visa Consultation on Selar ₦20,000 <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      {/* 02 Agribusiness */}
      <section id="agribusiness" className="scroll-mt-32 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DivisionHead
              num="02"
              badge={<LiveBadge />}
              title="Agribusiness"
              tagline="Cultivating Opportunities. Growing Value. Sustaining Communities."
            />
          </Reveal>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="space-y-4 leading-relaxed text-slate-600">
                <p>
                  We see agriculture as a vital driver of economic growth, food security, enterprise development and
                  sustainable livelihoods. Our Agribusiness division focuses on agricultural production, livestock
                  rearing, the supply of quality farm produce and the development of commercially viable
                  opportunities across the agricultural value chain.
                </p>
                <p>
                  Through our farming and livestock activities, we actively contribute to food production while
                  connecting customers and business partners to quality agricultural products.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/contact" className={primaryBtn}>
                  Enquire About Our Products <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                  Discuss Supply Opportunities <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="grid grid-cols-2 gap-4">
                <img src="/images/agri-1.jpg" alt="Fresh Premium Benue Yams from our farms" loading="lazy" className="aspect-[4/5] h-full w-full rounded-[1.5rem] object-cover shadow-card" />
                <img src="/images/agri-2.jpg" alt="Catfish growing in our farm tank" loading="lazy" className="aspect-[4/5] h-full w-full rounded-[1.5rem] object-cover shadow-card" />
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Crop Production & Farm Produce', 'Quality Benue yams from the rich agricultural heartland of Benue State, plus maize, groundnuts and other selected crops.'],
              ['Livestock & Aquaculture', 'Catfish farming and chicken & poultry rearing — for households, food businesses and other buyers.'],
              ['Supply & Distribution', 'Connecting production with market demand for retailers, wholesalers, food vendors, restaurants and distributors.'],
              ['Value Chain Partnerships', 'Exploring agricultural investment, value addition, processing, distribution and market development.'],
            ].map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="h-full rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-[#3D5A99]">
                    <Sprout className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-deep">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 rounded-[2rem] border border-black/[0.06] bg-white p-7 shadow-card sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h3 className="font-display text-2xl font-extrabold text-deep">Our Current Agricultural Products</h3>
                <p className="text-sm text-slate-500">Subject to harvest cycles and current stock.</p>
              </div>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {[
                  ['Catfish', 'Farm-reared'],
                  ['Chicken', 'Farm-reared poultry'],
                  ['Benue Yams', 'Authentic & quality'],
                  ['Maize', 'Commercial supply'],
                  ['Groundnuts', 'Under cultivation'],
                ].map(([name, desc]) => (
                  <div key={name} className="rounded-2xl bg-sky-50 p-5 ring-1 ring-sky-100">
                    <h4 className="font-display font-bold text-deep">{name}</h4>
                    <p className="mt-1 text-sm text-slate-600">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <img src="/images/agri-3.jpg" alt="Full-grown white hen, shown head-to-toe" loading="lazy" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover sm:h-full sm:aspect-auto" />
                <img src="/images/agri-4.jpg" alt="Freshly harvested yams" loading="lazy" className="aspect-[16/8] w-full rounded-[1.5rem] object-cover sm:h-full sm:aspect-auto" />
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-display text-2xl font-bold text-deep">Our Approach</h3>
              <p className="mt-2 leading-relaxed text-slate-600">
                Successful agribusiness goes beyond production — it requires quality, market awareness, responsible
                farming, efficient distribution and strong relationships.
              </p>
              <TickList
                className="mt-5 grid-cols-1"
                items={[
                  'Quality agricultural production and supply.',
                  'Responsible livestock and aquaculture practices.',
                  'Reliable relationships with buyers and distributors.',
                  'Opportunities for agricultural value addition.',
                  'Sustainable partnerships across the value chain.',
                ]}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-2xl font-bold text-deep">Growing Together</h3>
              <div className="mt-2 space-y-4 leading-relaxed text-slate-600">
                <p>
                  Whether you are a customer seeking quality farm produce, a retailer looking for agricultural
                  supplies, a food business sourcing regularly, or an organization exploring agribusiness
                  opportunities — at Dresberg we cultivate more than crops; we grow opportunities, strengthen
                  agricultural enterprise and create value.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/partnership" className={ghostBtn}>
                  Partner With Us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 03 ICT and Innovation */}
      <section id="ict" className="scroll-mt-32 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DivisionHead
              num="03"
              badge={<LiveBadge />}
              title="ICT and Innovation"
              tagline="Harnessing Technology. Driving Innovation. Expanding Possibilities."
            />
            <p className="mt-5 max-w-3xl leading-relaxed text-slate-600">
              Technology transforms how businesses operate, connect and grow. Our ICT and Innovation division
              develops technology-enabled solutions and forward-looking initiatives that address practical business
              needs and support sustainable growth.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ['ICT Solutions & Technology Services', 'Technology solutions supporting business operations, efficiency and digital advancement.', Cpu],
              ['Digital Transformation Support', 'Leveraging digital technologies to improve processes and adapt to changing environments.', Sparkles],
              ['Software & Digital Products', 'Innovative software concepts and technology-driven products for practical, emerging needs.', Briefcase],
              ['Business Technology Solutions', 'Digital tools that enhance productivity, business intelligence and decision-making.', Landmark],
              ['Innovation & Enterprise Development', 'Developing innovative ideas, technology initiatives and strategic collaborations.', Globe2],
              ['Technology Partnerships', 'Relationships with technology providers, developers and institutions to create shared value.', Users],
            ].map(([title, desc, Icon], i) => {
              const I = Icon as typeof Cpu;
              return (
                <Reveal key={title as string} delay={(i % 3) * 0.06}>
                  <div className="h-full rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-[#3D5A99]">
                      <I className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-deep">{title as string}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc as string}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* DLIE flagship */}
          <Reveal>
            <div className="mt-12 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] text-white shadow-lift">
              <div className="p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200">
                      Flagship Innovation Project
                    </p>
                    <SoonBadge dark />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                    DLIE — Dresberg Lead Intelligence Enterprise
                  </h3>
                  <p className="mt-1 font-display font-bold text-sky-200">
                    Turning Business Data into Intelligence. Connecting Opportunities to Growth.
                  </p>
                  <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-sky-100/90">
                    <p>
                      DLIE is our proprietary initiative, being developed as a global, multilingual, AI-powered Lead
                      Intelligence and Business Development Platform — bringing together lead discovery, data
                      enrichment, lead scoring, business intelligence, executive analytics and CRM in one integrated
                      environment, so organizations can move beyond static lead lists to deeper market insight.
                    </p>
                    <p className="text-sm text-sky-100/80">
                      Global in reach, with strategic emphasis on Africa and emerging markets. DLIE is currently
                      undergoing development and productisation; feature and availability announcements will follow as
                      the project progresses.
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 sm:px-10 sm:pb-10">
                  <img
                    src="/images/dlie-platform.jpg"
                    alt="DLIE platform sign-in screen — Turn trusted intelligence into commercial opportunity"
                    loading="lazy"
                    className="w-full rounded-2xl shadow-lift ring-1 ring-white/25"
                  />
                  <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-sky-200/80">
                    DLIE platform — secure sign-in
                  </p>
                </div>
              <div className="border-t border-white/15 p-7 sm:p-10">
                <h4 className="font-display text-lg font-bold">Key capabilities</h4>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    'Intelligent Lead Discovery',
                    'AI-Powered Lead Enrichment',
                    'Intelligent Lead Scoring',
                    'Executive Analytics',
                    'CRM & Business Development',
                    'Enterprise Security',
                    'Commercial Licensing',
                    'Cloud & Mobile Access',
                  ].map((cap, i) => (
                    <div key={cap} className="rounded-2xl bg-white/10 px-4 py-3.5 ring-1 ring-white/10">
                      <p className="text-[11px] font-bold text-sky-300">{String(i + 1).padStart(2, '0')}</p>
                      <p className="mt-0.5 text-sm font-semibold">{cap}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                  <p className="max-w-xl text-[15px] leading-relaxed text-sky-100/90">
                    <strong className="text-white">Who we serve:</strong> businesses, entrepreneurs, institutions and
                    technology partners seeking technology-enabled solutions. Let’s turn innovative ideas into
                    practical solutions.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#1A2456] shadow-card transition hover:bg-sky-50">
                      Enquire About ICT <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link to="/partnership" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 text-sm font-bold text-white ring-1 ring-white/30 transition hover:bg-white/20">
                      Partner With Us <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      {/* Expanding our horizons — 2x2 grid */}
      <section className="bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Expanding Our Horizons"
              title={<>Divisions in development <span className="text-gradient">— coming soon</span></>}
              lead="These four divisions form part of our long-term diversification strategy. They are currently under development and will be introduced as they become operational."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              {
                id: 'ecommerce',
                num: '04',
                icon: ShoppingCart,
                title: 'E-Commerce and Digital Markets',
                tagline: 'Connecting products, people and markets in a digital economy.',
                intro:
                  'Developing opportunities in online commerce, digital business development and connections between buyers, sellers and emerging markets.',
                items: [
                  'Online marketplaces and digital commerce.',
                  'E-commerce business development.',
                  'Digital product and market access.',
                ],
                img: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
              },
              {
                id: 'realestate',
                num: '05',
                icon: Landmark,
                title: 'Real Estate and Property Development',
                tagline: 'Building value. Developing spaces. Creating opportunities.',
                intro:
                  'Exploring property investment, development and related services with a focus on sustainable value creation and strategic partnerships.',
                items: [
                  'Real estate investment opportunities.',
                  'Property development partnerships.',
                  'Residential and commercial property.',
                ],
                img: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
              },
              {
                id: 'learning',
                num: '06',
                icon: GraduationCap,
                title: 'Learning and Development',
                tagline: 'Building knowledge. Developing capabilities. Empowering people.',
                intro:
                  'Providing opportunities that support education, professional growth, capacity building and lifelong learning.',
                items: [
                  'Professional and skills development.',
                  'Training and capacity-building initiatives.',
                  'Leadership and entrepreneurship development.',
                ],
                img: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=1200',
              },
              {
                id: 'trade',
                num: '07',
                icon: Globe2,
                title: 'International Trade and Logistics',
                tagline: 'Connecting markets. Facilitating trade. Moving opportunities.',
                intro:
                  'Exploring opportunities that connect businesses, products and markets across national and international borders.',
                items: [
                  'Import and export trade opportunities.',
                  'International sourcing and procurement.',
                  'Logistics and supply-chain collaborations.',
                ],
                img: 'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=1200',
              },
            ].map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal key={d.id} delay={(i % 2) * 0.08}>
                  <article
                    id={d.id}
                    className="flex h-full scroll-mt-32 flex-col overflow-hidden rounded-[2rem] border border-black/[0.06] bg-white shadow-card"
                  >
                    {d.img && (
                      <img src={d.img} alt={d.title} loading="lazy" className="aspect-[1330/420] w-full object-cover" />
                    )}
                    <div className="flex flex-1 flex-col p-7 sm:p-9">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-[#3D5A99]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-display text-sm font-bold tracking-[0.25em] text-slate-400">{d.num}</span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-extrabold text-deep">{d.title}</h3>
                      <p className="mt-1 font-display font-bold text-[#3D5A99]">{d.tagline}</p>
                      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{d.intro}</p>
                      <ul className="mt-4 space-y-2">
                        {d.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3D5A99]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-6">
                        <SoonBadge />
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="One Diversified Group. One Vision. Endless Possibilities."
              title={<>Let’s explore what we can <span className="text-gradient">achieve together</span></>}
            />
            <p className="mt-2 leading-relaxed text-slate-600">
              Diversification at Dresberg is purposeful. Each division creates value, builds meaningful connections
              and contributes to economic and social development — for individuals, businesses and organizations
              alike.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/partnership" className={primaryBtn}>
                Explore Partnership Opportunities <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className={ghostBtn}>
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
