export const COMPANY = {
  name: 'Dresberg Global Limited',
  tagline: 'Driving Opportunities Beyond Borders',
  email: 'info@dresbergglobal.com',
  supportEmail: 'support@dresbergglobal.com',
  phoneDisplay: '+234 707 899 8979',
  phoneHref: 'tel:+2347078998979',
  whatsapp: 'https://wa.me/2347078998979',
  addressLines: ['5, Abubakar Audu Bako Crescent', 'Kado, FCT Abuja', 'Nigeria'],
  hours: [
    { label: 'Monday – Friday', value: '9:00 AM – 5:00 PM' },
    { label: 'Saturday – Sunday', value: 'Closed' },
    { label: 'E-Commerce', value: 'Open 9:00 AM – 9:00 PM daily' },
  ],
  selar: 'https://selar.com/776j679167',
  selarFee: '₦15,000',
};

export const SOCIALS = [
  { label: 'Facebook', href: 'https://web.facebook.com/profile.php?id=61581774050239&_rdc=1&_rdr#' },
  { label: 'X (Twitter)', href: 'https://x.com/dresbergglobal' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/dresberg-global-limited/' },
  { label: 'Instagram', href: 'https://www.instagram.com/dresbergglobal/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@dresbergglobal?lang=en' },
  { label: 'YouTube', href: 'https://www.youtube.com/@DresbergGlobal' },
  { label: 'WhatsApp', href: 'https://wa.me/2347078998979' },
];

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
];

export interface Service {
  id: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  status: 'active' | 'coming-soon';
  accent: string; // tailwind gradient classes
  note?: string;
  cta?: { label: string; href: string; external?: boolean };
  image: string;
}

export const SERVICES: Service[] = [
  {
    id: 'travel',
    title: 'Travel, Tourism & Global Mobility',
    short: 'Visa advisory, study abroad, edu-tourism and destination management.',
    description:
      'Comprehensive travel and global mobility services tailored to individuals, students, and organizations. From visa consultation to luxury holidays and educational tours.',
    features: [
      'Visa Advisory & Applications',
      'Study Abroad Programs',
      'Edu-Tourism & Academic Exchange',
      'Citizenship & Residency by Investment',
      'Destination Management',
      'Corporate Travel Solutions',
    ],
    status: 'active',
    accent: 'from-coral to-sun-deep',
    cta: { label: 'Book Consultation (₦15,000)', href: COMPANY.selar, external: true },
    image: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce & Digital Markets',
    short: 'Groceries, household essentials and smart retail — delivered digitally.',
    description:
      'Modern e-commerce platform offering groceries, household products, and smart retail solutions through intuitive, technology-driven shopping experiences.',
    features: [
      'Online Shopping Platform',
      'Grocery Delivery Services',
      'Household Products Marketplace',
      'Smart Retail Solutions',
      'Consumer-Supplier Connection',
      'Technology-Driven Experience',
    ],
    status: 'active',
    accent: 'from-coral to-sun-deep',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'agribusiness',
    title: 'Agribusiness Solutions',
    short: 'Mechanized farming, livestock and food processing for food security.',
    description:
      'Mechanized farming, livestock development, and food processing solutions creating value across the agricultural chain while promoting food security.',
    features: [
      'Mechanized Farming Solutions',
      'Livestock Development',
      'Food Processing Technology',
      'Agricultural Value Chain',
      'Food Security Initiatives',
      'Rural Empowerment Programs',
    ],
    status: 'coming-soon',
    accent: 'from-coral to-sun-deep',
    note: 'Currently under development. Stay connected for updates.',
    image: 'https://images.pexels.com/photos/2886937/pexels-photo-2886937.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'realestate',
    title: 'Real Estate & Development',
    short: 'Property sales, development and turnkey housing for modern living.',
    description:
      'Innovative housing and real estate solutions including property sales, development, and turnkey housing projects for modern living.',
    features: [
      'Property Sales & Investment',
      'Real Estate Development',
      'Turnkey Housing Projects',
      'Innovative Housing Solutions',
      'Property Management',
      'Development Consulting',
    ],
    status: 'coming-soon',
    accent: 'from-coral to-sun-deep',
    note: 'Updates will be announced via our digital platforms.',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'ict',
    title: 'ICT & Innovation Hub',
    short: 'Software, telecoms and digital transformation for modern business.',
    description:
      'Digital transformation through software development, telecommunications, and innovation-focused initiatives for the modern business landscape.',
    features: [
      'Software Development',
      'Digital Transformation',
      'Telecommunications Services',
      'Innovation Initiatives',
      'Technology Consulting',
      'Digital Infrastructure',
    ],
    status: 'coming-soon',
    accent: 'from-coral to-sun-deep',
    note: 'Service development in progress.',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'learning',
    title: 'Learning & Development',
    short: 'Leadership, global competence and next-generation learning programs.',
    description:
      'Advanced educational and training programs designed to nurture leadership, global competence, and innovation for the next generation.',
    features: [
      'Leadership Development',
      'Global Competence Training',
      'Innovation Programs',
      'Professional Skills',
      'Educational Solutions',
      'Next-Gen Learning',
    ],
    status: 'coming-soon',
    accent: 'from-coral to-sun-deep',
    note: 'Advanced programs in development.',
    image: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: 'trade',
    title: 'International Trade & Logistics',
    short: 'Import/export, global sourcing and end-to-end logistics.',
    description:
      'Seamless import/export operations, global sourcing, and end-to-end logistics solutions as your trusted partner for international commerce.',
    features: [
      'Import/Export Operations',
      'Global Sourcing Solutions',
      'End-to-End Logistics',
      'International Procurement',
      'Freight Forwarding',
      'Trade Compliance',
    ],
    status: 'coming-soon',
    accent: 'from-coral to-sun-deep',
    note: 'Comprehensive trade solutions coming soon.',
    image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export const HOME_SERVICES = [
  { title: 'Travel, Tourism & Global Mobility', description: 'Comprehensive visa services, destination management, and global mobility solutions for seamless international experiences.', serviceId: 'travel' },
  { title: 'E-Commerce & Digital Solutions', description: 'Innovative online marketplace platforms and digital commerce solutions connecting businesses with global markets.', serviceId: 'ecommerce' },
  { title: 'Agribusiness & Real Estate', description: 'Sustainable agricultural innovations and strategic real estate development projects across Nigeria and beyond.', serviceId: 'agribusiness' },
  { title: 'ICT & Learning Development', description: 'Cutting-edge technology solutions and professional development programs for digital transformation.', serviceId: 'ict' },
  { title: 'International Trade & Logistics', description: 'Strategic procurement, logistics management, and international trade facilitation services.', serviceId: 'trade' },
  { title: 'Real Estate & Development', description: 'Innovative housing and real estate solutions including property sales, development, and turnkey housing projects for modern living.', serviceId: 'realestate' },
];

export const STATS = [
  { value: 6, suffix: '+', label: 'Industry Sectors' },
  { value: 25, suffix: '+', label: 'Countries Reached' },
  { value: 1000, suffix: '+', label: 'Clients Served' },
  { value: 98, suffix: '%', label: 'Client Satisfaction' },
  { value: 20, suffix: '+', label: 'Years Combined Experience' },
  { value: 50, suffix: '+', label: 'Strategic Partnerships' },
];

export const VALUES = [
  { title: 'Innovation', description: 'Continuously embracing new ideas and technologies to drive progress and transformation.' },
  { title: 'Integrity', description: 'Conducting business with transparency and accountability in all our operations.' },
  { title: 'Excellence', description: 'Delivering premium service across all sectors with unwavering quality standards.' },
  { title: 'Sustainability', description: 'Supporting eco-friendly and long-term development goals for future generations.' },
  { title: 'Customer-Centricity', description: 'Putting client needs and satisfaction at the center of everything we do.' },
  { title: 'Respect', description: 'Promoting diversity, inclusion, and mutual growth in all our relationships.' },
];

export const DIVISIONS = [
  { title: 'E-Commerce', description: 'Digital marketplace solutions and online business infrastructure' },
  { title: 'Travel & Global Mobility', description: 'Destination management and international mobility services' },
  { title: 'Learning & Development', description: 'Professional training and educational advancement programs' },
  { title: 'Agribusiness & Food Processing', description: 'Agricultural innovation and food supply chain solutions' },
  { title: 'Real Estate & Property', description: 'Property development and real estate investment services' },
  { title: 'International Trade & Logistics', description: 'Global procurement, trade facilitation, and logistics management' },
];

export const HERO_IMAGES = [
  { url: 'https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Global Travel & Tourism' },
  { url: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'E-Commerce Excellence' },
  { url: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Education & Development' },
  { url: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'International Business' },
  { url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Global Opportunities' },
  { url: 'https://images.pexels.com/photos/2013153/pexels-photo-2013153.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Journeys Beyond Borders' },
  { url: 'https://images.pexels.com/photos/672532/pexels-photo-672532.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Travel & Tourism, Worldwide' },
  { url: 'https://images.pexels.com/photos/1089306/pexels-photo-1089306.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Nature, Unfiltered' },
  { url: 'https://images.pexels.com/photos/3152124/pexels-photo-3152124.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Discover Iconic Places' },
  { url: 'https://images.pexels.com/photos/2422347/pexels-photo-2422347.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Your Next Journey Starts Here' },
  { url: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Paris & Beyond' },
  { url: 'https://images.pexels.com/photos/1570816/pexels-photo-1570816.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Scenic Rail Journeys' },
  { url: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Dubai & the Emirates' },
  { url: 'https://images.pexels.com/photos/2265876/pexels-photo-2265876.jpeg?auto=compress&cs=tinysrgb&w=1920', title: 'Your Gateway to the World' },
];
