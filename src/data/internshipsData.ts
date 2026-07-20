import { Internship } from '../types';

// Deterministic seed-based pseudo-random number generator for stability
class SeededRandom {
  private seed: number;
  constructor(seed: number) {
    this.seed = seed;
  }
  // Next random float [0, 1)
  next(): number {
    const x = Math.sin(this.seed++) * 10000;
    return x - Math.floor(x);
  }
  // Next integer in [min, max]
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
  // Select random element from array
  choice<T>(arr: T[]): T {
    return arr[this.nextInt(0, arr.length - 1)];
  }
  // Select multiple random elements from array
  choices<T>(arr: T[], count: number): T[] {
    const shuffled = [...arr].sort(() => this.next() - 0.5);
    return shuffled.slice(0, count);
  }
}

// Extensive Countries and Cities
export const SUPPORTED_COUNTRIES = [
  { name: 'India', cities: ['Bangalore', 'Mumbai', 'New Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Gurgaon', 'Kolkata'], currency: 'INR', symbol: '₹' },
  { name: 'United States', cities: ['San Francisco', 'Seattle', 'New York', 'Austin', 'Boston', 'Chicago', 'Denver', 'Los Angeles'], currency: 'USD', symbol: '$' },
  { name: 'Canada', cities: ['Toronto', 'Vancouver', 'Montreal', 'Ottawa', 'Calgary'], currency: 'USD', symbol: '$' },
  { name: 'United Kingdom', cities: ['London', 'Manchester', 'Cambridge', 'Edinburgh', 'Birmingham'], currency: 'USD', symbol: '$' },
  { name: 'Germany', cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Stuttgart'], currency: 'USD', symbol: '$' },
  { name: 'France', cities: ['Paris', 'Lyon', 'Marseille', 'Toulouse'], currency: 'USD', symbol: '$' },
  { name: 'Netherlands', cities: ['Amsterdam', 'Rotterdam', 'Utrecht'], currency: 'USD', symbol: '$' },
  { name: 'Switzerland', cities: ['Zurich', 'Geneva', 'Basel'], currency: 'USD', symbol: '$' },
  { name: 'Singapore', cities: ['Singapore', 'Changi', 'Jurong'], currency: 'USD', symbol: '$' },
  { name: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'], currency: 'USD', symbol: '$' },
  { name: 'Japan', cities: ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama'], currency: 'USD', symbol: '$' },
  { name: 'South Korea', cities: ['Seoul', 'Incheon', 'Busan'], currency: 'USD', symbol: '$' },
  { name: 'UAE', cities: ['Dubai', 'Abu Dhabi', 'Sharjah'], currency: 'USD', symbol: '$' },
  { name: 'Brazil', cities: ['Sao Paulo', 'Rio de Janeiro', 'Brasilia'], currency: 'USD', symbol: '$' },
  { name: 'South Africa', cities: ['Johannesburg', 'Cape Town', 'Durban'], currency: 'USD', symbol: '$' },
  { name: 'Mexico', cities: ['Mexico City', 'Monterrey', 'Guadalajara'], currency: 'USD', symbol: '$' },
  { name: 'Turkey', cities: ['Istanbul', 'Ankara', 'Izmir'], currency: 'USD', symbol: '$' },
  { name: 'Sweden', cities: ['Stockholm', 'Gothenburg'], currency: 'USD', symbol: '$' },
  { name: 'Norway', cities: ['Oslo', 'Bergen'], currency: 'USD', symbol: '$' },
  { name: 'Denmark', cities: ['Copenhagen', 'Aarhus'], currency: 'USD', symbol: '$' },
  { name: 'Ireland', cities: ['Dublin', 'Cork', 'Galway'], currency: 'USD', symbol: '$' }
];

// Extensive Career Fields & Industries
export const CAREER_FIELDS = [
  {
    field: 'Software Engineering',
    industry: 'Technology',
    roles: ['Software Engineering Intern', 'Frontend Developer Intern', 'Backend Developer Intern', 'Full Stack Intern', 'Systems Engineer Intern'],
    skills: ['React', 'TypeScript', 'Node.js', 'Python', 'Java', 'Data Structures', 'Git', 'SQL', 'REST APIs', 'Docker']
  },
  {
    field: 'Artificial Intelligence',
    industry: 'AI & Research',
    roles: ['Machine Learning Intern', 'AI Research Intern', 'Computer Vision Intern', 'NLP Engineer Intern', 'Prompt Engineer Intern'],
    skills: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'LLMs', 'OpenCV', 'Pandas', 'Linear Algebra', 'Transformers']
  },
  {
    field: 'Data Science',
    industry: 'Business Intelligence',
    roles: ['Data Science Intern', 'Data Analyst Intern', 'Quantitative Research Intern', 'BI Analyst Intern'],
    skills: ['SQL', 'Python', 'R', 'Tableau', 'PowerBI', 'Pandas', 'Excel', 'Statistics', 'Data Visualization']
  },
  {
    field: 'Cybersecurity',
    industry: 'Security & Infrastructure',
    roles: ['Cybersecurity Analyst Intern', 'Penetration Testing Intern', 'Security Engineer Intern', 'Information Security Intern'],
    skills: ['Linux', 'Networking', 'Wireshark', 'Cryptography', 'OWASP', 'Python', 'Threat Modeling', 'IAM']
  },
  {
    field: 'Cloud Computing & DevOps',
    industry: 'Infrastructure',
    roles: ['Cloud Operations Intern', 'DevOps Intern', 'SRE (Site Reliability) Intern', 'Systems Administrator Intern'],
    skills: ['AWS', 'Docker', 'Kubernetes', 'Linux', 'Bash', 'Terraform', 'CI/CD', 'GitHub Actions', 'YAML']
  },
  {
    field: 'Product Management',
    industry: 'Business & Management',
    roles: ['Associate Product Manager Intern', 'Product Operations Intern', 'Agile Product Analyst Intern'],
    skills: ['Product Strategy', 'Agile/Scrum', 'User Research', 'Wireframing', 'Jira', 'A/B Testing', 'Market Research']
  },
  {
    field: 'UI UX Design',
    industry: 'Creative & Media',
    roles: ['UI/UX Design Intern', 'Product Designer Intern', 'User Researcher Intern', 'Interaction Designer Intern'],
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Interviews', 'Wireframing', 'Typography', 'Heuristic Evaluation']
  },
  {
    field: 'Marketing',
    industry: 'Marketing & Sales',
    roles: ['Digital Marketing Intern', 'Social Media Strategist Intern', 'SEO Specialist Intern', 'Brand Marketing Intern'],
    skills: ['Google Analytics', 'SEO', 'Copywriting', 'Canva', 'Social Media Ads', 'Email Marketing', 'Content Strategy']
  },
  {
    field: 'Finance & Consulting',
    industry: 'Finance',
    roles: ['Investment Banking Intern', 'Financial Analyst Intern', 'Corporate Consulting Intern', 'Accounting & Audit Intern'],
    skills: ['Financial Modeling', 'Excel', 'Valuation', 'Corporate Finance', 'Accounting', 'Market Research', 'PowerPoint']
  },
  {
    field: 'Bio-Technology & Health',
    industry: 'Healthcare',
    roles: ['Biomedical Research Intern', 'Biotechnology Intern', 'Clinical Operations Intern', 'Bioinformatics Intern'],
    skills: ['Biochemistry', 'R', 'Laboratory Practice', 'Genetic Analysis', 'Data Entry', 'Clinical Protocols']
  },
  {
    field: 'Mechanical & Robotics',
    industry: 'Engineering',
    roles: ['Robotics Engineering Intern', 'Mechanical Design Intern', 'CAD Modeling Intern', 'Hardware Prototyping Intern'],
    skills: ['SolidWorks', 'AutoCAD', 'Python', 'C++', 'Arduino', 'Robotics Operating System (ROS)', 'MATLAB']
  },
  {
    field: 'Law & Public Policy',
    industry: 'Legal Services',
    roles: ['Legal Intern', 'Public Policy Intern', 'Corporate Law Intern', 'Human Rights Advocate Intern'],
    skills: ['Legal Research', 'Contract Drafting', 'Analytical Writing', 'Public Speaking', 'Case Law Analysis']
  },
  {
    field: 'NGO & Environment',
    industry: 'Social Impact',
    roles: ['Sustainability Analyst Intern', 'Environmental Outreach Intern', 'NGO Operations Intern', 'Climate Policy Intern'],
    skills: ['Community Outreach', 'Content Writing', 'Public Relations', 'Research', 'Carbon Offsetting', 'Fundraising']
  }
];

// Comprehensive Companies and Websites
export const COMPANIES_POOL = [
  { name: 'Google', type: 'MNC' as const, logoBg: 'bg-blue-600', web: 'google.com', about: 'Global leader in search, cloud services, and general digital hardware/software solutions.' },
  { name: 'Meta Platforms', type: 'MNC' as const, logoBg: 'bg-indigo-600', web: 'meta.com', about: 'Pioneering social connection across classical social apps, AR, VR, and AI assistants.' },
  { name: 'Microsoft', type: 'MNC' as const, logoBg: 'bg-teal-600', web: 'microsoft.com', about: 'Empowering people and businesses globally through leading operating systems, cloud infrastructures, and AI.' },
  { name: 'Stripe', type: 'MNC' as const, logoBg: 'bg-purple-600', web: 'stripe.com', about: 'Building comprehensive financial infrastructures and seamless API interfaces for the internet.' },
  { name: 'Canva', type: 'MNC' as const, logoBg: 'bg-pink-500', web: 'canva.com', about: 'Democratizing graphic design and publishing, empowering millions of users to create beautiful visual content.' },
  { name: 'Deloitte', type: 'MNC' as const, logoBg: 'bg-green-600', web: 'deloitte.com', about: 'Global consulting, advisory, audit, and legal network servicing corporate enterprises.' },
  { name: 'McKinsey & Company', type: 'MNC' as const, logoBg: 'bg-blue-900', web: 'mckinsey.com', about: 'Leading management consulting firm providing deep strategy insight to executives.' },
  { name: 'Siemens', type: 'MNC' as const, logoBg: 'bg-slate-700', web: 'siemens.com', about: 'Industrial automation, energy grids, healthcare instrumentation, and hardware systems.' },
  { name: 'Zepto', type: 'Startup' as const, logoBg: 'bg-red-500', web: 'zepto.com', about: 'Rapid grocery delivery services, disrupting classical urban retail markets.' },
  { name: 'Vercel', type: 'Startup' as const, logoBg: 'bg-black', web: 'vercel.com', about: 'Serverless deployment, frontend cloud optimization, and hosting solutions for web creators.' },
  { name: 'Hugging Face', type: 'Startup' as const, logoBg: 'bg-yellow-500', web: 'huggingface.co', about: 'The open-source AI community hub providing ready access to ML models and datasets.' },
  { name: 'UNICEF', type: 'NGO' as const, logoBg: 'bg-sky-400', web: 'unicef.org', about: 'United Nations agency protecting and nurturing child development globally.' },
  { name: 'World Health Organization', type: 'NGO' as const, logoBg: 'bg-blue-500', web: 'who.int', about: 'Leading global healthcare coordination and pandemic preparedness agency.' },
  { name: 'World Wildlife Fund (WWF)', type: 'NGO' as const, logoBg: 'bg-zinc-800', web: 'worldwildlife.org', about: 'Protecting global biodiversity, wild habitats, and driving carbon offset programs.' },
  { name: 'NASA', type: 'Government' as const, logoBg: 'bg-blue-800', web: 'nasa.gov', about: 'United States aerospace, solar system, and aeronautic exploration administration.' },
  { name: 'ISRO', type: 'Government' as const, logoBg: 'bg-orange-600', web: 'isro.gov.in', about: 'Indian Space Research Organisation developing spacecraft, satellites, and scientific rockets.' },
  { name: 'CERN', type: 'Research' as const, logoBg: 'bg-slate-600', web: 'home.cern', about: 'European Organization for Nuclear Research operating the world\'s largest particle physics lab.' },
  { name: 'OpenAI', type: 'Research' as const, logoBg: 'bg-neutral-900', web: 'openai.com', about: 'Pioneering safe, highly aligned Artificial General Intelligence and large model interfaces.' },
  { name: 'Stanford University', type: 'University' as const, logoBg: 'bg-red-800', web: 'stanford.edu', about: 'Leading global academic and research institution based in Silicon Valley.' },
  { name: 'IIT Bombay', type: 'University' as const, logoBg: 'bg-indigo-950', web: 'iitb.ac.in', about: 'Premium technical and research institute training leaders in engineering and physical sciences.' }
];

// Generate an internship deterministically based on seed
export function generateInternship(idNum: number): Internship {
  const seed = idNum + 4000;
  const rand = new SeededRandom(seed);

  // 1. Select Country, City
  const countryData = rand.choice(SUPPORTED_COUNTRIES);
  const city = rand.choice(countryData.cities);

  // 2. Select Career Field, Industry, Roles, Skills
  const fieldData = rand.choice(CAREER_FIELDS);
  const role = rand.choice(fieldData.roles);
  const selectedSkills = rand.choices(fieldData.skills, rand.nextInt(3, 5));

  // 3. Select Company
  const companyTemplate = rand.choice(COMPANIES_POOL);
  const companyName = `${companyTemplate.name}`;

  // 4. Workplace Mode
  const workModeNum = rand.nextInt(1, 3);
  let isRemote = false;
  let remoteStatus: 'Remote' | 'Hybrid' | 'On-site' = 'On-site';
  if (workModeNum === 1) {
    isRemote = true;
    remoteStatus = 'Remote';
  } else if (workModeNum === 2) {
    remoteStatus = 'Hybrid';
  }

  // 5. Paid vs Unpaid & Stipend calculation
  const stipendTypeNum = rand.nextInt(1, 10);
  let isPaid = true;
  let internshipType: 'Paid' | 'Unpaid' | 'Partially Paid' = 'Paid';
  let stipend = '';
  let stipendAmount = 0;

  if (stipendTypeNum === 1) {
    isPaid = false;
    internshipType = 'Unpaid';
    stipend = 'Unpaid (Certificate + Letter of Rec)';
  } else if (stipendTypeNum === 2) {
    internshipType = 'Partially Paid';
    stipendAmount = rand.nextInt(200, 500);
    stipend = countryData.currency === 'INR' 
      ? `₹${stipendAmount * 15} / month (Partially Paid + Travel Stipend)` 
      : `$${stipendAmount} / month (Partially Paid)`;
  } else {
    stipendAmount = rand.nextInt(1000, 6000);
    stipend = countryData.currency === 'INR'
      ? `₹${rand.nextInt(25, 100) * 1000} / month`
      : `$${stipendAmount} / month`;
  }

  // 6. Duration
  const durationOptions = ['2 months', '3 months', '4 months', '6 months'];
  const duration = rand.choice(durationOptions);

  // 7. Academic dates and deadlines
  const deadlineMonth = rand.nextInt(8, 12);
  const deadlineDay = rand.nextInt(10, 28);
  const deadline = `2026-${deadlineMonth.toString().padStart(2, '0')}-${deadlineDay.toString().padStart(2, '0')}`;
  
  const startMonth = Math.min(12, deadlineMonth + 1);
  const startDate = `2026-${startMonth.toString().padStart(2, '0')}-01`;

  // 8. Work authorization & Sponsorship
  const visaSponsorship = rand.next() > 0.65;
  const internationalStudentsEligible = rand.next() > 0.4;
  const workAuthOptions = ['No specific authorization required', 'Must be eligible to work in target country', 'Authorized via school co-op program'];
  const workAuthorization = rand.choice(workAuthOptions);

  // 9. Eligibility & Study Parameters
  const studyLevels = ['Bachelor\'s Student', 'Master\'s Student', 'High School Student (Class 11-12)', 'PhD Candidate'];
  const degreeLevel = rand.choices(studyLevels, rand.nextInt(1, 2));
  const yearOfStudy = rand.choices(['1st Year', '2nd Year', '3rd Year', '4th Year'], rand.nextInt(1, 3));
  const language = rand.choices(['English', 'German', 'French', 'Spanish', 'Mandarin', 'Korean', 'Hindi'], rand.nextInt(1, 2));

  // 10. Perks and Benefits
  const perksList = [
    'Flexible working hours & async support',
    'Dedicated senior engineer / designer mentorship',
    'Career building sessions & review with Vice Presidents',
    'Free food, snacks, and travel coupons on physical sites',
    'Lifelong Pro subscription to core company software utilities',
    'Mental health stipends & medical assistance',
    'Work from home device setup budget'
  ];
  const benefits = rand.choices(perksList, rand.nextInt(2, 4));

  // 11. Role Description, Responsibilities, Selection Process
  const industryDescription = companyTemplate.about;
  const description = `This is a premium ${role} role at ${companyName}. You will work with a dynamic product group to solve high-impact user problems, implement core features, and test solutions in production ecosystems. ${industryDescription} This role provides a direct gateway to corporate projects under active industry mentorship.`;

  const responsibilities = [
    `Participate in daily standups and contribute to design and architecture code discussions.`,
    `Build, test, and ship responsive software modules, business models, or outreach assets matching standards.`,
    `Refactor existing repositories to optimize load performance, memory usage, and operational layout.`,
    `Collaborate with UI/UX designers, analysts, and project leads to validate specifications.`
  ];

  const selectionProcess = [
    `Phase 1: Initial Resume Shortlisting and Automated Portfolio Audit`,
    `Phase 2: Automated Technical Assessment / Writing / Design Review`,
    `Phase 3: Direct 45-minute Video Interview with Lead Mentors`,
    `Phase 4: Final HR and Offer Confirmation`
  ];

  return {
    id: `intern-scaled-${idNum}`,
    company: companyName,
    logoBg: companyTemplate.logoBg,
    role,
    location: isRemote ? `Remote (${city})` : `${city}, ${countryData.name}`,
    country: countryData.name,
    isRemote,
    isPaid,
    stipend,
    duration,
    deadline,
    skillsRequired: selectedSkills,
    description,
    benefits,
    aboutCompany: companyTemplate.about,
    applyUrl: `https://${companyTemplate.web}/careers/internships`,

    // Extended Advanced Search Engine Fields
    city,
    state: `${city} Province`,
    remoteStatus,
    internshipType,
    stipendAmount,
    eligibility: `Open to highly motivated ${degreeLevel.join('/')} specializing in ${fieldData.field}.`,
    startDate,
    visaSponsorship,
    internationalStudentsEligible,
    certificate: rand.next() > 0.1, // 90% have certificate
    ppo: rand.next() > 0.5, // 50% chance of pre-placement offer
    companyWebsite: `https://${companyTemplate.web}`,
    responsibilities,
    selectionProcess,
    industry: fieldData.industry,
    careerField: fieldData.field,
    companySize: companyTemplate.type === 'MNC' ? 'MNC' : companyTemplate.type === 'NGO' ? 'NGO' : companyTemplate.type === 'Government' ? 'Government' : companyTemplate.type === 'Research' ? 'Research' : companyTemplate.type === 'University' ? 'University' : 'Startup',
    degreeLevel,
    yearOfStudy,
    language,
    workAuthorization
  };
}

// Generate the virtualized, paginated query database.
// Supports millions of virtual records by generating dynamically on demand or caching a large block.
const CACHED_POOL_SIZE = 1500; // Build 1,500 highly detailed core cached internships for lightning-fast search
const internshipsPool: Internship[] = [];

for (let i = 1; i <= CACHED_POOL_SIZE; i++) {
  internshipsPool.push(generateInternship(i));
}

// Export the base seed combined with cached pool
export const ALL_INTERNSHIPS: Internship[] = internshipsPool;
