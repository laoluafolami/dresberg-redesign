import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Building2, CheckCircle2, Cpu, Globe2, GraduationCap, Handshake,
  Leaf, Mail, Plane, Send, Ship, ShoppingBag, Sparkles, Sprout,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero, SectionHeading } from '../components/shared';
import { EASE, Reveal, TiltCard } from '../components/motion';
import { COMPANY } from '../data/content';
import { markFormStart, submitForm } from '../lib/api';

const PARTNER_EMAIL = 'partnerships@dresbergglobal.com';

const TRAVEL_AREAS: [string, string][] = [
  ['Tourism Development and Destination Promotion', 'Destination marketing, tourism development, tour organization and management, destination branding, cultural tourism and cross-border tourism initiatives.'],
  ['Travel and Hospitality Solutions', 'Travel services, hospitality partnerships, accommodation solutions, destination experiences and related travel support services.'],
  ['International Education and Study Abroad', 'Institutional partnerships, international student recruitment, overseas study opportunities, educational exchanges, academic placement and pathways for accessing international educational opportunities.'],
  ['Visa Advisory and Immigration Support', 'Visa information, application guidance, documentation support and collaboration with qualified immigration and legal professionals to facilitate legitimate international travel and mobility processes.'],
  ['International Relocation and Residency Solutions', 'Relocation planning, residency pathway advisory, destination research and settlement support for individuals and families seeking opportunities to live, work or establish themselves abroad.'],
  ['Citizenship and Second Citizenship Advisory', 'Guidance on legitimate citizenship acquisition pathways, including citizenship by descent, naturalization and eligible citizenship-by-investment programs, in collaboration with appropriately qualified and authorized professionals where required.'],
  ['International Workforce and Talent Mobility', 'Cross-border recruitment, workforce development, international placement and employer-led mobility programs, connecting qualified professionals with legitimate international employment opportunities.'],
  ['Strategic Mobility Partnerships', 'Collaborations with immigration law firms, relocation agencies, international recruitment organizations, educational institutions, tourism operators and other specialist service providers.'],
];

const EDU_POINTS = [
  'Educational excursions and organized learning trips',
  'International educational tours and experiential learning programs',
  'School-to-school and institutional exchange programs',
  'Cultural immersion and cross-cultural learning experiences',
  'International exposure programs for primary, secondary and higher institution students',
  'Destination-based educational experiences and academic visits',
  'Partnerships with schools, educational institutions, tourism organizations and international program providers',
];

const AREAS = [
  { icon: ShoppingBag, title: 'E-Commerce and Digital Markets', lead: 'Partnerships that support digital commerce, market access, online business development and technology-enabled commercial opportunities.', points: ['E-commerce platforms and digital marketplaces', 'Online retail and distribution networks', 'Digital business solutions', 'Strategic product sourcing and distribution', 'Cross-border digital commerce', 'Technology-enabled business development'] },
  { icon: Sprout, title: 'Agribusiness and Agricultural Development', lead: 'Relationships with agricultural enterprises, farmers’ cooperatives, agritech companies, research institutions, processors, distributors and investors.', points: ['Agricultural production and value-chain development', 'Agribusiness investment and enterprise development', 'Agricultural technology and innovation', 'Food processing, storage and distribution', 'Agricultural market access and international trade', 'Sustainable agricultural practices'] },
  { icon: Building2, title: 'Real Estate and Property Development', lead: 'Collaborations with property developers, real estate investors, construction companies, architects, property consultants and other industry stakeholders.', points: ['Property development and investment', 'Real estate project partnerships', 'Property marketing and management', 'Infrastructure and development initiatives', 'Joint investment and development opportunities'] },
  { icon: Cpu, title: 'ICT and Innovation', lead: 'Partnerships with technology companies, software developers, digital solution providers, innovation hubs, research institutions and technology-driven enterprises.', points: ['Information and communication technology solutions', 'Digital transformation and innovation', 'Technology development and deployment', 'Digital platforms and business automation', 'Innovation-driven enterprise development', 'Technology knowledge exchange and capacity building'] },
  { icon: GraduationCap, title: 'Learning and Development', lead: 'Collaborations with educational institutions, training organizations, professional bodies, international learning providers and development partners.', points: ['Educational partnerships and institutional exchanges', 'Professional training and development', 'Skills acquisition and capacity building', 'International learning opportunities', 'Workforce development initiatives', 'Knowledge transfer and educational innovation'] },
  { icon: Ship, title: 'International Trade and Logistics', lead: 'Relationships with manufacturers, exporters, importers, distributors, logistics companies, trade organizations and international business networks.', points: ['Import and export business development', 'International sourcing and distribution', 'Cross-border trade facilitation', 'Supply-chain and logistics partnerships', 'Market entry and expansion initiatives', 'Trade missions and business networking'] },
];

const MODELS: [string, string][] = [
  ['Strategic Alliances', 'Long-term business relationships that bring together complementary strengths, expertise and resources to pursue shared strategic objectives.'],
  ['Joint Ventures and Business Partnerships', 'Collaborative business arrangements involving shared opportunities, agreed responsibilities, resources and mutually defined commercial objectives.'],
  ['Institutional Collaborations', 'Partnerships with educational institutions, government agencies, professional bodies, development organizations and other institutions to advance shared programs and initiatives.'],
  ['Investment and Project Partnerships', 'Opportunities to collaborate with investors and business entities on commercially viable projects, enterprise development and sector-specific initiatives.'],
  ['Technical and Knowledge Partnerships', 'Collaborations involving professional expertise, technology, research, innovation, training and the exchange of knowledge.'],
  ['Market Access and Distribution Partnerships', 'Relationships that support access to new markets, distribution channels, business networks and cross-border commercial opportunities.'],
];

const WHY: [string, string][] = [
  ['Diversified Business Interests', 'Our presence across multiple business sectors provides opportunities to explore cross-industry relationships and identify new areas of mutual interest.'],
  ['Global Outlook, Local Understanding', 'As a Nigerian-founded enterprise with an international outlook, we recognize the importance of understanding local markets while embracing global opportunities and perspectives.'],
  ['Innovation and Adaptability', 'We value fresh ideas, innovative approaches and practical solutions that respond to changing business environments.'],
  ['Commitment to Excellence', 'We place importance on professionalism, integrity, accountability and the pursuit of quality in our business relationships.'],
  ['Mutual Value Creation', 'We seek partnerships founded on shared objectives, complementary capabilities and mutually beneficial outcomes.'],
  ['Long-Term Relationship Building', 'We believe in developing relationships that extend beyond individual transactions and create opportunities for sustained growth and collaboration.'],
];

const STEPS: [string, string][] = [
  ['Initial Engagement', 'Prospective partners introduce their organizations, areas of interest and proposed collaboration through our partnership enquiry channel.'],
  ['Review and Assessment', 'We review the proposal to understand its objectives, relevance to our business interests, potential value and opportunities for collaboration.'],
  ['Consultation and Engagement', 'Where there is a potential alignment of interests, we initiate discussions to explore the proposed collaboration, expectations and possible areas of cooperation.'],
  ['Partnership Development', 'Subject to mutual interest, we work towards defining the partnership structure, responsibilities, objectives, deliverables and applicable terms.'],
  ['Formalization and Implementation', 'Agreed partnerships are formalized through appropriate documentation before implementation, monitoring and continued engagement.'],
];

const ORG_TYPES = ['Private Company', 'Government Agency', 'Educational Institution', 'Non-Governmental Organization', 'Development Organization', 'Investment Group', 'Individual Entrepreneur', 'Other'];
const INTERESTS = ['Travel, Tourism and Global Mobility', 'E-Commerce and Digital Markets', 'Agribusiness', 'Real Estate and Property Development', 'ICT and Innovation', 'Learning and Development', 'International Trade and Logistics', 'Cross-sector Collaboration', 'Other'];
const MODEL_OPTIONS = ['Strategic Alliance', 'Joint Venture', 'Investment Partnership', 'Institutional Collaboration', 'Technical or Knowledge Partnership', 'Market Access or Distribution Partnership', 'Other'];

export default function Partnership() {
  const [form, setForm] = useState({
    name: '', organisation: '', email: '', phone: '', country: '', website: '',
    orgType: 'Private Company', interest: INTERESTS[0], model: MODEL_OPTIONS[0],
    message: '', extra: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [ref, setRef] = useState('');

  useEffect(() => { markFormStart('partnership'); }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.organisation.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || !form.country.trim() || form.message.trim().length < 10) {
      setError('Please complete the required fields: full name, organisation, a valid email, country of residence/business, and a brief description of the proposed collaboration.');
      return;
    }
    setError('');
    setSending(true);
    const res = await submitForm('partnership', {
      ...form,
      subject: `Partnership: ${form.interest}`,
      message: `${form.message}${form.extra ? `\n\nAdditional information: ${form.extra}` : ''}`,
    });
    setSending(false);
    if (res.ok) {
      setRef(res.ref ?? '');
      setSubmitted(true);
      return;
    }
    const text = `Hello Dresberg, I'm ${form.name} from ${form.organisation} (${form.email}). Partnership interest: ${form.interest}. ${form.message}`;
    window.open(`${COMPANY.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setError('Our form server is not reachable from this preview, so we opened WhatsApp with your message ready to send. You can also email us at partnerships@dresbergglobal.com.');
  };

  const inputCls = 'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] text-deep shadow-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20';

  return (
    <div>
      <PageHero
        eyebrow="Partnerships and collaborations"
        title="Partnerships & Collaborations"
        lead="Building Partnerships. Creating Opportunities. Delivering Shared Value."
        image="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1920"
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal><p className="text-lg leading-relaxed text-slate-700">At Dresberg Global Limited, we believe that meaningful partnerships are essential to unlocking opportunities, driving innovation and creating sustainable value.</p></Reveal>
          <Reveal delay={0.08}><p className="mt-5 leading-relaxed text-slate-600">In an increasingly interconnected world, collaboration provides the foundation for expanding markets, exchanging expertise, developing innovative solutions and achieving shared business objectives.</p></Reveal>
          <Reveal delay={0.16}><p className="mt-5 leading-relaxed text-slate-600">As a Nigerian-founded, globally oriented diversified enterprise, we are committed to building strategic relationships with organizations, businesses, institutions and individuals who share our vision of progress, innovation, excellence and sustainable development.</p></Reveal>
          <Reveal delay={0.24}><p className="mt-5 leading-relaxed text-slate-600">Whether through strategic alliances, institutional collaborations, joint ventures, investment partnerships or business development initiatives, we welcome opportunities to connect with like-minded partners and explore possibilities that create lasting mutual value.</p></Reveal>
          <Reveal delay={0.32}><p className="mt-6 border-l-4 border-sky-400 pl-5 font-display text-xl font-bold leading-snug text-deep">Together, we can connect markets, transform ideas into opportunities and build solutions that make a difference.</p></Reveal>
        </div>
      </section>

      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading eyebrow="1 · Our partnership philosophy" title={<>More than business <span className="text-gradient">arrangements</span></>} />
          <Reveal><p className="mt-6 leading-relaxed text-slate-600">At Dresberg Global Limited, we view partnerships as more than business arrangements. We see them as opportunities to combine strengths, share knowledge, leverage resources and achieve outcomes that may be difficult to accomplish independently.</p></Reveal>
          <Reveal delay={0.08}><p className="mt-4 leading-relaxed text-slate-600">Our approach is founded on mutual trust, shared objectives, transparency, professional integrity and a commitment to delivering value. We seek to establish relationships that are commercially viable, strategically relevant and beneficial to all participating parties.</p></Reveal>
          <Reveal delay={0.16}><p className="mt-4 leading-relaxed text-slate-600">We believe that successful partnerships should create opportunities not only for the organizations involved but also for the communities, markets and industries they serve.</p></Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="2 · Our areas of partnership interest" title={<>Where we welcome <span className="text-gradient">collaboration</span></>} lead="Our diversified business structure provides opportunities for collaboration across multiple sectors. We welcome partnerships that complement our business interests, strengthen our capabilities and support the development of innovative solutions." />

          <Reveal>
            <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-card">
              <div className="relative">
                <img src="https://images.pexels.com/photos/3184611/pexels-photo-3184611.jpeg?auto=compress&cs=tinysrgb&w=1920" alt="Travel and tourism collaboration" loading="lazy" className="h-56 w-full object-cover sm:h-72" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082F49]/85 via-[#082F49]/25 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#082F49]"><Plane className="h-3.5 w-3.5" /> A · Partner area</span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">Travel, Tourism and Global Mobility</h3>
                </div>
              </div>
              <div className="p-6 sm:p-10">
                <p className="max-w-3xl leading-relaxed text-slate-600">We welcome collaborations with travel and tourism companies, destination management organizations, hospitality providers, airlines, educational institutions, international mobility organizations, immigration professionals, relocation specialists and other relevant service providers.</p>
                <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">Our interests extend beyond conventional travel and tourism to encompass educational travel, international mobility and cross-border opportunities that connect people, institutions, destinations and businesses.</p>

                <div className="mt-8 rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 sm:p-8">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white"><Sparkles className="h-3.5 w-3.5" /> An indigenous Dresberg initiative</span>
                  <h4 className="mt-4 font-display text-xl font-extrabold text-deep sm:text-2xl">Edu-Tourism and Educational Travel</h4>
                  <p className="mt-3 leading-relaxed text-slate-600">Edu-Tourism is an indigenous initiative of Dresberg Global Limited, conceived to bridge education and tourism through structured learning experiences, educational travel, cultural exchange and international exposure.</p>
                  <p className="mt-3 leading-relaxed text-slate-600">The initiative seeks to create opportunities for students, educational institutions and young people to explore new environments, experience different cultures, broaden their perspectives and acquire practical knowledge beyond the traditional classroom setting. Through this homegrown initiative, Dresberg aims to develop innovative educational tourism programmes that connect schools and students with meaningful learning experiences across local and international destinations.</p>
                  <p className="mt-4 text-sm font-bold uppercase tracking-wide text-deep">Potential areas of collaboration</p>
                  <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {EDU_POINTS.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-[15px] leading-snug text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" /> {pt}</li>
                    ))}
                  </ul>
                  <p className="mt-4 leading-relaxed text-slate-600">We welcome collaborations with educational institutions, schools, tourism operators, destination management organizations, international partners and other relevant stakeholders interested in advancing educational tourism. Our ambition is to establish Edu-Tourism as a distinctive platform for experiential learning, cultural understanding and global exposure, while creating opportunities for students and educational institutions to engage meaningfully with the wider world.</p>
                </div>

                <p className="mt-8 text-sm font-bold uppercase tracking-wide text-deep">Tourism development and more potential collaboration areas</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {TRAVEL_AREAS.map(([t, d]) => (
                    <div key={t} className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5">
                      <h5 className="font-display font-bold text-deep">{t}</h5>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-6 leading-relaxed text-slate-600">Through these collaborations, we seek to develop integrated solutions that connect people, institutions and businesses with legitimate international opportunities while promoting responsible mobility, educational advancement, cultural exchange, professional standards and mutually beneficial relationships.</p>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {AREAS.map((a, i) => (
              <Reveal key={a.title} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition hover:shadow-lift">
                    <span className="text-xs font-bold uppercase tracking-widest text-sky-500">{'BCDEFG'[i]} · Partner area</span>
                    <span className="mt-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#3D5A99] text-white shadow-glow"><a.icon className="h-6 w-6" /></span>
                    <h3 className="mt-4 font-display text-xl font-bold leading-snug text-deep">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.lead}</p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {a.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" /> {pt}</li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="3 · Partnership models" title={<>Forms our collaboration <span className="text-gradient">can take</span></>} lead="We recognise that effective collaboration takes different forms depending on the objectives, capabilities and interests of the parties involved. Dresberg Global Limited is open to exploring various partnership arrangements, including:" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MODELS.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="h-full">
                <div className="relative h-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card">
                  <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-extrabold text-sky-100">{i + 1}</span>
                  <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-sky-500 text-white shadow-glow"><Handshake className="h-5 w-5" /></span>
                  <h3 className="relative mt-4 font-display text-lg font-bold leading-snug text-deep">{t}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}><p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-slate-500">All partnerships will be considered on their individual merits and subject to appropriate due diligence, mutually agreed terms and any necessary regulatory requirements.</p></Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="4 · Why partner with Dresberg" title={<>Why partner with <span className="text-gradient">Dresberg Global Limited?</span></>} lead="We believe that successful partnerships are built on complementary strengths, shared aspirations and a clear commitment to creating value. Our approach to collaboration is guided by the following principles:" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card transition hover:shadow-lift">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#3D5A99] text-white shadow-glow"><Leaf className="h-5 w-5" /></span>
                  <h3 className="mt-4 font-display text-lg font-bold leading-snug text-deep">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-sky-100 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="5 · Our approach to building partnerships" title={<>How a partnership <span className="text-gradient">begins</span></>} lead="We believe that meaningful collaborations begin with understanding. Our partnership engagement process is designed to encourage clear communication, identify shared interests and establish a foundation for productive relationships." />
          <div className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4">
            <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-sky-300 md:block" aria-hidden />
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1} className="relative">
                <motion.span initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, ease: EASE, delay: i * 0.08 }} className="relative z-10 mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#3D5A99] font-display text-lg font-extrabold text-white shadow-glow">{i + 1}</motion.span>
                <h3 className="mt-4 text-center font-display font-bold leading-snug text-deep">{t}</h3>
                <p className="mt-2 text-center text-sm leading-relaxed text-slate-600">{d}</p>
              </Reveal>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-4xl text-center">
            <SectionHeading eyebrow="6 · Let's explore opportunities together" title={<>Let's connect ideas, <span className="text-gradient">combine strengths</span></>} />
            <Reveal delay={0.05}>
              <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-slate-600">We are always interested in connecting with organizations, businesses, institutions and individuals who share our passion for innovation, enterprise development and sustainable growth.</p>
              <p className="mx-auto mt-3 max-w-3xl leading-relaxed text-slate-600">Whether you represent an established international organization, an emerging business, an educational institution, an investment group or a development organization, we welcome the opportunity to understand your objectives and explore areas of mutual interest.</p>
              <p className="mx-auto mt-3 max-w-3xl leading-relaxed text-slate-600">If you have a partnership proposal, an innovative business idea, an investment opportunity or a potential collaborative initiative, we would be pleased to hear from you.</p>
              <p className="mt-6 font-display text-xl font-bold text-deep">Let's connect ideas, combine strengths and create opportunities that deliver lasting value.</p>
              <p className="mt-1 font-display text-xl font-bold text-[#0284C7]">Partner With Dresberg Global Limited. Together, we can achieve more.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24" id="enquire">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionHeading eyebrow="7 · Partnership enquiry" title={<>Start a conversation <span className="text-gradient">with us</span></>} lead="We invite prospective partners to provide some information about their organization and proposed collaboration. This will help our team understand your interests and direct your enquiry appropriately." />
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-card sm:p-9">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: EASE }} className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-deep">Thank you for your interest</h3>
                  <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-600">Thank you for your interest in partnering with Dresberg Global Limited. Our team will review your enquiry and contact you where there is a potential alignment of interests.{ref && <> Reference: <span className="font-semibold text-deep">{ref}</span></>}</p>
                  <p className="mt-4 text-sm text-slate-500">Dresberg Global Limited — Empowering Innovation, Expanding Possibilities.</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Full name *</span><input required value={form.name} onChange={set('name')} className={inputCls} placeholder="Your full name" autoComplete="name" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Official email address *</span><input required type="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="you@organisation.com" autoComplete="email" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Organization / Company name *</span><input required value={form.organisation} onChange={set('organisation')} className={inputCls} placeholder="Organisation or company" autoComplete="organization" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Phone number (including country code)</span><input value={form.phone} onChange={set('phone')} className={inputCls} placeholder="+234 …" autoComplete="tel" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Country of residence / business *</span><input required value={form.country} onChange={set('country')} className={inputCls} placeholder="Country" autoComplete="country-name" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Organization's website (if applicable)</span><input value={form.website} onChange={set('website')} className={inputCls} placeholder="https://…" /></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Nature of organization</span><select value={form.orgType} onChange={set('orgType')} className={inputCls}>{ORG_TYPES.map((o) => <option key={o}>{o}</option>)}</select></label>
                  <label className="block"><span className="mb-1.5 block text-sm font-semibold text-deep">Area of partnership interest *</span><select value={form.interest} onChange={set('interest')} className={inputCls}>{INTERESTS.map((o) => <option key={o}>{o}</option>)}</select></label>
                  <label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-semibold text-deep">Proposed partnership model</span><select value={form.model} onChange={set('model')} className={inputCls}>{MODEL_OPTIONS.map((o) => <option key={o}>{o}</option>)}</select></label>
                  <label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-semibold text-deep">Brief description of proposed collaboration *</span><textarea required rows={5} value={form.message} onChange={set('message')} className={inputCls} placeholder="Tell us about the proposed collaboration, your objectives and what you hope to achieve together…" /></label>
                  <label className="block sm:col-span-2"><span className="mb-1.5 block text-sm font-semibold text-deep">Additional information or supporting documents (optional)</span><textarea rows={3} value={form.extra} onChange={set('extra')} className={inputCls} placeholder="Anything else we should know — links, documents summary, timelines…" /></label>
                  {error && <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600 sm:col-span-2">{error}</p>}
                  <button type="submit" disabled={sending} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3D5A99] px-7 py-3.5 font-bold uppercase tracking-wide text-white shadow-glow transition hover:bg-[#344E85] disabled:opacity-60 sm:col-span-2">{sending ? 'Sending…' : <>Send Partnership Enquiry <Send className="h-4 w-4" /></>}</button>
                  <p className="flex flex-wrap items-center justify-center gap-1.5 text-center text-sm text-slate-500 sm:col-span-2"><Mail className="h-4 w-4 text-[#0284C7]" /> Prefer email? Write to <a className="font-semibold text-[#0284C7] hover:underline" href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a></p>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 text-center">
              <p className="font-display text-lg font-bold text-deep">Dresberg Global Limited</p>
              <p className="mt-1 text-sm italic text-slate-500">Empowering Innovation, Expanding Possibilities.</p>
              <p className="text-sm text-slate-500">Connecting People. Building Partnerships. Creating Global Opportunities.</p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link to="/services" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white">Explore our services <ArrowRight className="h-4 w-4 text-brand-deep" /></Link>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3 font-bold text-white shadow-glow transition hover:bg-[#344E85]"><Globe2 className="h-4 w-4" /> Chat with our team</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}


