import heroBackdropImg from '../assets/images/hero_tech_backdrop_1797066487577.jpg';
import infrastructureAbstractImg from '../assets/images/infrastructure_abstract_1797066487818.jpg';

export interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  focusAreas: string[];
  iconKey:
    | 'server'
    | 'network'
    | 'cloud'
    | 'brain'
    | 'smartphone'
    | 'radio'
    | 'headset'
    | 'sparkles';
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  category: 'Work & Internship' | 'International Event' | 'National Event';
  description: string;
  verifiedContext: string;
}

export type ProjectCategory =
  | 'All'
  | 'Productivity & Docs'
  | 'Media & Utilities'
  | 'Data & AI'
  | 'Mobile & FinTech';

export interface ProjectItem {
  id: string;
  name: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: string | null;
  tagline: string;
  description: string;
  techStack: string[];
  repoUrl: string | null;
  demoUrl: string | null;
  iconKey:
    | 'file-text'
    | 'book-open'
    | 'music'
    | 'search'
    | 'minimize'
    | 'heart-pulse'
    | 'bar-chart'
    | 'pen-tool'
    | 'coins';
}

export interface TechCategory {
  id: string;
  title: string;
  description: string;
  items: {
    name: string;
    role: string;
  }[];
}

export interface CertificationItem {
  id: string;
  title: string;
  domain: 'Cloud & AI' | 'Software Development' | 'System Testing & Security';
  provider: string;
  year: string;
  status: 'Completed' | 'Certified';
  credentialUrl: string | null;
  notes: string;
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  level: string;
}

export const portfolioData = {
  profile: {
    name: 'ADTYBMA',
    fullName: 'Aditya Bimandaru',
    brand: 'Technology & Digital Innovation',
    headline: 'Building Technology. Connecting Innovation. Solving Real-World Problems.',
    shortIntro:
      'Informatics Engineering graduate based in Surabaya, Indonesia, focused on IT operations, network infrastructure, cloud computing, applied AI, and international event technology operations.',
    location: 'Surabaya, Indonesia',
    languages: ['Indonesian', 'English', 'Mandarin (Basic)'],
    photoPath: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-12-12_at_16.25.21_f861ba2e.jpeg`,
    cvPath: `${import.meta.env.BASE_URL}assets/aistudio/CV_Aditya_Bimandaru_2309f93b.pdf`,
    cvDownloadFilename: 'CV_Aditya_Bimandaru.pdf',
    heroBackdropPath: heroBackdropImg,
    aboutVisualPath: infrastructureAbstractImg,
  },

  contact: {
    email: '[email removed]',
    linkedinUrl: 'https://www.linkedin.com/in/adtybma/',
    instagramUrl: 'https://www.instagram.com/adtybma/',
    githubUsername: 'adtybma',
    formEndpoint: '',
  },

  education: [
    {
      institution: 'Narotama University, Surabaya, Indonesia',
      program: 'Informatics Engineering',
      period: '2019–2023',
      level: 'Bachelor Degree',
    },
    {
      institution: 'SMKN 1 Surabaya, Indonesia',
      program: 'Computer and Network Engineering',
      period: '2013–2016',
      level: 'Vocational High School',
    },
  ] as EducationItem[],

  about: {
    heading: 'Bridging Resilient Infrastructure with Applied Digital Innovation',
    paragraphs: [
      'Grounded in Computer and Network Engineering and Informatics Engineering from Surabaya, my background spans frontline help desk support, server network setup, Wi-Fi and CCTV deployment, system testing, and IT support.',
      'Alongside operational work, I actively develop cloud and AI capabilities through Google Cloud programs (Google Cloud Arcade, JuaraGCP Season 12, DevFest Cloud Surabaya) and Apple Foundation Academy, while building modular software concepts under the ZNTH initiative.',
      'Across major national and international events—including FIFA U-17 World Cup Indonesia, PEPARNAS XVII, Formula E Jakarta, FIVB Women’s U21 World Championship, FIG Gymnastics World Championships, ASEAN COCI, and Asian Games Nagoya 2026—I bring calm coordination and dependable technical execution.',
    ],
    pillars: [
      {
        label: 'IT & Network Operations',
        detail: 'Help desk, server networks, Wi-Fi/CCTV installations, hardware maintenance, and system testing.',
      },
      {
        label: 'Cloud & AI Programs',
        detail: 'Google Cloud labs (BigQuery, Firebase, Kubernetes, AI/ML, ADK) and Apple Foundation Academy.',
      },
      {
        label: 'Global Event Operations',
        detail: 'IT coordination, liaison officer duties, and field-of-play support across international events.',
      },
    ],
  },

  expertise: [
    {
      id: 'it-ops',
      title: 'IT Operations & Infrastructure',
      summary:
        'Hands-on server network setup, cashier software maintenance, hardware diagnostics, and device readiness.',
      focusAreas: ['Server Network Setup', 'Device & Software Maintenance', 'Operational Continuity'],
      iconKey: 'server',
    },
    {
      id: 'network-systems',
      title: 'Network Systems',
      summary:
        'Practical deployment and troubleshooting of Wi-Fi, LAN/school network distribution, and venue CCTV connectivity.',
      focusAreas: ['Wi-Fi & Venue Networks', 'CCTV & Security Systems', 'Connectivity Triage'],
      iconKey: 'network',
    },
    {
      id: 'cloud-computing',
      title: 'Cloud Computing',
      summary:
        'Hands-on experience with Google Cloud services including BigQuery, Firebase, and Kubernetes through cloud labs and facilitation.',
      focusAreas: ['BigQuery & Firebase', 'Kubernetes Basics', 'Cloud Lab Facilitation'],
      iconKey: 'cloud',
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      summary:
        'Applied AI/ML exploration via JuaraGCP AI/ML and Agent Development Kit labs, plus MSME AI facilitation at AIM ASEAN.',
      focusAreas: ['AI/ML & ADK Labs', 'AI Enablement for MSMEs', 'Intelligent Utilities'],
      iconKey: 'brain',
    },
    {
      id: 'android-dev',
      title: 'Software & App Development',
      summary:
        'Software development foundation from Apple Foundation Academy and mobile-oriented initiative concepts under ZNTH.',
      focusAreas: ['Software Development Foundation', 'App Prototyping Concepts', 'ZNTH HealthPhone'],
      iconKey: 'smartphone',
    },
    {
      id: 'tech-event-ops',
      title: 'Technology Event Operations',
      summary:
        'Coordinating IT volunteers, interpreting for international technical teams, and supporting live operations at global championships.',
      focusAreas: ['IT Volunteer Coordination', 'International Liaison', 'Venue Tech Support'],
      iconKey: 'radio',
    },
    {
      id: 'technical-support',
      title: 'Technical Support',
      summary:
        'Help desk and system testing experience spanning national online exam infrastructure and retail/enterprise support.',
      focusAreas: ['Help Desk Support', 'System Testing', 'Incident Resolution'],
      iconKey: 'headset',
    },
    {
      id: 'digital-innovation',
      title: 'Digital Innovation',
      summary:
        'Translating everyday workflow problems into focused software concepts across the 9 ZNTH initiatives.',
      focusAreas: ['Rapid Prototyping', 'Product Ideation', 'Web Utilities'],
      iconKey: 'sparkles',
    },
  ] as ExpertiseArea[],

  experience: [
    // Work & Internships
    {
      id: 'disty-intern',
      organization: 'PT. Disty Teknologi Indonesia',
      role: 'System Testing Intern',
      period: '2022',
      category: 'Work & Internship',
      description:
        'Completed a 6-month certified internship focused on application security systems, system development, and digital marketing content.',
      verifiedContext: 'Certified Internship (6 Months)',
    },
    {
      id: 'kemasan-cantik',
      organization: 'CV. Kemasan Cantik Surabaya',
      role: 'IT Support',
      period: '2020–2021',
      category: 'Work & Internship',
      description:
        'Maintained cashier software, repaired and installed CCTV systems, and performed hardware and device maintenance.',
      verifiedContext: 'Surabaya, Indonesia',
    },
    {
      id: 'andalan-artha',
      organization: 'PT. Andalan Artha Lestari Surabaya',
      role: 'Cash Processing Center (CPC)',
      period: '2018–2019',
      category: 'Work & Internship',
      description:
        'Processed cash from ATM machines and retail stores, verified currency condition, and handled counting and cash distribution.',
      verifiedContext: 'Surabaya, Indonesia',
    },
    {
      id: 'mitra-abadi',
      organization: 'CV. Mitra Abadi Surabaya',
      role: 'Freelance CCTV Installation',
      period: '2018',
      category: 'Work & Internship',
      description:
        'Installed CCTV surveillance systems across hospitals and restaurants.',
      verifiedContext: 'Freelance Field Deployment',
    },
    {
      id: 'garuda-telekom',
      organization: 'Garuda Telekomunikasi Indonesia',
      role: 'Freelance Wi-Fi Installation',
      period: '2017–2018',
      category: 'Work & Internship',
      description:
        'Installed wireless internet infrastructure across restaurants and office environments in Surabaya.',
      verifiedContext: 'Freelance Network Deployment',
    },
    {
      id: 'hartono-wira-tanik',
      organization: 'PT. Hartono Wira Tanik Surabaya',
      role: 'AVS (Jewellery Factory)',
      period: '2016–2017',
      category: 'Work & Internship',
      description:
        'Handled precision gold processing operations including engraving and surface refinement.',
      verifiedContext: 'Surabaya, Indonesia',
    },
    {
      id: 'kemendikbud-intern',
      organization: 'Ministry of Education and Culture Indonesia',
      role: 'Help Desk Intern',
      period: '2014–2015',
      category: 'Work & Internship',
      description:
        'Supported national online exam preparation for 6 months by setting up server networks, converting exam questions, and distributing packages to school networks across Indonesia.',
      verifiedContext: 'Government Internship (6 Months)',
    },

    // International Events
    {
      id: 'asian-games-2026',
      organization: 'Asian Games Nagoya, Japan 2026',
      role: 'Gymnastics Competition Operation Volunteer',
      period: '2026',
      category: 'International Event',
      description:
        'Supported field-of-play gymnastics competition operations including venue preparation, equipment setup, athlete movement, and event staff coordination.',
      verifiedContext: 'Nagoya, Japan',
    },
    {
      id: 'asean-coci-2025',
      organization: 'ASEAN COCI 2025',
      role: 'Liaison Officer',
      period: '2025',
      category: 'International Event',
      description:
        'Assisted and accompanied the Malaysian delegation for the Committee on Culture and Information, providing coordination, communication support, schedule guidance, and logistics.',
      verifiedContext: 'Regional Intergovernmental Program',
    },
    {
      id: 'fig-gymnastics-2025',
      organization: 'FIG Gymnastics World Championships 2025',
      role: 'Games Operation Volunteer',
      period: '2025',
      category: 'International Event',
      description:
        'Supported athlete flow, maintained training hall readiness, and assisted daily operations for smooth training sessions.',
      verifiedContext: 'International Championship',
    },
    {
      id: 'fivb-u21-2025',
      organization: "FIVB Women's U21 World Championship 2025",
      role: 'Liaison Officer',
      period: '2025',
      category: 'International Event',
      description:
        'Accompanied the assigned team, assisted with daily schedules and transportation, and supported communication between the team and organizing committee.',
      verifiedContext: 'International Volleyball Championship',
    },
    {
      id: 'formula-e-2025',
      organization: 'Formula E Jakarta, Indonesia',
      role: 'Volunteer (Gaming Arena)',
      period: '2025',
      category: 'International Event',
      description:
        'Assisted visitors with gaming activities, managed queues, supported tech and media teams, guided guests and influencers, and maintained safe area operations.',
      verifiedContext: 'Jakarta, Indonesia',
    },
    {
      id: 'fifa-u17-2023',
      organization: 'FIFA U-17 World Cup Indonesia',
      role: 'Volunteer IT',
      period: '2023',
      category: 'International Event',
      description:
        'Assisted with checking internet and CCTV networks and acted as interpreter for FIFA technical and security teams over a 1-month deployment.',
      verifiedContext: 'FIFA Technical & Security Support',
    },

    // National Events
    {
      id: 'devfest-cloud-2026',
      organization: 'DevFest Cloud Surabaya 2026 (Google Cloud)',
      role: 'Curriculum & Facilitator Volunteer',
      period: '2026',
      category: 'National Event',
      description:
        'Prepared learning materials, supported speakers, guided participants through Google Cloud hands-on labs, and provided technical assistance during workshops.',
      verifiedContext: 'Google Cloud Community Event',
    },
    {
      id: 'aim-asean-2026',
      organization: 'AIM ASEAN 2026',
      role: 'Facilitator (AI for MSME Advancement)',
      period: '2026',
      category: 'National Event',
      description:
        'Assisted SMEs in understanding and adopting artificial intelligence tools to support business growth.',
      verifiedContext: 'AI Enablement Program',
    },
    {
      id: 'ydsf-2026',
      organization: 'YDSF 2026 (Yayasan Dana Sosial Al Falah)',
      role: 'Qurban Volunteer',
      period: '2026',
      category: 'National Event',
      description:
        'Assisted in fundraising and connecting donors for community Qurban and meat distribution during Eid al-Adha.',
      verifiedContext: 'Community Volunteering',
    },
    {
      id: 'popnas-peparpenas-2025',
      organization: 'POPNAS & PEPARPENAS 2025',
      role: 'Athlete Classification Assistant (Volunteer)',
      period: '2025',
      category: 'National Event',
      description:
        'Assisted the medical classifier by supporting athlete assessment, preparing documentation, and coordinating athlete flow during classification.',
      verifiedContext: 'National Student & Paralympic Games',
    },
    {
      id: 'peparnas-xvii-2024',
      organization: 'PEPARNAS XVII Indonesia',
      role: 'IT Volunteer Coordinator',
      period: '2024',
      category: 'National Event',
      description:
        'Coordinated and guided IT volunteers to execute tasks accurately and served as a liaison and data verifier for HR.',
      verifiedContext: 'National Paralympic Week XVII',
    },
    {
      id: 'big-bad-wolf-2023',
      organization: 'Big Bad Wolf Books',
      role: 'Books Fair Volunteer',
      period: '2023',
      category: 'National Event',
      description:
        'Assisted with table arrangement and book display organization throughout the fair.',
      verifiedContext: 'National Books Fair',
    },
    {
      id: 'pusaka-2020',
      organization: 'Pusaka Virtual Performance',
      role: 'Video Editor (Volunteer)',
      period: '2020',
      category: 'National Event',
      description:
        'Edited Indonesia Independence Day virtual performance video submissions from participants across Indonesia.',
      verifiedContext: 'National Virtual Event',
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'znth-doctflex',
      name: 'ZNTH DoctFlex',
      category: 'Productivity & Docs',
      status: null,
      tagline: 'Digital document workflow & format utility initiative',
      description:
        'A ZNTH initiative focused on digital document handling and flexible workflow organization. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'file-text',
    },
    {
      id: 'znth-monbook',
      name: 'ZNTH MonBook',
      category: 'Mobile & FinTech',
      status: null,
      tagline: 'Personal bookkeeping & digital ledger initiative',
      description:
        'A ZNTH initiative exploring structured financial logging and bookkeeping workflows. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'book-open',
    },
    {
      id: 'znth-music',
      name: 'ZNTH Music',
      category: 'Media & Utilities',
      status: null,
      tagline: 'Digital music & audio experience initiative',
      description:
        'A ZNTH initiative centered on focused digital music playback and media presentation. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'music',
    },
    {
      id: 'znth-seo',
      name: 'ZNTH SEO',
      category: 'Productivity & Docs',
      status: null,
      tagline: 'Search optimization & web metadata utility initiative',
      description:
        'A ZNTH initiative focused on website metadata review and search readiness checks. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'search',
    },
    {
      id: 'znth-kompres',
      name: 'ZNTH Kompres',
      category: 'Media & Utilities',
      status: null,
      tagline: 'File & media compression utility initiative',
      description:
        'A ZNTH initiative exploring lightweight file size reduction for practical sharing and web delivery. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'minimize',
    },
    {
      id: 'znth-healthphone',
      name: 'ZNTH HealthPhone',
      category: 'Mobile & FinTech',
      status: null,
      tagline: 'Mobile health & personal wellness companion initiative',
      description:
        'A ZNTH initiative exploring accessible personal health tracking and mobile wellness workflows. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'heart-pulse',
    },
    {
      id: 'znth-datascientiest',
      name: 'ZNTH DataScientiest',
      category: 'Data & AI',
      status: null,
      tagline: 'Data science & analytical exploration initiative',
      description:
        'A ZNTH initiative exploring structured data analysis and applied analytical workflows. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'bar-chart',
    },
    {
      id: 'znth-sign',
      name: 'ZNTH Sign',
      category: 'Productivity & Docs',
      status: null,
      tagline: 'Digital signing & document utility initiative',
      description:
        'A ZNTH initiative exploring electronic document signing and verification workflows. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'pen-tool',
    },
    {
      id: 'znth-btc',
      name: 'ZNTH BTC',
      category: 'Mobile & FinTech',
      status: null,
      tagline: 'Bitcoin monitoring & asset utility initiative',
      description:
        'A ZNTH initiative exploring minimalist Bitcoin tracking and asset monitoring views. Repository, live demo, status, and technical stack can be configured once published.',
      techStack: [],
      repoUrl: null,
      demoUrl: null,
      iconKey: 'coins',
    },
  ] as ProjectItem[],

  techStack: [
    {
      id: 'infra-cloud',
      title: 'Infrastructure, Network & Cloud',
      description: 'Operational and cloud capabilities backed by field deployments and hands-on Google Cloud labs.',
      items: [
        {name: 'Google Cloud (BigQuery, Firebase, Kubernetes)', role: 'Google Cloud Arcade'},
        {name: 'Server Networks & Online Exam Distribution', role: 'Ministry of Education & Culture'},
        {name: 'Wi-Fi & CCTV Field Installation', role: 'Garuda Telekom & CV. Mitra Abadi'},
        {name: 'Cashier Software & Device Maintenance', role: 'CV. Kemasan Cantik'},
      ],
    },
    {
      id: 'app-dev',
      title: 'Software, Testing & Media',
      description: 'Verified software development foundation, system testing, and media editing experience.',
      items: [
        {name: 'Software Development Foundation', role: 'Apple Foundation Academy (1 Month)'},
        {name: 'Application Security & System Testing', role: 'PT. Disty Teknologi Indonesia'},
        {name: 'Digital Marketing Content', role: 'PT. Disty Teknologi Indonesia'},
        {name: 'Video Editing', role: 'Pusaka Virtual Performance'},
      ],
    },
    {
      id: 'ai-data',
      title: 'AI Labs & Workshop Facilitation',
      description: 'Cloud AI/ML self-study labs and community facilitation experience.',
      items: [
        {name: 'AI/ML & Agent Development Kit (ADK) Labs', role: 'JuaraGCP Season 12'},
        {name: 'Google Cloud Lab Facilitation & Curriculum', role: 'DevFest Cloud Surabaya'},
        {name: 'AI Enablement for MSMEs', role: 'AIM ASEAN Facilitator'},
      ],
    },
    {
      id: 'ops-workflow',
      title: 'Operations & Event Delivery',
      description: 'Cross-cultural coordination, technical interpretation, and live event execution.',
      items: [
        {name: 'IT Volunteer Coordination & HR Data Verification', role: 'PEPARNAS XVII'},
        {name: 'International Delegation Liaison', role: 'FIVB & ASEAN COCI'},
        {name: 'Technical & Security Interpreting', role: 'FIFA U-17 World Cup'},
        {name: 'Competition & Games Operations', role: 'FIG Gymnastics & Asian Games Nagoya'},
      ],
    },
  ] as TechCategory[],

  certifications: [
    {
      id: 'juaragcp-s12',
      title: 'JuaraGCP Season 12 — Google Cloud',
      domain: 'Cloud & AI',
      provider: 'Google Cloud Self-Study Program',
      year: '2026',
      status: 'Completed',
      credentialUrl: null,
      notes: 'Online Google Cloud self-study program introducing dedicated AI/ML and Agent Development Kit labs.',
    },
    {
      id: 'gcloud-arcade-2025',
      title: 'Google Cloud Arcade — Cloud Computing Badge',
      domain: 'Cloud & AI',
      provider: 'Google Cloud Arcade',
      year: '2025',
      status: 'Completed',
      credentialUrl: null,
      notes: 'Completed gamified hands-on labs on Google Cloud services, including BigQuery, Firebase, and Kubernetes.',
    },
    {
      id: 'disty-cert-2022',
      title: 'System Testing & Application Security Internship',
      domain: 'System Testing & Security',
      provider: 'PT. Disty Teknologi Indonesia',
      year: '2022',
      status: 'Certified',
      credentialUrl: null,
      notes: '6-month certified internship learning about application security systems, system development, and digital marketing content.',
    },
    {
      id: 'apple-foundation-2019',
      title: 'Apple Foundation Academy',
      domain: 'Software Development',
      provider: 'Ciputra University Surabaya, Indonesia',
      year: '2019',
      status: 'Completed',
      credentialUrl: null,
      notes: 'Studied software development for 1 month at Ciputra University Surabaya.',
    },
  ] as CertificationItem[],
};
