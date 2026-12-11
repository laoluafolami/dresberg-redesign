export interface LegalSection { heading: string; paragraphs: string[]; bullets?: string[] }

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: 'Scope',
    paragraphs: [
      'This Privacy Policy applies to all personal data collected, processed, and stored by Dresberg Global Limited through our website (www.dresbergglobal.com), digital platforms, and service delivery channels. It explains what we collect, why, how we protect it, and the choices you have.',
      'By using our services, you acknowledge this policy. Where law requires your consent before processing, we will seek it — and you may withdraw it at any time.',
    ],
  },
  {
    heading: 'Legal Basis and Governing Law',
    paragraphs: [
      'Dresberg Global Limited is incorporated under the laws of the Federal Republic of Nigeria, with its registered office at 5, Abubakar Audu Bako Crescent, Kado, FCT Abuja, Nigeria. Our processing is governed principally by the Nigeria Data Protection Act (NDPA) 2023, and where applicable by the EU General Data Protection Regulation (GDPR) and UK GDPR.',
      'We act as data controller for the personal data described in this policy, unless otherwise stated in a service-specific notice.',
    ],
  },
  {
    heading: 'Data We Collect',
    paragraphs: ['We collect only what we need to deliver our services well:'],
    bullets: [
      'Identity data — full name and contact details (email, phone number, address).',
      'Service data — enquiries, bookings, applications and correspondence you send us.',
      'Transaction data — payment confirmations processed via our partners (we do not store full card details).',
      'Technical data — IP address, browser type, device information and cookies used to operate and improve the site.',
      'Marketing preferences — channels you consent to receive updates through.',
    ],
  },
  {
    heading: 'How We Use Your Data',
    paragraphs: ['Your data is used to:'],
    bullets: [
      'Provide and manage the services you request (consultations, bookings, applications, orders).',
      'Respond to enquiries and provide customer support.',
      'Send service updates and, with your consent, marketing communications.',
      'Improve our website, platforms and service quality through analytics.',
      'Meet legal, regulatory and anti-fraud obligations.',
    ],
  },
  {
    heading: 'Lawful Bases for Processing',
    paragraphs: [
      'We rely on contract (to deliver what you asked for), legitimate interests (improving and securing our services), legal obligation (tax, regulatory and compliance duties), and consent (for marketing, withdrawable at any time).',
    ],
  },
  {
    heading: 'Disclosure of Your Data',
    paragraphs: [
      'We share data only where necessary: with service providers who process on our behalf under contract (hosting, payments, communications), with regulators or authorities where law requires, and in connection with a business reorganisation. We never sell your personal data.',
    ],
  },
  {
    heading: 'Your Rights',
    paragraphs: ['Subject to applicable law, you have the right to:'],
    bullets: [
      'Access a copy of your personal data.',
      'Request correction of inaccurate or incomplete data.',
      'Request deletion ("right to be forgotten") where no lawful basis requires retention.',
      'Object to or restrict certain processing, and withdraw consent at any time.',
      'Data portability — receive your data in a structured, commonly used format.',
      'Lodge a complaint with the Nigeria Data Protection Commission (NDPC) or your local regulator.',
    ],
  },
  {
    heading: 'Data Retention',
    paragraphs: [
      'We keep personal data only for as long as needed for the purposes collected, contractual obligations, or legal retention periods. Data no longer required is deleted or anonymised.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'We apply technical and organisational measures appropriate to the risk: encrypted connections (TLS), access controls on a need-to-know basis, secure storage, and regular review of our safeguards. No system is perfectly secure, but we work continuously to protect your information.',
    ],
  },
  {
    heading: 'Links to Other Websites',
    paragraphs: [
      'Our site may link to third-party websites. We are not responsible for their privacy practices; please review their policies before sharing personal data.',
    ],
  },
  {
    heading: 'Changes to this Policy',
    paragraphs: [
      'We may update this policy from time to time. Material changes will be posted on this page with a revised date. Questions can be sent to support@dresbergglobal.com.',
    ],
  },
];

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: 'Introduction',
    paragraphs: [
      'Welcome to Dresberg Global Limited. By accessing or using our website (www.dresbergglobal.com) and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.',
      'Dresberg Global Limited is registered in Nigeria with its office at 5, Abubakar Audu Bako Crescent, Kado, FCT Abuja, Nigeria.',
    ],
  },
  {
    heading: 'Our Services',
    paragraphs: [
      'Dresberg Global provides services across travel, tourism and global mobility; e-commerce and digital markets; agribusiness; real estate; ICT and innovation; learning and development; and international trade and logistics. Some divisions are announced as "coming soon" and are not yet available for purchase.',
      'Service descriptions on this website are summaries. The binding scope, fees and timelines for any engagement are set out in your agreement or order confirmation with us.',
    ],
  },
  {
    heading: 'User Responsibilities',
    paragraphs: ['By using our services you agree to:'],
    bullets: [
      'Provide accurate, complete and current information.',
      'Use the website and services lawfully and without infringing others\u2019 rights.',
      'Keep your account credentials confidential and notify us of unauthorised use.',
      'Not attempt to disrupt, reverse-engineer or gain unauthorised access to our systems.',
    ],
  },
  {
    heading: 'Fees and Payments',
    paragraphs: [
      'Fees for consultations and services are stated before purchase (for example, the standard visa-consultation fee payable via our Selar storefront). Payments are processed by third-party payment partners; refunds follow the policy in your order confirmation and applicable law.',
    ],
  },
  {
    heading: 'Intellectual Property',
    paragraphs: [
      'All content on this website — text, graphics, logos and software — is owned by or licensed to Dresberg Global Limited and protected by intellectual-property law. You may view and print pages for personal use; commercial reuse requires our written permission.',
    ],
  },
  {
    heading: 'Limitation of Liability',
    paragraphs: [
      'To the maximum extent permitted by law, Dresberg Global Limited is not liable for indirect, incidental or consequential loss arising from use of this website. Nothing in these terms limits liability that cannot lawfully be limited. Visa and immigration outcomes depend on issuing authorities; we provide advisory and application-support services and cannot guarantee decisions by third-party governments.',
    ],
  },
  {
    heading: 'Governing Law',
    paragraphs: [
      'These terms are governed by the laws of the Federal Republic of Nigeria. Disputes will first be addressed through good-faith engagement, and otherwise submitted to the courts of the Federal Capital Territory, Abuja.',
    ],
  },
  {
    heading: 'Changes to These Terms',
    paragraphs: [
      'We may revise these terms periodically. The version published on this page applies from its effective date. Continued use after changes constitutes acceptance.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: ['Questions about these terms: info@dresbergglobal.com, +234 707 899 8979.'],
  },
];

export const COOKIE_SECTIONS: LegalSection[] = [
  {
    heading: 'What Cookies Are',
    paragraphs: [
      'Cookies are small text files stored on your device when you visit a website. They help sites remember your preferences, keep you signed in, and understand how the site is used.',
    ],
  },
  {
    heading: 'How We Use Cookies',
    paragraphs: ['We use cookies and similar technologies for:'],
    bullets: [
      'Essential — required for core functionality such as page navigation and security.',
      'Preferences — remembering settings such as language and region.',
      'Analytics — helping us understand aggregate usage so we can improve the site.',
      'Marketing — measuring campaigns and, where consented, personalising content.',
    ],
  },
  {
    heading: 'Managing Cookies',
    paragraphs: [
      'Most browsers let you block or delete cookies and warn before accepting them. Blocking essential cookies may affect site functionality. You can also adjust settings through your browser\u2019s privacy controls at any time.',
    ],
  },
  {
    heading: 'Changes to This Policy',
    paragraphs: [
      'We will post updates on this page. For questions, contact support@dresbergglobal.com.',
    ],
  },
];

export const COOKIE_TYPES = [
  { name: 'Essential', purpose: 'Core site operation and security', duration: 'Session' },
  { name: 'Preferences', purpose: 'Language, region and display settings', duration: 'Up to 12 months' },
  { name: 'Analytics', purpose: 'Aggregated usage measurement and improvement', duration: 'Up to 24 months' },
  { name: 'Marketing', purpose: 'Campaign measurement (consent-based)', duration: 'Up to 13 months' },
];
