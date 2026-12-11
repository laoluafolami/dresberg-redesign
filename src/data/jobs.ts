export interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  experience: string;
  salary: string;
  description: string;
  requirements: string[];
  posted: string;
}

export const DEPARTMENTS = [
  { id: 'all', name: 'All Positions' },
  { id: 'business', name: 'Business Development' },
  { id: 'travel', name: 'Travel & Tourism' },
  { id: 'education', name: 'Education Services' },
  { id: 'tech', name: 'Technology' },
  { id: 'operations', name: 'Operations' },
];

export const JOBS: Job[] = [
  {
    id: 1,
    title: 'Business Development Manager',
    department: 'business',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    experience: '3-5 years',
    salary: '₦300,000 - ₦500,000',
    description: 'Lead business development initiatives and expand our global partnerships.',
    requirements: [
      "Bachelor's degree in Business Administration or related field",
      '3+ years of business development experience',
      'Strong communication and negotiation skills',
      'Experience in international business preferred',
    ],
    posted: '2024-03-15',
  },
  {
    id: 2,
    title: 'Travel Consultant',
    department: 'travel',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    experience: '2-4 years',
    salary: '₦200,000 - ₦350,000',
    description: 'Provide expert travel consultation and manage client travel arrangements.',
    requirements: [
      'Diploma/Degree in Tourism, Hospitality or related field',
      '2+ years in travel industry',
      'Knowledge of visa requirements and travel regulations',
      'Excellent customer service skills',
    ],
    posted: '2024-03-10',
  },
  {
    id: 3,
    title: 'Education Program Coordinator',
    department: 'education',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    experience: '2-3 years',
    salary: '₦250,000 - ₦400,000',
    description: 'Coordinate educational programs and manage student placement services.',
    requirements: [
      "Bachelor's degree in Education or related field",
      '2+ years in educational services',
      'Strong organizational and communication skills',
      'Experience with international education programs',
    ],
    posted: '2024-03-08',
  },
  {
    id: 4,
    title: 'Frontend Developer',
    department: 'tech',
    location: 'Abuja, Nigeria / Remote',
    type: 'Full-time',
    experience: '2-4 years',
    salary: '₦400,000 - ₦600,000',
    description: 'Develop and maintain modern web applications using React and TypeScript.',
    requirements: [
      "Bachelor's degree in Computer Science or related field",
      '2+ years of React/TypeScript experience',
      'Experience with modern web technologies',
      'Strong problem-solving skills',
    ],
    posted: '2024-03-05',
  },
  {
    id: 5,
    title: 'Operations Assistant',
    department: 'operations',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    experience: '1-2 years',
    salary: '₦150,000 - ₦250,000',
    description: 'Support daily operations and assist with administrative tasks.',
    requirements: [
      "Bachelor's degree or equivalent experience",
      '1+ years of administrative experience',
      'Proficiency in Microsoft Office Suite',
      'Strong attention to detail',
    ],
    posted: '2024-03-01',
  },
  {
    id: 6,
    title: 'Marketing Specialist',
    department: 'business',
    location: 'Abuja, Nigeria',
    type: 'Full-time',
    experience: '2-3 years',
    salary: '₦250,000 - ₦400,000',
    description: 'Develop and execute marketing strategies to promote our global services.',
    requirements: [
      "Bachelor's degree in Marketing or related field",
      '2+ years of marketing experience',
      'Digital marketing skills preferred',
      'Creative thinking and analytical skills',
    ],
    posted: '2024-02-28',
  },
];

export const BENEFITS = [
  { title: 'Competitive Salary', description: 'Market-competitive compensation packages with performance bonuses' },
  { title: 'Health Insurance', description: 'Comprehensive health insurance coverage for you and your family' },
  { title: 'Paid Time Off', description: 'Generous vacation days, sick leave, and public holidays' },
  { title: 'Professional Development', description: 'Training opportunities, conferences, and skill development programs' },
  { title: 'Global Opportunities', description: 'International assignments and cross-cultural work experiences' },
  { title: 'Collaborative Culture', description: 'A supportive, diverse team that values every voice' },
];
