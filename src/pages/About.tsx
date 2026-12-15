import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, Eye, Gem, Handshake, Linkedin, Mountain, Plane, Target } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { Reveal, TiltCard } from '../components/motion';

const FOUNDER_LINKEDIN = 'https://www.linkedin.com/in/andrewochagla/';

const SECTORS = [
  'Travel, Tourism and Global Mobility', 'E-Commerce and Digital Markets', 'Agribusiness',
  'Real Estate and Property Development', 'ICT and Innovation', 'Learning and Development',
  'International Trade and Logistics',
];

const MOUNTAIN_TRAITS = ['Strength', 'Stability', 'Endurance', 'Elevation', 'Permanence'];

const VALUES: [string, string][] = [
  ['Integrity', 'We uphold honesty, transparency, accountability and ethical conduct in our business dealings, decisions and relationships.'],
  ['Innovation', 'We embrace creativity, new ideas, technology and forward-thinking approaches to developing solutions and responding to emerging opportunities.'],
  ['Excellence', 'We are committed to professionalism, quality, continuous improvement and the consistent pursuit of high standards in everything we do.'],
  ['Respect', 'We value people, cultures, perspectives and relationships. We believe that mutual respect is fundamental to building trust and achieving meaningful collaboration.'],
  ['Customer-Centricity', 'We place our customers and stakeholders at the heart of our business approach, seeking to understand their needs and deliver solutions that create meaningful value.'],
  ['Collaboration', 'We believe in the power of partnerships, shared knowledge and collective strengths to unlock opportunities and achieve common objectives.'],
  ['Sustainability', 'We recognize the importance of responsible business practices that promote long-term value creation, environmental consciousness and positive economic and social impact.'],
];

const PRINCIPLES: [string, string][] = [
  ['Opportunity', 'We continually explore emerging markets, business possibilities and innovative ideas that have the potential to create value.'],
  ['Innovation', 'We embrace new thinking, technology and adaptable business models to develop practical and forward-looking solutions.'],
  ['Sustainable Value Creation', 'We pursue business opportunities with a long-term perspective, prioritizing responsible practices, mutually beneficial relationships and enduring enterprise development.'],
];

const DIVISIONS: { t: string; d: string; href: string }[] = [
  { t: 'Travel, Tourism and Global Mobility', d: 'Connecting people with destinations, educational opportunities and international mobility solutions through travel services, tourism development, Edu-Tourism, study-abroad opportunities, visa advisory, international relocation, residency pathways and workforce mobility.', href: '/tourism' },
  { t: 'E-Commerce and Digital Markets', d: 'Exploring digital commerce opportunities through online marketplaces, product sourcing, distribution networks and technology-enabled commercial solutions that connect businesses, products and consumers.', href: '/services#ecommerce' },
  { t: 'Agribusiness', d: 'Promoting agricultural enterprise and value-chain opportunities through agricultural production, agribusiness development, strategic partnerships, market access and sustainable agricultural practices.', href: '/services#agribusiness' },
  { t: 'Real Estate and Property Development', d: 'Exploring opportunities in property investment, real estate development, property-related services and strategic collaborations that contribute to sustainable development.', href: '/services#realestate' },
  { t: 'ICT and Innovation', d: 'Embracing technology and innovation through digital solutions, ICT-related services, technology-enabled business development and innovation-driven initiatives.', href: '/services#ict' },
  { t: 'Learning and Development', d: 'Supporting knowledge advancement, skills development, professional training and educational opportunities through learning initiatives, institutional collaborations and capacity-building programs.', href: '/services#learning' },
  { t: 'International Trade and Logistics', d: 'Facilitating business opportunities across markets through international sourcing, import and export activities, trade development, distribution partnerships and logistics-related solutions.', href: '/services#trade' },
];

const COMMITMENTS = [
  'Providing thoughtful, innovative and customer-focused solutions.',
  'Conducting our business with integrity, professionalism and accountability.',
  'Building meaningful and mutually beneficial strategic partnerships.',
  'Embracing technology, innovation and continuous improvement.',
  'Exploring opportunities that promote enterprise development and sustainable growth.',
  'Maintaining a global outlook while remaining conscious of our Nigerian roots and responsibilities.',
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Dresberg Global Limited"
        title="Empowering Innovation, Expanding Possibilities."
        lead="A Nigerian-founded, globally oriented diversified enterprise connecting people, businesses, markets and opportunities across geographical boundaries and industry sectors."
        image="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/partnership" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-[#344E85]">
            Partner with us <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">
            Explore our divisions
          </Link>
        </div>
      </PageHero>

      {/* Who We Are */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <Reveal>
            <div className="relative">
              <img src="https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="A person standing on a mountain summit looking out over a vast landscape — possibilities beyond boundaries" loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-card" />
              <div className="glass absolute -bottom-6 left-6 rounded-3xl p-5 shadow-card">
                <p className="font-display text-lg font-extrabold leading-snug text-deep">One diversified group.<br />One vision. Endless possibilities.</p>
              </div>
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow="Who We Are" title={<>At Dresberg, we see possibilities <span className="text-gradient">where others see boundaries</span></>} />
            <Reveal delay={0.1}>
              <div className="mt-5 space-y-4 leading-relaxed text-slate-600">
                <p>Dresberg Global Limited is a Nigerian-founded, globally oriented diversified enterprise established with a vision to connect people, businesses, markets and opportunities across geographical boundaries and industry sectors.</p>
                <p>Driven by innovation, entrepreneurial thinking and a commitment to excellence, we operate across multiple business sectors, developing solutions, facilitating opportunities and building relationships that create sustainable value.</p>
                <p>We believe that the future belongs to enterprises that can adapt, innovate, collaborate and identify opportunities across an increasingly interconnected world. Guided by this belief, we pursue business opportunities that respond to evolving market needs, encourage enterprise development and contribute to economic and social progress.</p>
                <p>With our roots in Nigeria and an international outlook, we are committed to building a business that transcends geographical boundaries, embraces diverse markets and creates opportunities for individuals, businesses and institutions.</p>
                <p>At Dresberg Global Limited, we see possibilities where others see boundaries, and we believe that meaningful progress is achieved through innovation, collaboration and purposeful enterprise.</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {SECTORS.map((s) => (
                  <span key={s} className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-900 ring-1 ring-sky-200">{s}</span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Story" title={<>A name. A vision. <span className="text-gradient">A legacy.</span></>} lead="Every great enterprise begins with an idea, a vision and the determination to build something meaningful. For Dresberg Global Limited, even the name carries a story of personal identity, international experience and a long-term vision." />
          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <div className="rounded-3xl bg-[#3D5A99] px-10 py-8 text-center shadow-glow">
                <p className="font-display text-5xl font-extrabold tracking-wide text-white">DRE</p>
                <p className="mt-2 text-sm text-sky-200">from <span className="font-bold text-white">Andrew</span>, the founder's first name</p>
              </div>
              <span className="text-center font-display text-3xl font-extrabold text-sky-400">+</span>
              <div className="rounded-3xl bg-white px-10 py-8 text-center shadow-card ring-1 ring-sky-100">
                <p className="font-display text-5xl font-extrabold tracking-wide text-deep">BERG</p>
                <p className="mt-2 text-sm text-slate-500">a German word meaning <span className="font-bold text-deep">mountain</span></p>
              </div>
              <span className="text-center font-display text-3xl font-extrabold text-sky-400">=</span>
              <div className="rounded-3xl bg-gradient-to-br from-sky-500 to-[#3D5A99] px-10 py-8 text-center text-white shadow-glow">
                <Mountain className="mx-auto h-8 w-8" />
                <p className="mt-2 font-display text-2xl font-extrabold leading-snug">Andrew's mountain<br />of dreams</p>
              </div>
            </div>
          </Reveal>
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 text-slate-600">
            <Reveal><p className="leading-relaxed">The name <strong className="text-deep">DRESBERG</strong> is a combination of two elements: <strong className="text-deep">DRE</strong>, derived from a part of the name <strong className="text-deep">ANDREW</strong>, the first name of the founder, and <strong className="text-deep">BERG</strong>, a German word meaning mountain.</p></Reveal>
            <Reveal delay={0.05}><p className="leading-relaxed">The inspiration behind the word BERG came from the Founder's academic journey in Germany, where he pursued an MBA in Aviation and Tourism Management at Frankfurt University of Applied Sciences. During this period, the word became particularly meaningful to him, not only for its linguistic significance but also for what it represents.</p></Reveal>
            <Reveal delay={0.1}>
              <p className="leading-relaxed">A mountain is a symbol of strength, stability, endurance, elevation and permanence. It stands through changing seasons, withstands the passage of time and remains a powerful feature of the landscape across generations.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {MOUNTAIN_TRAITS.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#3D5A99] ring-1 ring-sky-200"><Mountain className="h-3.5 w-3.5 text-sky-500" />{t}</span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15}><p className="leading-relaxed">These qualities resonated deeply with the Founder's entrepreneurial aspirations and the kind of organization he envisioned building: a company founded on strong principles, guided by a clear vision and designed to endure beyond its founding generation.</p></Reveal>
            <Reveal delay={0.2}><p className="leading-relaxed">Thus, <strong className="text-deep">DRESBERG means Andrew's mountain of dreams</strong> and was conceived as more than a corporate name. It represents the aspiration to build an enterprise with the strength to withstand challenges, the vision to reach greater heights and the institutional foundation to grow and endure from one generation to another, just as a mountain stands through time.</p></Reveal>
            <Reveal delay={0.25}><p className="leading-relaxed">Established on this philosophy, Dresberg Global Limited was founded to pursue opportunities across diverse industries, connect markets and develop innovative business solutions. Today, the company continues to build on that founding vision, embracing innovation, strategic partnerships and sustainable enterprise development as it works towards becoming a respected Nigerian-founded global business.</p></Reveal>
            <Reveal delay={0.3}><p className="text-center font-display text-xl font-bold text-deep">DRESBERG: Built on a vision. Driven by purpose. Inspired by the enduring strength of a mountain.</p></Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal className="h-full">
              <div className="h-full rounded-[2rem] bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] p-8 text-white shadow-lift sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25"><Eye className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-2xl font-extrabold">Our Vision</h3>
                <p className="mt-3 text-lg leading-relaxed text-sky-100">To build a respected, innovative and globally competitive diversified enterprise that creates enduring value, connects opportunities and contributes meaningfully to economic and social development across generations.</p>
              </div>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <div className="h-full rounded-[2rem] border border-sky-100 bg-white p-8 shadow-card sm:p-10">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#3D5A99] text-white shadow-glow"><Target className="h-6 w-6" /></span>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-deep">Our Mission</h3>
                <p className="mt-3 text-lg leading-relaxed text-slate-600">To identify and develop opportunities across diverse business sectors by delivering innovative, customer-focused and sustainable solutions, building strategic partnerships and leveraging expertise, technology and enterprise to create lasting value for our stakeholders.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Core Values" title={<>The values behind <span className="text-gradient">every decision</span></>} lead="Our values define our corporate identity, guide our decisions and shape our relationships with customers, partners, employees and the communities in which we operate." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="h-full">
                <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition hover:shadow-lift">
                  <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-extrabold text-sky-100">{i + 1}</span>
                  <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-sky-500 text-white shadow-glow"><Gem className="h-5 w-5" /></span>
                  <h3 className="relative mt-4 font-display text-lg font-bold text-deep">{t}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.16} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-[#3D5A99] p-7 text-white shadow-glow">
                <Compass className="h-8 w-8 text-sky-300" />
                <p className="mt-4 font-display text-xl font-bold leading-snug">Guided by principle.<br />Driven by purpose.</p>
                <Link to="/services" className="mt-4 inline-flex items-center gap-2 font-bold text-sky-200 transition hover:text-white">See our divisions <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Business Philosophy */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Business Philosophy" title={<>Diversification with purpose. <span className="text-gradient">Innovation with impact.</span></>} lead="At Dresberg Global Limited, diversification is more than operating across multiple industries. It is a deliberate approach to identifying complementary opportunities, developing capabilities and creating value across interconnected sectors." />
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 text-center leading-relaxed text-slate-600">
            <Reveal><p>We recognize that the modern business environment presents opportunities that often extend beyond traditional industry boundaries. Our business philosophy therefore encourages adaptability, innovation, strategic thinking and collaboration.</p></Reveal>
            <Reveal delay={0.05}><p>Through our diverse business interests, we seek to connect people, businesses, resources and markets while developing solutions that respond to changing customer needs and emerging opportunities.</p></Reveal>
            <Reveal delay={0.1}><p className="font-semibold text-deep">We are guided by three fundamental principles:</p></Reveal>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="h-full">
                <TiltCard className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card">
                  <span className="font-display text-4xl font-extrabold text-gradient">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-deep">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.15}><p className="mx-auto mt-10 max-w-3xl text-center leading-relaxed text-slate-600">Our ambition is to build an integrated and resilient business organization whose different divisions complement one another while contributing to a common corporate vision.</p></Reveal>
        </div>
      </section>

      {/* Business Divisions */}
      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Business Divisions" title={<>Seven divisions. <span className="text-gradient">One commitment</span> to value creation.</>} lead="Our diversified business structure provides a platform for engaging with opportunities across several sectors. Each division represents a distinct area of business interest, united by our overarching commitment to innovation, excellence and value creation." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d, i) => (
              <Reveal key={d.t} delay={(i % 3) * 0.08} className="h-full">
                <Link to={d.href} className="group block h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition hover:shadow-lift">
                  <span className="font-display text-sm font-extrabold tracking-widest text-sky-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-deep">{d.t}</h3>
                  <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-slate-600">{d.d}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#3D5A99]">Explore division <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
            <Reveal delay={0.16} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-gradient-to-br from-sky-500 to-[#3D5A99] p-7 text-white shadow-glow">
                <Handshake className="h-8 w-8" />
                <div>
                  <p className="mt-4 font-display text-xl font-bold leading-snug">Interested in working<br />across divisions?</p>
                  <Link to="/partnership#enquire" className="mt-4 inline-flex items-center gap-2 font-bold text-sky-100 transition hover:text-white">Start a partnership <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Our Leadership" title={<>Visionary leadership. <span className="text-gradient">Purposeful enterprise.</span></>} />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[380px_1fr]">
            <Reveal>
              <div className="relative mx-auto max-w-sm">
                <div className="absolute -inset-3 rounded-[2.2rem] bg-gradient-to-br from-sky-300 to-[#3D5A99] opacity-30 blur-xl" aria-hidden />
                <img src="/images/founder-andrew.jpg" alt="Andrew Inalegwu Ochagla, Founder and Chief Executive Officer" loading="lazy" className="relative aspect-[462/506] w-full rounded-[2rem] object-cover shadow-lift ring-1 ring-sky-100" />
                <div className="glass absolute -bottom-5 left-5 right-5 rounded-2xl px-5 py-4 text-center shadow-card">
                  <p className="font-display text-lg font-extrabold leading-tight text-deep">Andrew Inalegwu Ochagla</p>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep">Founder and Chief Executive Officer</p>
                </div>
              </div>
            </Reveal>
            <div className="pt-6 lg:pt-0">
              <Reveal>
                <div className="space-y-4 leading-relaxed text-slate-600">
                  <p>Dresberg Global Limited is founded on the belief that enduring enterprises are built through vision, strategic thinking, sound leadership and a commitment to creating value.</p>
                  <p>The company's leadership is driven by an entrepreneurial outlook, international exposure and a passion for developing opportunities across industries and geographical boundaries.</p>
                  <p><strong className="text-deep">Andrew Inalegwu Ochagla</strong> is an entrepreneur and business development professional with a background spanning aviation, tourism, international business development and strategic leadership.</p>
                  <p>He holds an MBA in Aviation and Tourism Management from Frankfurt University of Applied Sciences, Germany. His international academic experience and professional exposure have contributed to his interest in global business, cross-border opportunities, enterprise development and strategic collaboration.</p>
                  <p>As the Founder and Chief Executive Officer of Dresberg Global Limited, he provides the strategic direction and entrepreneurial leadership behind the company's vision to build a diversified, innovative and internationally oriented enterprise.</p>
                  <p>His ambition is to establish Dresberg as an enduring institution that creates opportunities, develops meaningful business relationships and delivers sustainable value across generations.</p>
                </div>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a href={FOUNDER_LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-[#344E85]"><Linkedin className="h-4 w-4" /> Connect on LinkedIn</a>
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-900 ring-1 ring-sky-200"><Plane className="h-4 w-4 text-sky-600" /> MBA, Aviation & Tourism — Frankfurt</span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our Commitment" title={<>Founded on trust, innovation <span className="text-gradient">and enduring relationships</span></>} lead="At Dresberg Global Limited, we are committed to building a business organization founded on trust, innovation, professionalism and enduring relationships. We recognize that our success is closely connected to the value we create for our customers, partners, employees, stakeholders and the wider communities in which we operate." />
          <Reveal delay={0.1}>
            <p className="mt-10 text-center font-display text-lg font-bold text-deep">We are committed to:</p>
            <ul className="mx-auto mt-5 grid max-w-3xl gap-3 sm:grid-cols-2">
              {COMMITMENTS.map((c) => (
                <li key={c} className="flex items-start gap-2.5 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 text-sm font-medium leading-relaxed text-slate-700 shadow-sm">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" />{c}
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-slate-600">As we continue to grow and explore new opportunities, our commitment remains firmly anchored in our founding philosophy: <span className="font-semibold text-deep">to build an enterprise that stands for something meaningful today and remains relevant for generations to come.</span></p>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <SectionHeading eyebrow="Let's Build Something Meaningful Together" title={<>Great opportunities emerge when <span className="text-gradient">people and ideas come together</span></>} />
          <Reveal delay={0.05}>
            <div className="mx-auto mt-6 max-w-3xl space-y-4 leading-relaxed text-slate-600">
              <p>We believe that the greatest opportunities often emerge when people, ideas, expertise and resources come together.</p>
              <p>Whether you are seeking innovative business solutions, exploring new markets, considering a strategic partnership or looking to engage with us across our business divisions, we welcome the opportunity to connect.</p>
              <p>Let's explore possibilities, create meaningful relationships and build a future defined by innovation, collaboration and shared success.</p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link to="/partnership#enquire" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-7 py-3.5 font-bold text-white shadow-sm transition-colors hover:bg-[#344E85]"><Handshake className="h-4 w-4" /> Partner with Dresberg</Link>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-bold text-deep transition hover:bg-white">Get in touch <ArrowRight className="h-4 w-4 text-brand-deep" /></Link>
            </div>
            <p className="mt-10 font-display text-lg font-bold text-deep">Dresberg Global Limited</p>
            <p className="text-sm italic text-slate-500">Empowering Innovation, Expanding Possibilities.</p>
            <p className="text-sm font-semibold text-sky-700">One diversified group. One vision. Endless possibilities.</p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
