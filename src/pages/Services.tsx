import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock3, Sparkles } from 'lucide-react';
import { PageHero, SectionHeading } from '../components/shared';
import { Reveal } from '../components/motion';
import { COMPANY } from '../data/content';

const primaryBtn =
  'inline-flex items-center gap-2 rounded-full bg-[#3D5A99] px-6 py-3 font-bold text-white shadow-glow transition hover:bg-[#344E85]';
const ghostBtn =
  'inline-flex items-center gap-2 rounded-full glass px-6 py-3 font-bold text-deep transition hover:bg-white';

function BulletList({ items, cols = '' }: { items: string[]; cols?: string }) {
  return (
    <ul className={`grid gap-x-6 gap-y-3 ${cols || 'sm:grid-cols-2'}`}>
      {items.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-slate-600">
          <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#3D5A99]" />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

function SubBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card sm:p-7">
      <h4 className="font-display text-lg font-bold text-deep">{title}</h4>
      <div className="mt-4">
        <BulletList items={items} cols="grid-cols-1" />
      </div>
    </div>
  );
}

function SoonBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-deep px-3.5 py-1.5 text-[11px] font-semibold text-cream shadow-lg">
      <Clock3 className="h-3.5 w-3.5" /> Under Development – Coming Soon
    </span>
  );
}

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="Diverse Solutions. Connected Opportunities. Lasting Value."
        lead="At Dresberg Global Limited, we believe that meaningful progress comes from identifying opportunities, connecting expertise and developing solutions that create lasting value. As a Nigerian-founded, globally oriented diversified enterprise, we operate across complementary business sectors, bringing together innovation, entrepreneurship, strategic partnerships and a commitment to excellence. Our services span travel, tourism and global mobility, agribusiness, ICT and innovation, e-commerce, real estate, learning and development, and international trade and logistics. Explore our areas of operation and discover how we can connect you to opportunities."
        image="https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=1920"
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className={primaryBtn}>
            Enquire now <ArrowRight className="h-4 w-4" />
          </Link>
          <Link to="/partnership" className={ghostBtn}>
            Partner with us <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </PageHero>

      {/* ============ CURRENTLY AVAILABLE SERVICES ============ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Currently Available Services"
              title={<>Travel, tourism {<span className="text-gradient">and global mobility</span>}</>}
            />
          </Reveal>
        </div>
      </section>

      {/* 1. Travel, Tourism and Global Mobility */}
      <section id="travel" className="scroll-mt-32 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#3D5A99] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5" /> Available now
              </span>
              <span className="font-display text-sm font-bold tracking-widest text-slate-400">01</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-deep sm:text-4xl">
              Explore the world. Access opportunities. Move with confidence.
            </h2>
            <div className="mt-5 max-w-4xl space-y-4 leading-relaxed text-slate-600">
              <p>
                We provide travel, tourism and mobility-related services designed to connect individuals,
                families, educational institutions and organizations with opportunities across borders.
              </p>
              <p>
                Our focus goes beyond travel arrangements. We seek to make international experiences,
                educational opportunities and global mobility pathways more accessible through information,
                guidance, service coordination and strategic collaborations.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <SubBlock
                title="Travel and Tourism"
                items={[
                  'Travel planning and coordination.',
                  'Flight and accommodation booking assistance.',
                  'Holiday, leisure and group travel arrangements.',
                  'Tour organization and destination experiences.',
                  'Tourism development and destination promotion.',
                  'Travel support for individuals, families and groups.',
                ]}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-[1.5rem] bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] p-6 text-white shadow-lift sm:p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200">A Dresberg Indigenous Initiative</p>
                <h4 className="mt-2 font-display text-lg font-bold">Dresberg Edu-Tourism</h4>
                <p className="mt-3 text-[15px] leading-relaxed text-sky-100/90">
                  Dresberg Edu-Tourism is an original initiative conceived and developed by Dresberg Global Limited
                  to bridge education and tourism through structured learning experiences, educational travel and
                  cultural exchange — expanding learning beyond the traditional classroom by giving students
                  opportunities to explore new destinations, experience different cultures and gain practical
                  international educational exposure.
                </p>
                <div className="mt-4">
                  <BulletList
                    cols="grid-cols-1"
                    items={[
                      'Educational excursions and destination-based learning.',
                      'Local and international educational tours.',
                      'School-to-school and institutional exchange programs.',
                      'Cultural immersion and experiential learning.',
                      'International exposure programs for primary, secondary and tertiary institution students.',
                      'Educational visits and learning-focused travel experiences.',
                    ]}
                  />
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-sky-100/90">
                  Through Dresberg Edu-Tourism, we aim to create meaningful connections between schools, students,
                  educational institutions, tourism operators and destinations, both within Africa and internationally.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <SubBlock
                title="International Education and Study Abroad"
                items={[
                  'Study-abroad information and advisory support.',
                  'International education pathway guidance.',
                  'Assistance with identifying suitable educational opportunities.',
                  'Institutional and educational partnership facilitation.',
                ]}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SubBlock
                title="Visa Advisory and Immigration Support"
                items={[
                  'Visa information and application guidance.',
                  'Assistance with understanding relevant documentation requirements.',
                  'Travel-related visa advisory support.',
                  'Referrals and collaboration with qualified professionals where specialized immigration or legal services are required.',
                ]}
              />
            </Reveal>
            <Reveal>
              <SubBlock
                title="Relocation, Residency and Second Citizenship"
                items={[
                  'International relocation information and guidance.',
                  'Exploration of suitable residency pathways.',
                  'Information on citizenship by descent and naturalization.',
                  'Guidance on eligible second citizenship opportunities, including citizenship-by-investment programs where applicable.',
                  'Coordination and referrals through appropriately qualified or authorized professionals.',
                ]}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SubBlock
                title="Workforce and Talent Mobility"
                items={[
                  'International employment and workforce mobility opportunities.',
                  'Cross-border talent sourcing and placement initiatives.',
                  'Employer and institutional partnership facilitation.',
                  'International workforce development collaborations.',
                ]}
              />
            </Reveal>
          </div>

          <Reveal>
            <p className="mt-8 rounded-2xl bg-sand px-5 py-4 text-sm leading-relaxed text-slate-600">
              Our global mobility services are guided by professionalism, transparency and responsible practice.
              Immigration, residency and citizenship outcomes remain subject to the applicable laws, eligibility
              requirements and decisions of the relevant authorities. We do not guarantee approvals or citizenship
              outcomes.
            </p>
            <p className="mt-4 text-[15px] text-slate-600">
              <strong className="text-deep">Who we serve:</strong> Individuals, families, students, schools,
              educational institutions, employers, tourism operators and organizations.
            </p>
            <p className="mt-2 font-display text-lg font-bold text-deep">
              Let’s help you explore your next opportunity.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/partnership" className={primaryBtn}>
                Enquire About Edu-Tourism, Travel and Global Mobility <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/tourism" className={ghostBtn}>
                Explore Tourism <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                Book Flight and Hotel Reservation <ArrowRight className="h-4 w-4" />
              </a>
              <a href={COMPANY.selar} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
                Book Paid Visa Consultation on Selar ₦20,000 <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      {/* 2. Agribusiness */}
      <section id="agribusiness" className="scroll-mt-32 bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#3D5A99] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5" /> Available now
              </span>
              <span className="font-display text-sm font-bold tracking-widest text-slate-400">02</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-deep sm:text-4xl">
              Agribusiness — Cultivating Opportunities. Growing Value. Sustaining Communities.
            </h2>
            <div className="mt-5 max-w-4xl space-y-4 leading-relaxed text-slate-600">
              <p>
                At Dresberg Global Limited, we see agriculture as a vital driver of economic growth, food security,
                enterprise development and sustainable livelihoods. Our Agribusiness division is focused on
                agricultural production, livestock rearing, the supply of quality farm produce and the development of
                commercially viable opportunities across the agricultural value chain.
              </p>
              <p>
                Through our farming and livestock activities, we are actively contributing to food production while
                connecting customers and business partners to quality agricultural products.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <SubBlock
                title="Crop Production and Farm Produce"
                items={[
                  'Quality Benue yams, sourced from the rich agricultural heartland of Benue State, Nigeria.',
                  'Maize cultivation and supply.',
                  'Groundnut cultivation and supply.',
                  'Other selected food crops and agricultural produce.',
                ]}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <SubBlock
                title="Livestock and Aquaculture"
                items={[
                  'Catfish farming and sales.',
                  'Chicken and poultry rearing and sales.',
                  'Opportunities for the supply of fish and poultry products to individual customers, households, food businesses and other interested buyers.',
                ]}
              />
            </Reveal>
            <Reveal>
              <div className="h-full rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card sm:p-7">
                <h4 className="font-display text-lg font-bold text-deep">Agricultural Produce Supply and Distribution</h4>
                <p className="mt-3 leading-relaxed text-slate-600">
                  We seek to connect agricultural production with market demand by facilitating access to quality farm
                  produce and livestock products. We welcome enquiries from retailers, wholesalers, food vendors,
                  restaurants, distributors and other prospective buyers interested in reliable agricultural supply
                  arrangements.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="h-full rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card sm:p-7">
                <h4 className="font-display text-lg font-bold text-deep">Agribusiness Development and Partnerships</h4>
                <p className="mt-3 leading-relaxed text-slate-600">
                  Beyond our current production activities, we are committed to exploring opportunities across the
                  agricultural value chain, including agricultural investments, value addition, processing,
                  distribution, market development and strategic partnerships.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <h3 className="mt-12 font-display text-2xl font-bold text-deep">Our Current Agricultural Products</h3>
            <p className="mt-2 text-slate-600">
              We currently offer selected agricultural and livestock products for sale, including:
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                ['Catfish', 'Farm-reared catfish available for sale.'],
                ['Chicken', 'Farm-reared poultry available for sale.'],
                ['Benue Yams', 'Authentic, quality yams from Benue State.'],
                ['Maize', 'Cultivated for commercial supply.'],
                ['Groundnuts', 'Under cultivation for future commercial supply.'],
              ].map(([name, desc]) => (
                <div key={name} className="rounded-[1.25rem] border border-black/[0.06] bg-white p-5 shadow-card">
                  <h4 className="font-display font-bold text-deep">{name}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Product availability, quantities and supply arrangements are subject to harvest cycles and current stock.
            </p>
          </Reveal>

          <Reveal>
            <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                ['/images/agri-1.jpg', 'From our farms and ponds'],
                ['/images/agri-2.jpg', 'Farm produce, ready for supply'],
                ['/images/agri-3.jpg', 'Livestock rearing'],
                ['/images/agri-4.jpg', 'Agricultural produce supply'],
              ].map(([src, label]) => (
                <figure key={src} className="group overflow-hidden rounded-[1.5rem] shadow-card">
                  <img src={src} alt={label} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                  <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-deep">{label}</figcaption>
                </figure>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="font-display text-2xl font-bold text-deep">Our Approach</h3>
              <p className="mt-2 leading-relaxed text-slate-600">
                We believe that successful agribusiness goes beyond production. It requires quality, market awareness,
                responsible farming practices, efficient distribution and strong relationships with customers and
                partners. Our approach is therefore centered on:
              </p>
              <div className="mt-5">
                <BulletList
                  cols="grid-cols-1"
                  items={[
                    'Quality agricultural production and supply.',
                    'Responsible livestock and aquaculture practices.',
                    'Building reliable relationships with buyers and distributors.',
                    'Exploring opportunities for agricultural value addition.',
                    'Developing sustainable partnerships across the agricultural value chain.',
                  ]}
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-2xl font-bold text-deep">Growing Together</h3>
              <div className="mt-2 space-y-4 leading-relaxed text-slate-600">
                <p>
                  Whether you are an individual customer looking to purchase quality farm produce, a retailer seeking
                  agricultural supplies, a food business interested in regular sourcing, or an organization exploring
                  agribusiness opportunities, Dresberg Global Limited welcomes the opportunity to connect with you.
                </p>
                <p>
                  At Dresberg, we are cultivating more than crops; we are growing opportunities, strengthening
                  agricultural enterprise and creating value.
                </p>
                <p>
                  Interested in purchasing our agricultural products, discussing supply arrangements or exploring an
                  agribusiness partnership? We would be pleased to hear from you.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/contact" className={primaryBtn}>
                  Enquire About Our Products <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className={ghostBtn}>
                  Discuss Supply Opportunities <ArrowRight className="h-4 w-4" />
                </a>
                <Link to="/partnership" className={ghostBtn}>
                  Partner With Us <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. ICT and Innovation */}
      <section id="ict" className="scroll-mt-32 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#3D5A99] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-lg">
                <Sparkles className="mr-1.5 inline h-3.5 w-3.5" /> Available now
              </span>
              <span className="font-display text-sm font-bold tracking-widest text-slate-400">03</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-deep sm:text-4xl">
              ICT and Innovation — Harnessing Technology. Driving Innovation. Expanding Possibilities.
            </h2>
            <div className="mt-5 max-w-4xl space-y-4 leading-relaxed text-slate-600">
              <p>
                Technology and innovation are essential drivers of modern enterprise, economic growth and global
                competitiveness. At Dresberg Global Limited, we recognize their potential to transform businesses,
                improve efficiency, connect markets and create new opportunities.
              </p>
              <p>
                Our ICT and Innovation division focuses on technology-enabled solutions, digital innovation and the
                development of forward-looking initiatives that address practical business needs and support
                sustainable growth. We are committed to exploring how technology, intelligent systems and
                entrepreneurial thinking can be translated into practical solutions that create value for businesses,
                institutions and individuals.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <h3 className="mt-10 font-display text-2xl font-bold text-deep">Our Areas of Service</h3>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {[
                ['ICT Solutions and Technology-Enabled Services', 'Exploring and delivering technology solutions that support business operations, organizational efficiency and digital advancement.'],
                ['Digital Transformation Support', 'Helping businesses and organizations identify opportunities to leverage digital technologies, improve processes and adapt to evolving business environments.'],
                ['Software and Digital Product Development', 'Developing innovative software concepts and technology-driven products designed to address practical needs and emerging market opportunities.'],
                ['Business Technology Solutions', 'Exploring digital tools and technology applications that enhance productivity, business intelligence and decision-making.'],
                ['Innovation and Enterprise Development', 'Supporting the development of innovative ideas, technology-driven initiatives and strategic collaborations.'],
                ['Technology Partnerships', 'Building relationships with technology providers, developers, institutions and other stakeholders to advance innovation and create shared value.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-[1.5rem] border border-black/[0.06] bg-white p-6 shadow-card sm:p-7">
                  <h4 className="font-display text-lg font-bold text-deep">{t}</h4>
                  <p className="mt-2 leading-relaxed text-slate-600">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1A2456] via-[#2C3E7A] to-[#46679F] text-white shadow-lift">
              <div className="grid lg:grid-cols-5">
                <div className="p-7 sm:p-10 lg:col-span-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-200">Our Flagship Innovation Project</p>
                  <h3 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
                    DLIE – Dresberg Lead Intelligence Enterprise
                  </h3>
                  <p className="mt-1 font-display font-bold text-sky-200">
                    Turning Business Data into Intelligence. Connecting Opportunities to Growth.
                  </p>
                  <div className="mt-4 space-y-4 leading-relaxed text-sky-100/90">
                    <p>
                      DLIE (Dresberg Lead Intelligence Enterprise) is a proprietary software initiative of Dresberg
                      Global Limited, being developed to transform how organizations discover business opportunities,
                      identify potential customers and manage their business development activities.
                    </p>
                    <p>
                      Envisioned as a global, multilingual, AI-powered Lead Intelligence and Business Development
                      Platform, DLIE is designed to bring together intelligent lead discovery, data enrichment, lead
                      scoring, business intelligence, executive analytics and customer relationship management within
                      an integrated digital environment.
                    </p>
                    <p>
                      The platform aims to help organizations move beyond conventional contact searches and static lead
                      lists by providing deeper insights into potential customers, organizations, markets and
                      commercial opportunities.
                    </p>
                  </div>
                </div>
                <div className="relative lg:col-span-2">
                  <img src="/images/dlie-platform.jpg" alt="DLIE — Dresberg Lead Intelligence Enterprise platform" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="border-t border-white/15 p-7 sm:p-10">
                <h4 className="font-display text-xl font-bold">Key Product Capabilities</h4>
                <p className="mt-1 text-sky-100/80">DLIE is being developed around eight interconnected capability areas:</p>
                <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                  {[
                    ['Intelligent Lead Discovery', 'Identifying potential customers, organisations, business contacts and commercial opportunities from approved sources.'],
                    ['AI-Powered Lead Enrichment', 'Transforming incomplete lead records into more comprehensive business and contact intelligence.'],
                    ['Intelligent Lead Scoring', 'Assessing, ranking and prioritising potential leads based on relevant business signals and explainable scoring criteria.'],
                    ['Executive Analytics', 'Providing geographic, financial and strategic insights to support business planning and informed decision-making.'],
                    ['CRM and Business Development', 'Supporting the management of customer relationships, business engagements, tasks, opportunities, proposals and quotations.'],
                    ['Enterprise Security', 'Incorporating security and organisational controls designed to protect users, business information and system integrity.'],
                    ['Commercial Licensing', 'Supporting a flexible subscription-based commercial model, including user management, licensing and usage arrangements.'],
                    ['Cloud and Mobile Accessibility', 'Envisioning secure, scalable and flexible access to the platform through web and mobile environments.'],
                  ].map(([t, d], i) => (
                    <li key={t} className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/10">
                      <p className="font-display text-sm font-bold text-sky-200">{String(i + 1).padStart(2, '0')}</p>
                      <h5 className="mt-1 font-display font-bold">{t}</h5>
                      <p className="mt-1 text-sm leading-relaxed text-sky-100/85">{d}</p>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  <div>
                    <h4 className="font-display text-xl font-bold">Global Vision. Local Intelligence.</h4>
                    <div className="mt-3 space-y-3 leading-relaxed text-sky-100/90">
                      <p>
                        DLIE is being developed with a global market orientation, while placing particular strategic
                        emphasis on strengthening business intelligence across Africa, emerging markets and other
                        commercially underserved regions.
                      </p>
                      <p>
                        Its ambition is to combine international reach with relevant local-market intelligence,
                        multilingual capabilities and actionable business insights. Our vision for DLIE is simple: to
                        make business intelligence more accessible, actionable and valuable, enabling organizations to
                        identify opportunities, make informed decisions and pursue sustainable growth.
                      </p>
                    </div>
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-300/20 px-3.5 py-1.5 text-[11px] font-semibold text-sky-100 ring-1 ring-sky-300/40">
                      <Clock3 className="h-3.5 w-3.5" /> In Development
                    </span>
                    <p className="mt-3 leading-relaxed text-sky-100/90">
                      DLIE is currently undergoing further development and productisation. Its customer-facing
                      platform, commercial deployment and additional capabilities are being advanced towards future
                      release. Further information about its features, access and commercial availability will be
                      announced as the project progresses.
                    </p>
                  </div>
                </div>
                <div className="mt-8 border-t border-white/15 pt-6">
                  <h4 className="font-display text-xl font-bold">Our Commitment</h4>
                  <p className="mt-2 max-w-4xl leading-relaxed text-sky-100/90">
                    At Dresberg Global Limited, we believe innovation should deliver practical value. Our approach to
                    ICT and Innovation is therefore centered on identifying opportunities where technology can solve
                    problems, improve processes, strengthen business intelligence and support sustainable enterprise
                    development. Through our technology initiatives, proprietary product development and strategic
                    collaborations, we aim to contribute to a more connected, intelligent and opportunity-driven
                    business environment.
                  </p>
                  <p className="mt-3 text-sky-100/90">
                    <strong className="text-white">Who We Serve:</strong> Businesses, entrepreneurs, institutions,
                    organizations, technology partners and individuals seeking technology-enabled solutions and
                    innovation opportunities.
                  </p>
                  <p className="mt-2 font-display text-lg font-bold">Let’s turn innovative ideas into practical solutions.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[#1A2456] shadow-card transition hover:bg-sky-50">
                      Enquire About ICT and Innovation <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link to="/partnership" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-6 py-3 font-bold text-white ring-1 ring-white/30 transition hover:bg-white/20">
                      Explore Partnership Opportunities <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      {/* ============ EXPANDING OUR HORIZONS ============ */}
      <section className="bg-sky-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Expanding Our Horizons"
              title={<>Divisions in development <span className="text-gradient">— coming soon</span></>}
              lead="The following divisions form part of Dresberg Global Limited's long-term diversification and growth strategy. They are currently under development and will be introduced as they become operational."
            />
          </Reveal>

          <div className="mt-14 space-y-16">
            {/* 4. E-Commerce */}
            <div id="ecommerce" className="scroll-mt-32">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <SoonBadge />
                  <span className="font-display text-sm font-bold tracking-widest text-slate-400">04</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-deep">
                  E-Commerce and Digital Markets
                </h3>
                <p className="mt-1 font-display text-lg font-bold text-[#3D5A99]">
                  Connecting products, people and markets in a digital economy.
                </p>
                <div className="mt-5 grid items-center gap-8 lg:grid-cols-2">
                  <div>
                    <p className="leading-relaxed text-slate-600">
                      We are developing opportunities within e-commerce and digital markets to support online
                      commerce, digital business development and connections between buyers, sellers and emerging
                      markets.
                    </p>
                    <p className="mt-4 font-semibold text-deep">Our planned areas of focus include:</p>
                    <div className="mt-3">
                      <BulletList cols="grid-cols-1" items={[
                        'Online marketplaces and digital commerce.',
                        'E-commerce business development.',
                        'Digital product and market access opportunities.',
                        'Online retail and distribution partnerships.',
                        'Digital business solutions and commercial collaborations.',
                      ]} />
                    </div>
                  </div>
                  <img src="/images/ecommerce-digital.jpg" alt="E-Commerce and Digital Markets" loading="lazy" className="aspect-[1330/499] w-full rounded-[2rem] object-cover shadow-card" />
                </div>
              </Reveal>
            </div>

            {/* 5. Real Estate */}
            <div id="realestate" className="scroll-mt-32">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <SoonBadge />
                  <span className="font-display text-sm font-bold tracking-widest text-slate-400">05</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-deep">
                  Real Estate and Property Development
                </h3>
                <p className="mt-1 font-display text-lg font-bold text-[#3D5A99]">
                  Building value. Developing spaces. Creating opportunities.
                </p>
                <p className="mt-5 max-w-4xl leading-relaxed text-slate-600">
                  Our real estate division is being developed to explore opportunities in property investment,
                  development and related services, with a focus on sustainable value creation and strategic
                  partnerships.
                </p>
                <p className="mt-4 font-semibold text-deep">Our planned areas of focus include:</p>
                <div className="mt-3 max-w-4xl">
                  <BulletList items={[
                    'Real estate investment opportunities.',
                    'Property development and project partnerships.',
                    'Residential and commercial property opportunities.',
                    'Property acquisition and market connections.',
                    'Real estate development collaborations.',
                  ]} />
                </div>
              </Reveal>
            </div>

            {/* 6. Learning and Development */}
            <div id="learning" className="scroll-mt-32">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <SoonBadge />
                  <span className="font-display text-sm font-bold tracking-widest text-slate-400">06</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-deep">
                  Learning and Development
                </h3>
                <p className="mt-1 font-display text-lg font-bold text-[#3D5A99]">
                  Building knowledge. Developing capabilities. Empowering people.
                </p>
                <p className="mt-5 max-w-4xl leading-relaxed text-slate-600">
                  We believe that knowledge, skills and continuous development are essential to individual advancement
                  and organizational success. Our Learning and Development division is being developed to provide
                  opportunities that support education, professional growth, capacity building and lifelong learning.
                </p>
                <p className="mt-4 font-semibold text-deep">Our planned areas of focus include:</p>
                <div className="mt-3 max-w-4xl">
                  <BulletList items={[
                    'Professional and skills development programs.',
                    'Training and capacity-building initiatives.',
                    'Leadership and entrepreneurship development.',
                    'Corporate learning and development solutions.',
                    'Educational and institutional collaborations.',
                    'Knowledge exchange and development partnerships.',
                  ]} />
                </div>
              </Reveal>
            </div>

            {/* 7. International Trade and Logistics */}
            <div id="trade" className="scroll-mt-32">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <SoonBadge />
                  <span className="font-display text-sm font-bold tracking-widest text-slate-400">07</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-deep">
                  International Trade and Logistics
                </h3>
                <p className="mt-1 font-display text-lg font-bold text-[#3D5A99]">
                  Connecting markets. Facilitating trade. Moving opportunities.
                </p>
                <p className="mt-5 max-w-4xl leading-relaxed text-slate-600">
                  As global commerce continues to evolve, we recognize the importance of efficient trade connections
                  and dependable logistics solutions. Our International Trade and Logistics division is being developed
                  to explore opportunities that connect businesses, products and markets across national and
                  international borders.
                </p>
                <p className="mt-4 font-semibold text-deep">Our planned areas of focus include:</p>
                <div className="mt-3 max-w-4xl">
                  <BulletList items={[
                    'Import and export trade opportunities.',
                    'International sourcing and procurement.',
                    'Trade facilitation and market connections.',
                    'Logistics and supply-chain collaborations.',
                    'Distribution and commercial partnerships.',
                    'Cross-border trade development.',
                  ]} />
                </div>
              </Reveal>
            </div>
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
            <div className="mt-2 space-y-4 leading-relaxed text-slate-600">
              <p>
                At Dresberg Global Limited, diversification is purposeful. Each business division represents an
                opportunity to create value, build meaningful connections and contribute to economic and social
                development.
              </p>
              <p>
                Whether you are an individual seeking international opportunities, a business looking for innovative
                solutions, an agricultural entrepreneur exploring partnerships or an organization interested in
                collaboration, we welcome the opportunity to connect.
              </p>
            </div>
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
