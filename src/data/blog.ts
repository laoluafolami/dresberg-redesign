export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  body: string[];
}

export const CATEGORIES = [
  { id: 'all', name: 'All Insights' },
  { id: 'Global Mobility Insights', name: 'Global Mobility Insights' },
  { id: 'Tourism Frontiers Africa', name: 'Tourism Frontiers Africa' },
  { id: 'Education and Development', name: 'Education and Development' },
  { id: 'Business and Trade Updates', name: 'Business and Trade Updates' },
];

export const POSTS: Post[] = [
  {
    slug: 'navigating-global-mobility',
    title: 'Navigating Global Mobility: Essential Tips for International Professionals',
    excerpt: 'Discover the key strategies and considerations when planning your international career move. From visa requirements to cultural adaptation, we cover everything you need to know.',
    category: 'Global Mobility Insights',
    author: 'Dresberg Global Team',
    date: 'March 15, 2024',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/346885/pexels-photo-346885.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Moving your career across borders is exciting — and complex. The professionals who make the jump successfully share one trait: they plan early. Start with the destination\u2019s visa landscape at least six months before your intended start date, because work categories, quotas and processing timelines differ sharply between countries and sectors.',
      'Next, build a documentation habit. Keep certified copies of your passport, academic credentials, employment letters and financial evidence in one organised folder, digital and physical. Most delays in mobility journeys are not rejections — they are missing paper.',
      'Finally, invest in cultural adaptation before you land: local business etiquette, communication styles and professional networks matter as much as the visa stamp. At Dresberg Global, our Global Mobility team walks with you through each of these steps, from advisory to arrival.',
    ],
  },
  {
    slug: 'educational-tourism-africa',
    title: 'The Rise of Educational Tourism in Africa: Opportunities and Trends',
    excerpt: 'Educational tourism is transforming how students experience learning abroad. Explore the growing trends in EduTourism across the African continent and the opportunities it presents.',
    category: 'Tourism Frontiers Africa',
    author: 'Dresberg Global Team',
    date: 'March 10, 2024',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Edu-tourism blends structured learning with travel — study tours, academic exchanges, language immersion and cultural programmes that move students beyond the classroom. Across Africa, demand is surging as families and institutions look for experiences that build global competence, not just certificates.',
      'The trend is reshaping destinations: historic cities, innovation hubs and nature-rich regions now compete to host short-term academic programmes, while local operators design curricula around heritage, sustainability and enterprise.',
      'For students, the benefit is compounding: cross-cultural fluency, independence and a network that spans continents. Dresberg\u2019s Edu-Tourism programmes pair rigorous academic partners with immersive cultural itineraries, handled end-to-end.',
    ],
  },
  {
    slug: 'building-global-competence',
    title: 'Building Global Competence: Why Cross-Cultural Skills Matter',
    excerpt: 'In today\u2019s interconnected world, cross-cultural competence is essential for professional success. Learn how to develop these critical skills for your global career.',
    category: 'Education and Development',
    author: 'Dresberg Global Team',
    date: 'March 5, 2024',
    readTime: '6 min read',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Technical skill gets you hired; cross-cultural competence gets you promoted. Employers competing in global markets prize professionals who can read a room in Lagos, London and Kuala Lumpur — adapting communication, negotiation and leadership styles to context.',
      'Building that competence is a practice, not a trait. Seek diverse teams, study the etiquette of markets you want to enter, and reflect on feedback from international colleagues. Short immersive programmes abroad accelerate the learning curve dramatically.',
      'Our Learning & Development division designs global-competence training for teams and individuals — practical, scenario-based programmes that turn cultural awareness into measurable professional advantage.',
    ],
  },
  {
    slug: 'ecommerce-expansion',
    title: 'E-Commerce Expansion: Strategies for Breaking into International Markets',
    excerpt: 'Looking to expand your e-commerce business globally? Discover proven strategies for successful international market entry and sustainable growth.',
    category: 'Business and Trade Updates',
    author: 'Dresberg Global Team',
    date: 'February 28, 2024',
    readTime: '8 min read',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Expanding e-commerce across borders fails most often at logistics and localisation, not demand. Before launch, map duties, delivery timelines and returns for each market — then localise language, payment methods and product presentation to match.',
      'A phased entry works best: start with one anchor market, prove unit economics, then extend. Partnering with local fulfilment and last-mile networks cuts delivery times that make or break repeat purchases.',
      'Dresberg\u2019s E-Commerce & Digital Markets division helps brands connect consumers and suppliers across borders with technology-driven shopping experiences built for growth.',
    ],
  },
  {
    slug: 'study-abroad-success-stories',
    title: 'Study Abroad Success Stories: Real Experiences from International Students',
    excerpt: 'Hear directly from students who have successfully navigated their study abroad journey. Their insights and experiences can help you prepare for your own adventure.',
    category: 'Education and Development',
    author: 'Dresberg Global Team',
    date: 'February 20, 2024',
    readTime: '10 min read',
    image: 'https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Every successful study-abroad story starts the same way: a decision made long before departure. Students who thrive say the difference was preparation — finances secured early, documents verified, and expectations researched honestly.',
      'On arrival, the lessons repeat: join societies beyond your own nationality, use office hours, and build a local support network fast. Homesickness fades when routine and community take root.',
      'Programs through Dresberg\u2019s Travel & Global Mobility team include pre-departure briefings and on-ground guidance, so students land ready — and parents stay informed at every step.',
    ],
  },
  {
    slug: 'visa-requirements-guide',
    title: 'Understanding Visa Requirements for Work and Study Programs',
    excerpt: 'A comprehensive guide to visa requirements, application processes, and essential documentation for international work and study opportunities.',
    category: 'Global Mobility Insights',
    author: 'Dresberg Global Team',
    date: 'February 15, 2024',
    readTime: '9 min read',
    image: 'https://images.pexels.com/photos/4126724/pexels-photo-4126724.jpeg?auto=compress&cs=tinysrgb&w=1200',
    body: [
      'Visa routes for work and study share a common skeleton — eligibility, evidence, application, biometrics, decision — but the details vary by country and category. Misreading one requirement can cost months.',
      'For study routes, expect proof of admission, tuition and living-cost funds, language evidence where required, and a credible study plan. Work routes typically centre on a verified job offer, skills evidence and employer sponsorship compliance.',
      'The safest approach is structured guidance from the first consultation. Dresberg Global\u2019s visa advisory service maps your profile to the right route, builds your evidence checklist and supports the application end-to-end.',
    ],
  },
];
