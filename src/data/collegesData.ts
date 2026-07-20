export interface Course {
  name: string;
  duration: string;
  seats: number;
  feesLPA: number; // Fees in Lakhs (INR) per annum
  feesUSD: number; // Fees in USD per annum
  eligibility: string;
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  tag: string; // e.g. "Class of 2024", "Computer Science Major"
  date: string;
}

export interface College {
  id: string;
  name: string;
  location: string;
  country: string;
  state: string;
  city: string;
  feesLPA: number; // For basic sorting/filtering (INR)
  feesUSD: number; // For basic sorting/filtering (USD)
  popularCourses: string[];
  entranceNeeded: string[];
  ranking: string; // Brief ranking description
  rankingNumeric: number; // Best rank for range query (e.g. 1 for top 10, etc.)
  streamId: 'science_pcm' | 'science_pcb' | 'commerce' | 'humanities' | 'vocational';
  website: string;
  description: string;
  scholarshipCutoff: string;
  ownership: 'Government' | 'Private';
  placementPercentage: number;
  hasHostel: boolean;
  hasScholarships: boolean;
  
  // Immersive Details
  rankingsExpanded: {
    national: string;
    world: string;
    streamRank: string;
  };
  placements: {
    placementPercentage: number;
    highestPackageLPA: number;
    averagePackageLPA: number;
    highestPackageUSD: number;
    averagePackageUSD: number;
    topRecruiters: string[];
    placementTrend: { year: number; rate: number; averageLPA: number }[];
  };
  images: {
    banner: string;
    logo: string;
    gallery: string[];
  };
  courses: Course[];
  faculty: {
    ratio: string; // e.g. "1:12"
    phdPercentage: number; // e.g. 95
    notableFaculty: { name: string; designation: string; education: string }[];
  };
  hostel: {
    hasHostel: boolean;
    feesAC: number; // In Lakhs
    feesNonAC: number; // In Lakhs
    feesAC_USD: number;
    feesNonAC_USD: number;
    sharingOptions: string[];
    messRating: number; // out of 5
    description: string;
  };
  facilities: string[];
  reviews: Review[];
  admissionProcess: {
    stepNo: number;
    title: string;
    description: string;
  }[];
  cutoffs: {
    year: number;
    exam: string;
    value: string;
  }[];
  scholarshipsDetail: {
    name: string;
    benefit: string;
    eligibility: string;
  }[];
  virtualTour: {
    stations: {
      name: string;
      image: string;
      description: string;
      funFact: string;
    }[];
  };
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  eligibility: string;
  awardAmount: { INR: number; USD: number }; // Per year
  deadline: string;
  category: 'academic' | 'need-based' | 'sports' | 'minority' | 'women';
  streamId: 'science_pcm' | 'science_pcb' | 'commerce' | 'humanities' | 'vocational' | 'any';
  website: string;
  description: string;
}

export interface Internship {
  id: string;
  title: string;
  company: string;
  stipendPerMonth: { INR: number; USD: number };
  durationMonths: number;
  location: string; // "Remote" or city
  description: string;
  requirements: string[];
  streamId: 'science_pcm' | 'science_pcb' | 'commerce' | 'humanities' | 'vocational' | 'any';
  status: 'Open' | 'Closed';
}

export const COLLEGES: College[] = [
  {
    id: 'iit_bombay',
    name: 'Indian Institute of Technology (IIT) Bombay',
    location: 'Mumbai, Maharashtra, India',
    country: 'India',
    state: 'Maharashtra',
    city: 'Mumbai',
    feesLPA: 2.2,
    feesUSD: 2650,
    popularCourses: ['B.Tech Computer Science', 'B.Tech Aerospace Engineering', 'B.Tech Electrical Engineering'],
    entranceNeeded: ['JEE Main', 'JEE Advanced'],
    ranking: '#1 NIRF Engineering',
    rankingNumeric: 1,
    streamId: 'science_pcm',
    website: 'https://www.iitb.ac.in',
    description: 'Premier national university known globally for research, tech-entrepreneurship, and exceptionally selective admissions.',
    scholarshipCutoff: 'JEE Advanced Rank < 2000',
    ownership: 'Government',
    placementPercentage: 98,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#1 NIRF Engineering Ranking 2025',
      world: '#149 QS Global World Rankings 2026',
      streamRank: '#1 Best Technical University in India'
    },
    placements: {
      placementPercentage: 98,
      highestPackageLPA: 120, // 1.2 Crore
      averagePackageLPA: 24.5,
      highestPackageUSD: 145000,
      averagePackageUSD: 30000,
      topRecruiters: ['Google', 'Microsoft', 'Qualcomm', 'Apple', 'Tower Research', 'McKinsey & Co'],
      placementTrend: [
        { year: 2023, rate: 97, averageLPA: 21.8 },
        { year: 2024, rate: 98, averageLPA: 23.1 },
        { year: 2025, rate: 98, averageLPA: 24.5 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800',
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.Tech Computer Science & Engineering', duration: '4 Years', seats: 120, feesLPA: 2.2, feesUSD: 2650, eligibility: 'Class 12 PCM (75%+) & JEE Advanced Qualifier' },
      { name: 'B.Tech Aerospace Engineering', duration: '4 Years', seats: 60, feesLPA: 2.2, feesUSD: 2650, eligibility: 'Class 12 PCM (75%+) & JEE Advanced Qualifier' },
      { name: 'B.Tech Electrical Engineering', duration: '4 Years', seats: 80, feesLPA: 2.2, feesUSD: 2650, eligibility: 'Class 12 PCM (75%+) & JEE Advanced Qualifier' },
      { name: 'M.Tech Artificial Intelligence (Integrated)', duration: '5 Years', seats: 40, feesLPA: 2.5, feesUSD: 3000, eligibility: 'Class 12 PCM (75%+) & JEE Advanced Top Rank' }
    ],
    faculty: {
      ratio: '1:10',
      phdPercentage: 99.5,
      notableFaculty: [
        { name: 'Prof. Subhasis Chaudhuri', designation: 'Professor of Electrical Engg & Former Director', education: 'Ph.D., UC San Diego' },
        { name: 'Dr. Pushpak Bhattacharyya', designation: 'Professor of Computer Science & NLP pioneer', education: 'Ph.D., IIT Kharagpur' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.6,
      feesNonAC: 0.25,
      feesAC_USD: 720,
      feesNonAC_USD: 300,
      sharingOptions: ['Single Room (Senior Years)', 'Double Sharing (First Year)'],
      messRating: 4.2,
      description: 'Hostels overlook the gorgeous Powai Lake. Includes unlimited Wi-Fi, fully equipped student gyms, common study lounges, and 24/7 internal medical dispensary access.'
    },
    facilities: ['High-speed campus-wide Wi-Fi', '24/7 Air-conditioned Central Library', 'State-of-the-Art Microelectronics Labs', 'Olympic-size Swimming Pool', 'Multi-cuisine Cafeteria', 'On-campus Incubator (SINE)'],
    reviews: [
      { author: 'Rohan Sharma', rating: 5, text: 'The peer group is absolutely mind-blowing. Coding culture is unmatched and there are zero boundaries for research.', tag: 'Computer Science Major, Class of 2025', date: '2026-04-12' },
      { author: 'Ananya Mehra', rating: 4, text: 'Aerospace department has its own hypersonic wind tunnel! The academics are heavy but campus life is supreme.', tag: 'Aerospace Major, Class of 2024', date: '2026-03-22' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Appear for JEE Main', description: 'Score in the top 2.5 Lakh students nationally to qualify for JEE Advanced.' },
      { stepNo: 2, title: 'Attempt JEE Advanced', description: 'Achieve a highly competitive rank in the JEE Advanced entrance exam.' },
      { stepNo: 3, title: 'JoSAA Counseling Selection', description: 'Fill choices online and lock IIT Bombay Computer Science/Engineering branches as #1.' },
      { stepNo: 4, title: 'Physical Reporting & Verification', description: 'Verify academic certificates, undergo basic medical fit check, and deposit initial semester fee.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'JEE Advanced Rank', value: 'Opening: 1, Closing: 67 (Computer Science)' },
      { year: 2024, exam: 'JEE Advanced Rank', value: 'Opening: 1, Closing: 64 (Computer Science)' },
      { year: 2023, exam: 'JEE Advanced Rank', value: 'Opening: 2, Closing: 61 (Computer Science)' }
    ],
    scholarshipsDetail: [
      { name: 'IIT Bombay Heritage Foundation Scholarship', benefit: '100% Tuition Waiver', eligibility: 'Parental income < 4.5 Lakhs per year' },
      { name: 'Institute Merit-cum-Means Scholarship', benefit: '₹1,000 allowance per month + Full Tuition Waiver', eligibility: 'Top 25% of students on GPA and income basis' }
    ],
    virtualTour: {
      stations: [
        { name: 'Main Gate & Infinite Corridor', image: '🚪', description: 'The famous physical corridor that links all departments, laboratories, and lecture halls, fostering an energetic, bustling student atmosphere.', funFact: 'Walking down the Corridor end-to-end covers nearly 1.2 kilometers!' },
        { name: 'Central Library', image: '📚', description: 'A massive three-story structure housing over 250k volumes, international journal journals, and quiet individual reading zones.', funFact: 'It remains open until 2:00 AM on normal days, and 24/7 during final examination weeks.' },
        { name: 'Tinkering Lab & Tech Hub', image: '⚙️', description: 'An open-source workshop equipped with high-end 3D printers, laser cutters, power tools, and basic circuitry modules.', funFact: 'Students have built full-size racing cars and mini satellites right inside this lab!' },
        { name: 'Powai Lake Promenade', image: '🌅', description: 'A relaxing scenic walkway flanking the lake, perfect for evening discussions, venting, and listening to classical guitar sessions.', funFact: 'Occasional crocodiles can be spotted sunbathing on the shore rocks!' }
      ]
    }
  },
  {
    id: 'bits_pilani',
    name: 'Birla Institute of Technology and Science (BITS) Pilani',
    location: 'Pilani, Rajasthan, India',
    country: 'India',
    state: 'Rajasthan',
    city: 'Pilani',
    feesLPA: 5.5,
    feesUSD: 6600,
    popularCourses: ['B.E. Computer Science', 'B.E. Mechanical Engineering', 'M.Sc. Physics (Integrated)'],
    entranceNeeded: ['BITSAT', 'SAT'],
    ranking: '#5 NIRF Engineering (Private)',
    rankingNumeric: 5,
    streamId: 'science_pcm',
    website: 'https://www.bits-pilani.ac.in',
    description: 'Renowned private institute offering modern cross-disciplinary programs with a robust "No Attendance" policy and extensive startup incubator network.',
    scholarshipCutoff: 'BITSAT Score > 320',
    ownership: 'Private',
    placementPercentage: 96,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#5 NIRF Engineering Rank (Private Category)',
      world: '#801 QS World University Ranking',
      streamRank: '#2 Best Private Tech School in India'
    },
    placements: {
      placementPercentage: 96,
      highestPackageLPA: 85,
      averagePackageLPA: 18.2,
      highestPackageUSD: 102000,
      averagePackageUSD: 22000,
      topRecruiters: ['Microsoft', 'Uber', 'Amazon', 'Adobe', 'PricewaterhouseCoopers', 'Goldman Sachs'],
      placementTrend: [
        { year: 2023, rate: 95, averageLPA: 16.5 },
        { year: 2024, rate: 96, averageLPA: 17.1 },
        { year: 2025, rate: 96, averageLPA: 18.2 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800',
        'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.E. Computer Science', duration: '4 Years', seats: 150, feesLPA: 5.5, feesUSD: 6600, eligibility: '12th Class Board Aggregate 75% in PCM + BITSAT Exam' },
      { name: 'B.E. Mechanical Engineering', duration: '4 Years', seats: 90, feesLPA: 5.2, feesUSD: 6240, eligibility: '12th Class Board Aggregate 75% in PCM + BITSAT Exam' },
      { name: 'M.Sc. Physics (Integrated Dual Degree)', duration: '5 Years', seats: 60, feesLPA: 4.8, feesUSD: 5760, eligibility: '12th Class Board Aggregate 75% in PCM + BITSAT Exam' }
    ],
    faculty: {
      ratio: '1:12',
      phdPercentage: 96.0,
      notableFaculty: [
        { name: 'Prof. V. Ramgopal Rao', designation: 'Group Vice Chancellor & Nanotech Expert', education: 'Ph.D., Munich' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.9,
      feesNonAC: 0.4,
      feesAC_USD: 1080,
      feesNonAC_USD: 480,
      sharingOptions: ['Single Room (All Years)'],
      messRating: 3.9,
      description: 'Hostels are fully residential and single occupancy. Equipped with hot water systems, dedicated high-speed routers, laundry hubs, and on-premises food delivery partnerships.'
    },
    facilities: ['No Attendance Policy', 'Practice School (PS-1 & PS-2 Industry Internships)', 'Student-run Startup Incubator (PILANI)', 'Student Activity Center', 'Solarized Power Substations', 'Tennis & Squash Courts'],
    reviews: [
      { author: 'Manish Verma', rating: 5, text: 'The Zero-Attendance policy is real. It gives you extreme freedom to build companies, pursue open-source, or prepare for research papers without fear of failing credentials.', tag: 'B.E. Computer Science, Class of 2024', date: '2026-05-10' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Fill BITSAT Registration Form', description: 'Register online. Must obtain an aggregate of 75% in PCM in Class 12 board.' },
      { stepNo: 2, title: 'Score in BITSAT', description: 'Take the three-hour computer adaptive exam. Targets 300+ for CS streams.' },
      { stepNo: 3, title: 'Iteration Choice Locking', description: 'Provide preference lists for Pilani, Goa, and Hyderabad campuses.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'BITSAT Score', value: '331 (Pilani Computer Science)' },
      { year: 2024, exam: 'BITSAT Score', value: '320 (Pilani Computer Science)' }
    ],
    scholarshipsDetail: [
      { name: 'BITS Merit Scholarship', benefit: '30% to 100% Tuition Fee Reimbursement', eligibility: 'Top 1% to 5% of BITSAT scores or cgpa' },
      { name: 'BITS Merit-cum-Means Scholarship', benefit: '25% to 80% Tuition Waiver', eligibility: 'Parental income < 12 LPA + CGPA > 6.0' }
    ],
    virtualTour: {
      stations: [
        { name: 'Rotunda Central Area', image: '🏟️', description: 'The famous architectural round structure that serves as BITS main auditorium portal and primary student political debate circle.', funFact: 'Most student celebrations and rock festivals take place here under the open Rajasthani sky.' },
        { name: 'BITS Library (Dome)', image: '🕌', description: 'A unique domed structure inspired by classical renaissance arches, storing millions of journals and historical archives.', funFact: 'It maintains a fully silent chamber inside designed for meditation and serious research.' }
      ]
    }
  },
  {
    id: 'aiims_delhi',
    name: 'All India Institute of Medical Sciences (AIIMS)',
    location: 'New Delhi, India',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    feesLPA: 0.05, // Exceptionally cheap
    feesUSD: 60,
    popularCourses: ['MBBS', 'B.Sc. Nursing', 'Bachelor of Optometry'],
    entranceNeeded: ['NEET UG'],
    ranking: '#1 NIRF Medicine',
    rankingNumeric: 1,
    streamId: 'science_pcb',
    website: 'https://www.aiims.edu',
    description: 'The pinnacle of healthcare training and research in South Asia, treating millions of patients and offering peerless clinical exposure.',
    scholarshipCutoff: 'NEET UG Rank < 100',
    ownership: 'Government',
    placementPercentage: 100,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#1 NIRF Medicine Ranking 2025',
      world: '#105 Best Global Universities for Clinical Medicine',
      streamRank: '#1 Premier Hospital & Medical Training College in India'
    },
    placements: {
      placementPercentage: 100,
      highestPackageLPA: 45, // Doctors don't have corporate packages usually, but residency is highly rewarding
      averagePackageLPA: 16.5,
      highestPackageUSD: 55000,
      averagePackageUSD: 20000,
      topRecruiters: ['AIIMS Residency', 'Fortis Healthcare', 'Max Hospitals', 'Apollo Healthcare', 'Harvard Medical Fellowships', 'Johns Hopkins Residency'],
      placementTrend: [
        { year: 2023, rate: 100, averageLPA: 15.0 },
        { year: 2024, rate: 100, averageLPA: 15.8 },
        { year: 2025, rate: 100, averageLPA: 16.5 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800',
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
      ]
    },
    courses: [
      { name: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)', duration: '5.5 Years', seats: 125, feesLPA: 0.05, feesUSD: 60, eligibility: 'Class 12 PCB (60%+) & NEET UG Top 100 Rank' },
      { name: 'B.Sc. Nursing (Honours)', duration: '4 Years', seats: 50, feesLPA: 0.02, feesUSD: 24, eligibility: 'Class 12 Biology & AIIMS Direct Entrance' }
    ],
    faculty: {
      ratio: '1:3', // Extremely dense clinical faculty
      phdPercentage: 100,
      notableFaculty: [
        { name: 'Dr. Randeep Guleria', designation: 'Former Director & Pulmonology Icon', education: 'MD, DM, AIIMS Delhi' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.1,
      feesNonAC: 0.02,
      feesAC_USD: 120,
      feesNonAC_USD: 24,
      sharingOptions: ['Single Room (Post-Internship)', 'Double Sharing (First 2 Years)'],
      messRating: 4.1,
      description: 'Hostels are highly subsidized and close to the wards. Includes clean filtered water plants, common computing centers, security cards, and study rooms.'
    },
    facilities: ['24/7 Clinical Emergency Access', 'Super-specialty Diagnostics Wings', 'Cadaver Dissection Units', 'High-end Robotic Surgery Theaters', 'Student Biotech Labs', 'Cricket Stadium'],
    reviews: [
      { author: 'Dr. Sanjay Sen', rating: 5, text: 'Clinical exposure is absolutely unbeatable. You see patient cases here that are literally written in international textbooks.', tag: 'MBBS, Class of 2024', date: '2026-06-01' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Appear for NEET UG', description: 'Rank in the top 100 out of 2.2 million candidates nationwide.' },
      { stepNo: 2, title: 'MCC Counseling Seat Lock', description: 'Lock AIIMS New Delhi as choice #1. Cutoff closes within the first two rounds of counseling.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'NEET UG Rank', value: 'Opening: 1, Closing: 55 (General Category)' },
      { year: 2024, exam: 'NEET UG Rank', value: 'Opening: 1, Closing: 51 (General Category)' }
    ],
    scholarshipsDetail: [
      { name: 'Government of India National Talent Scholarship', benefit: 'Monthly stipend of ₹2,500', eligibility: 'Awarded automatically to all AIIMS batch entrants' }
    ],
    virtualTour: {
      stations: [
        { name: 'AIIMS Emergency OPD', image: '🏥', description: 'The busiest emergency trauma center in Asia, handling critical health cases and offering real-time student observation grids.', funFact: 'OPD sees more than 10,000 active patients every single day!' }
      ]
    }
  },
  {
    id: 'cmc_vellore',
    name: 'Christian Medical College (CMC)',
    location: 'Vellore, Tamil Nadu, India',
    country: 'India',
    state: 'Tamil Nadu',
    city: 'Vellore',
    feesLPA: 1.5,
    feesUSD: 1800,
    popularCourses: ['MBBS', 'BSc Allied Health Sciences', 'BPT'],
    entranceNeeded: ['NEET UG'],
    ranking: '#3 NIRF Medicine',
    rankingNumeric: 3,
    streamId: 'science_pcb',
    website: 'https://www.cmch-vellore.edu',
    description: 'An internationally esteemed private medical institution known for its focus on primary health care, missionary devotion, and excellent surgical research.',
    scholarshipCutoff: 'NEET UG Rank < 500',
    ownership: 'Private',
    placementPercentage: 98,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#3 NIRF Medicine Ranking 2025',
      world: '#401 QS Clinical Medicine Subject Rankings',
      streamRank: '#1 Private Medical School in India'
    },
    placements: {
      placementPercentage: 98,
      highestPackageLPA: 38,
      averagePackageLPA: 14.1,
      highestPackageUSD: 46000,
      averagePackageUSD: 17000,
      topRecruiters: ['Apollo Health', 'CMC Residency', 'Max Hospitals', 'Wellcome Trust Labs', 'WHO Research Initiatives'],
      placementTrend: [
        { year: 2023, rate: 97, averageLPA: 13.0 },
        { year: 2024, rate: 98, averageLPA: 13.5 },
        { year: 2025, rate: 98, averageLPA: 14.1 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800'
      ]
    },
    courses: [
      { name: 'MBBS (Bachelor of Medicine)', duration: '5.5 Years', seats: 100, feesLPA: 1.5, feesUSD: 1800, eligibility: 'Class 12 PCB (60%+) & NEET UG Score' }
    ],
    faculty: {
      ratio: '1:4',
      phdPercentage: 98.0,
      notableFaculty: [
        { name: 'Dr. Priya Abraham', designation: 'Virology Professor & Expert', education: 'Ph.D., CMC Vellore' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.8,
      feesNonAC: 0.35,
      feesAC_USD: 960,
      feesNonAC_USD: 420,
      sharingOptions: ['Double Sharing (Undergrads)', 'Single Room (Residents)'],
      messRating: 4.4,
      description: 'Clean, green campus layout. Offers traditional South and North Indian nutritional menus, recreation zones, and study parks.'
    },
    facilities: ['Primary Health Field Training Center', 'Virology & Genome Mapping Labs', '24/7 Digital Library', 'Inter-faith Prayer Halls', 'Recreation Center'],
    reviews: [
      { author: 'Meera Chawla', rating: 5, text: 'CMC is not just a medical college; it is a life-changing ethos. Community healthcare training makes you empathetic.', tag: 'MBBS, Class of 2025', date: '2026-05-15' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Take NEET UG', description: 'Aim for a rank within top 500 national limit.' },
      { stepNo: 2, title: 'CMC Institutional Aptitude & Interview', description: 'Undergo a secondary valuation for missionary and ethical mindset.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'NEET UG Rank', value: 'Closing: 485' }
    ],
    scholarshipsDetail: [
      { name: 'CMC Friend Association Funding', benefit: '50% to 100% Tuition Waiver', eligibility: 'Financially needy students with active board recommendation' }
    ],
    virtualTour: {
      stations: [
        { name: 'Ida Scudder Memorial Chapel', image: '⛪', description: 'The beautiful historical center point of the campus, designed in tribute to CMC founder Dr. Ida Scudder.', funFact: 'Weekly non-denominational morning services are attended by hundreds of doctors, nurses, and students.' }
      ]
    }
  },
  {
    id: 'srcc_delhi',
    name: 'Shri Ram College of Commerce (SRCC)',
    location: 'New Delhi, India',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    feesLPA: 0.3,
    feesUSD: 360,
    popularCourses: ['B.Com (Honours)', 'B.A. Economics (Honours)'],
    entranceNeeded: ['CUET UG'],
    ranking: '#1 NIRF Colleges (Commerce)',
    rankingNumeric: 1,
    streamId: 'commerce',
    website: 'https://www.srcc.edu',
    description: 'Asia\'s premier commerce college. Produces elite CEOs, financial analysts, civil servants, and investment bankers.',
    scholarshipCutoff: 'CUET Percentile > 99.8',
    ownership: 'Government',
    placementPercentage: 95,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#1 NIRF Colleges (Commerce Domain) 2025',
      world: '#201 QS World Rankings (Finance & Accounting Subject)',
      streamRank: '#1 Best Liberal & Commerce Institution in India'
    },
    placements: {
      placementPercentage: 95,
      highestPackageLPA: 35,
      averagePackageLPA: 11.5,
      highestPackageUSD: 42000,
      averagePackageUSD: 14000,
      topRecruiters: ['McKinsey & Co', 'Boston Consulting Group (BCG)', 'Bain & Company', 'Deutsche Bank', 'EY', 'PwC'],
      placementTrend: [
        { year: 2023, rate: 93, averageLPA: 9.8 },
        { year: 2024, rate: 95, averageLPA: 10.6 },
        { year: 2025, rate: 95, averageLPA: 11.5 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.Com (Honours)', duration: '3 Years', seats: 600, feesLPA: 0.3, feesUSD: 360, eligibility: 'Class 12 Commerce with Mathematics (CUET UG Qualifier)' },
      { name: 'B.A. Economics (Honours)', duration: '3 Years', seats: 150, feesLPA: 0.3, feesUSD: 360, eligibility: 'Class 12 with Mathematics (CUET UG Qualifier)' }
    ],
    faculty: {
      ratio: '1:15',
      phdPercentage: 88.0,
      notableFaculty: [
        { name: 'Dr. C.S. Sharma', designation: 'Professor of Finance & Valuation author', education: 'Ph.D., Delhi School of Economics' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.4,
      feesNonAC: 0.18,
      feesAC_USD: 480,
      feesNonAC_USD: 216,
      sharingOptions: ['Double Sharing (Undergrads)'],
      messRating: 4.0,
      description: 'Hostel facilities are available inside Delhi University North Campus. Features fully secure premises, cooperative student mess committees, and sports arenas.'
    },
    facilities: ['Air-conditioned Interactive Lecture Rooms', 'Real-time Stock Trading Lab', 'State-of-the-art Sports Arena', 'Digital Archive Center', 'DU Metro Ingress Access'],
    reviews: [
      { author: 'Vikram Mehta', rating: 5, text: 'The consulting placements are at par with the top IIMs. McKinsey and BCG hire directly from undergraduate batches here.', tag: 'Economics Major, Class of 2025', date: '2026-04-18' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Take CUET UG', description: 'Attempt Language, Mathematics, Accountancy, and Economics papers. Absolute perfect score required.' },
      { stepNo: 2, title: 'Register on DU CSAS Portal', description: 'Lock SRCC B.Com (Hons) or BA Economics (Hons) as highest preference.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'CUET Score', value: '782 / 800 (Percentile > 99.85)' }
    ],
    scholarshipsDetail: [
      { name: 'Shri Ram Merit Waiver', benefit: '100% Tuition Waiver', eligibility: 'University top rankers and financially weaker students with active board recommendation' }
    ],
    virtualTour: {
      stations: [
        { name: 'SRCC Seminar Plaza', image: '🏛️', description: 'A beautifully designed open quadrangle where India\'s prime ministers, global finance leaders, and corporate legends come to lecture.', funFact: 'Steve Jobs and multiple active CEOs have addressed students on this precise lawn!' }
      ]
    }
  },
  {
    id: 'iim_indore_ipm',
    name: 'Indian Institute of Management (IIM) Indore (IPM Path)',
    location: 'Indore, Madhya Pradesh, India',
    country: 'India',
    state: 'Madhya Pradesh',
    city: 'Indore',
    feesLPA: 4.5,
    feesUSD: 5400,
    popularCourses: ['Integrated Program in Management (IPM) - BBA + MBA'],
    entranceNeeded: ['IPMAT'],
    ranking: '#8 NIRF Management',
    rankingNumeric: 8,
    streamId: 'commerce',
    website: 'https://www.iimidr.ac.in',
    description: 'A pioneer double-degree program designed for Class 12 graduates to enter directly into elite executive management education without taking CAT after graduation.',
    scholarshipCutoff: 'IPMAT Score > 165',
    ownership: 'Government',
    placementPercentage: 100,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#8 NIRF Management Ranking 2025',
      world: '#151 FT Global MBA Rankings',
      streamRank: '#1 Integrated Management Pathway in India'
    },
    placements: {
      placementPercentage: 100,
      highestPackageLPA: 64.8,
      averagePackageLPA: 25.4,
      highestPackageUSD: 78000,
      averagePackageUSD: 30500,
      topRecruiters: ['Boston Consulting Group (BCG)', 'J.P. Morgan Chase', 'Hindustan Unilever', 'ITC Limited', 'Morgan Stanley', 'Deloitte'],
      placementTrend: [
        { year: 2023, rate: 100, averageLPA: 22.9 },
        { year: 2024, rate: 100, averageLPA: 24.1 },
        { year: 2025, rate: 100, averageLPA: 25.4 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
      ]
    },
    courses: [
      { name: 'Integrated Program in Management (IPM - BBA + MBA)', duration: '5 Years', seats: 150, feesLPA: 4.5, feesUSD: 5400, eligibility: 'Class 12 (60%+) & IPMAT Exam Score + Interview' }
    ],
    faculty: {
      ratio: '1:8',
      phdPercentage: 100,
      notableFaculty: [
        { name: 'Prof. Himanshu Rai', designation: 'Director & Leadership Professor', education: 'Fellow of IIM Ahmedabad' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 1.2,
      feesNonAC: 0.6,
      feesAC_USD: 1440,
      feesNonAC_USD: 720,
      sharingOptions: ['Single AC Studio (MBA years)', 'Double sharing (First 3 years)'],
      messRating: 4.5,
      description: 'Ultra-modern administrative student quarters. Fully air-conditioned, high-speed optical fiber ports, laundry stations, and recreational swimming zones.'
    },
    facilities: ['193-acre Scenic Hilltop Campus', 'Bloomberg Trading Terminals', 'State-of-the-Art Sports Complex', 'Olympic-size Pool', '24/7 Security Operations'],
    reviews: [
      { author: 'Nitin Roy', rating: 5, text: 'Entering IIM directly after Class 12 is the ultimate academic hack. It bypasses the stressful CAT exam post-graduation.', tag: 'IPM, Class of 2024', date: '2026-04-20' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Apply for IPMAT Exam', description: 'Register on IIM Indore portal. Minimum 60% in Class 10 & 12.' },
      { stepNo: 2, title: 'Take IPMAT Entrance', description: 'Attempt Quantitative Aptitude and Verbal Ability sections.' },
      { stepNo: 3, title: 'Personal Interview Round', description: 'Shortlisted candidates undergo extensive evaluation on general knowledge and communication skills.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'IPMAT Cutoff Score', value: '152 (General Category)' }
    ],
    scholarshipsDetail: [
      { name: 'IIM Indore Need-based Financial Assistance', benefit: '25% to 100% Tuition Waiver', eligibility: 'Household income < 4.5 Lakhs per year' }
    ],
    virtualTour: {
      stations: [
        { name: 'Sunset Hilltop Point', image: '⛰️', description: 'A panoramic campus ridge where students gather in the evenings to watch the gorgeous Sunset and discuss projects.', funFact: 'IIM Indore has one of the highest altitude campus setups in central India!' }
      ]
    }
  },
  {
    id: 'nls_bangalore',
    name: 'National Law School of India University (NLSIU)',
    location: 'Bengaluru, Karnataka, India',
    country: 'India',
    state: 'Karnataka',
    city: 'Bengaluru',
    feesLPA: 3.2,
    feesUSD: 3840,
    popularCourses: ['B.A. LL.B. (Honours) (5-Year Integrated)'],
    entranceNeeded: ['CLAT UG'],
    ranking: '#1 NIRF Law',
    rankingNumeric: 1,
    streamId: 'humanities',
    website: 'https://www.nls.ac.in',
    description: 'Often called "the Harvard Law School of the East", it is the pioneer of five-year integrated legal education in India.',
    scholarshipCutoff: 'CLAT Rank < 80',
    ownership: 'Government',
    placementPercentage: 96,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#1 NIRF Law University 2025',
      world: '#151 QS World University Rankings (Law & Legal Studies)',
      streamRank: '#1 Premium Legal Training Institute in India'
    },
    placements: {
      placementPercentage: 96,
      highestPackageLPA: 22,
      averagePackageLPA: 12.8,
      highestPackageUSD: 26000,
      averagePackageUSD: 15400,
      topRecruiters: ['Cyril Amarchand Mangaldas', 'Shardul Amarchand Mangaldas', 'AZB & Partners', 'Trilegal', 'Khaitan & Co', 'Herbert Smith Freehills (London)'],
      placementTrend: [
        { year: 2023, rate: 95, averageLPA: 11.2 },
        { year: 2024, rate: 96, averageLPA: 12.0 },
        { year: 2025, rate: 96, averageLPA: 12.8 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.A. LL.B. (Honours)', duration: '5 Years', seats: 240, feesLPA: 3.2, feesUSD: 3840, eligibility: 'Class 12 (45%+) & CLAT UG Qualifier' }
    ],
    faculty: {
      ratio: '1:14',
      phdPercentage: 94.0,
      notableFaculty: [
        { name: 'Prof. Sudhir Krishnaswamy', designation: 'Vice-Chancellor & Constitutional Scholar', education: 'Ph.D., Oxford (Rhodes Scholar)' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.7,
      feesNonAC: 0.3,
      feesAC_USD: 840,
      feesNonAC_USD: 360,
      sharingOptions: ['Single Rooms (Senior Years)', 'Triple Sharing (Freshers)'],
      messRating: 4.1,
      description: 'Lush green academic hostels in Bengaluru. Includes nutritious balanced menus, indoor squash courts, rapid computing portals, and study lounges.'
    },
    facilities: ['Constitutional Mock Court Hall', 'State-of-the-Art Law Library', 'Student Mediation Clinics', 'Tennis & Basketball Arenas', 'Fast-gigabit Campus Network'],
    reviews: [
      { author: 'Kabir Thapar', rating: 5, text: 'The academic trimester system is intense, but the analytical training is supreme. Corporate law firm placements are 100%.', tag: 'B.A. LL.B., Class of 2025', date: '2026-05-18' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Attempt CLAT UG', description: 'Score in the top 80 nationally to secure general category entry.' },
      { stepNo: 2, title: 'Consortium Seat Allocation', description: 'Lock NLSIU Bengaluru as option #1 in online choice locking.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'CLAT Rank Cutoff', value: 'Opening: 1, Closing: 84' }
    ],
    scholarshipsDetail: [
      { name: 'Rhodes Trust India Preparatory Fellowship', benefit: 'Full foreign study funding path', eligibility: 'Final year law toppers exhibiting exceptional leadership' }
    ],
    virtualTour: {
      stations: [
        { name: 'The Quad Moot Court', image: '⚖️', description: 'A highly realistic mock trial courtroom where students argue simulated international disputes in front of active high court judges.', funFact: 'NLS has won multiple world championships in international law moots!' }
      ]
    }
  },
  {
    id: 'nid_ahmedabad',
    name: 'National Institute of Design (NID)',
    location: 'Ahmedabad, Gujarat, India',
    country: 'India',
    state: 'Gujarat',
    city: 'Ahmedabad',
    feesLPA: 3.8,
    feesUSD: 4560,
    popularCourses: ['Bachelor of Design (B.Des) in Graphic Design', 'B.Des in Product Design', 'B.Des in Animation'],
    entranceNeeded: ['NID DAT'],
    ranking: '#1 Design School',
    rankingNumeric: 1,
    streamId: 'humanities',
    website: 'https://www.nid.edu',
    description: 'Globally recognized autonomous institute for industrial, communication, textile, and IT integrated design training.',
    scholarshipCutoff: 'NID DAT Score > 75',
    ownership: 'Government',
    placementPercentage: 92,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#1 India Today Best Design Colleges Ranking',
      world: '#51 QS World University Ranking by Subject (Art & Design)',
      streamRank: '#1 autonomous design school in South Asia'
    },
    placements: {
      placementPercentage: 92,
      highestPackageLPA: 28.5,
      averagePackageLPA: 9.8,
      highestPackageUSD: 34000,
      averagePackageUSD: 11800,
      topRecruiters: ['Samsung Design', 'Tata Motors', 'Microsoft India Design', 'Adobe', 'Lollypop UX Studio', 'IKEA', 'Elephant Design'],
      placementTrend: [
        { year: 2023, rate: 90, averageLPA: 8.5 },
        { year: 2024, rate: 92, averageLPA: 9.2 },
        { year: 2025, rate: 92, averageLPA: 9.8 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800'
      ]
    },
    courses: [
      { name: 'Bachelor of Design (B.Des) - Product Design', duration: '4 Years', seats: 30, feesLPA: 3.8, feesUSD: 4560, eligibility: 'Class 12 in any stream + NID DAT Qualifier' },
      { name: 'Bachelor of Design (B.Des) - Graphic Design', duration: '4 Years', seats: 25, feesLPA: 3.8, feesUSD: 4560, eligibility: 'Class 12 in any stream + NID DAT Qualifier' },
      { name: 'Bachelor of Design (B.Des) - Animation Film Design', duration: '4 Years', seats: 20, feesLPA: 3.8, feesUSD: 4560, eligibility: 'Class 12 in any stream + NID DAT Qualifier' }
    ],
    faculty: {
      ratio: '1:8',
      phdPercentage: 70.0, // High industrial veterans instead of Ph.D
      notableFaculty: [
        { name: 'Prof. Pradyumna Vyas', designation: 'Former Director & National Design Council Head', education: 'Master of Industrial Design, IIT Bombay' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.8,
      feesNonAC: 0.35,
      feesAC_USD: 960,
      feesNonAC_USD: 420,
      sharingOptions: ['Double Sharing Rooms'],
      messRating: 4.2,
      description: 'Hostels have dedicated design drafting tables, soft fabric study desks, fast digital imaging lines, and late-night cafeteria operations.'
    },
    facilities: ['Industrial Metal & Wood Workshops', 'Advanced Virtual Reality Sandbox', 'Traditional Clay Modeling Labs', 'Cine Theatre', 'Design Archives'],
    reviews: [
      { author: 'Tanvi Shah', rating: 5, text: 'No exam papers! Your entire grade is based on physical portfolios and real prototyping projects.', tag: 'Product Design Major, Class of 2024', date: '2026-05-02' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Take NID DAT Prelims', description: 'Answer drawing, visualization, aptitude, and analytical design questions.' },
      { stepNo: 2, title: 'NID DAT Mains (Studio Test)', description: 'Attempt physical model-making, material handling, audio-visual observation tasks at Ahmedabad campus.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'NID DAT Percentile', value: 'Opening: 99.1, Closing: 94.5' }
    ],
    scholarshipsDetail: [
      { name: 'NID Merit Scholarship Support', benefit: 'Full fee waivers for needy candidates', eligibility: 'Parental income < 4.5 Lakhs per year' }
    ],
    virtualTour: {
      stations: [
        { name: 'Clay & Wood Workshop', image: '🪵', description: 'The legendary heavy-machinery workshop where students translate conceptual pencil drawings into functional physical materials.', funFact: 'Almost all design scale models for major Indian car makers were originally prototyped here!' }
      ]
    }
  },
  {
    id: 'ihm_pusa',
    name: 'Institute of Hotel Management (IHM) Pusa',
    location: 'New Delhi, Delhi, India',
    country: 'India',
    state: 'Delhi',
    city: 'New Delhi',
    feesLPA: 1.4,
    feesUSD: 1680,
    popularCourses: ['B.Sc. Hospitality & Hotel Administration', 'Diploma in Bakery', 'Diploma in Food Production'],
    entranceNeeded: ['NCHMCT JEE'],
    ranking: '#1 Hotel Management Institute',
    rankingNumeric: 1,
    streamId: 'vocational',
    website: 'http://ihmpusa.net',
    description: 'Asia\'s leading hospitality institute, producing global head chefs, luxury hotel managers, and culinary researchers.',
    scholarshipCutoff: 'NCHMCT JEE Rank < 400',
    ownership: 'Government',
    placementPercentage: 94,
    hasHostel: true,
    hasScholarships: false,
    rankingsExpanded: {
      national: '#1 National Council for Hotel Management Ranking 2025',
      world: '#31 QS Global Hospitality Management Rankings',
      streamRank: '#1 Top Public Vocational Culinary School in India'
    },
    placements: {
      placementPercentage: 94,
      highestPackageLPA: 14.5,
      averagePackageLPA: 5.8,
      highestPackageUSD: 17500,
      averagePackageUSD: 7000,
      topRecruiters: ['The Taj Group of Hotels', 'The Oberoi Group', 'ITC Luxury Hotels', 'Marriott International', 'Starbucks India', 'Hyatt Hotels', 'Qatar Airways'],
      placementTrend: [
        { year: 2023, rate: 92, averageLPA: 5.1 },
        { year: 2024, rate: 94, averageLPA: 5.4 },
        { year: 2025, rate: 94, averageLPA: 5.8 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.Sc. Hospitality & Hotel Administration', duration: '3 Years', seats: 280, feesLPA: 1.4, feesUSD: 1680, eligibility: 'Class 12 in any stream + NCHMCT JEE Exam' },
      { name: 'Diploma in Food Production (Chef Course)', duration: '1.5 Years', seats: 60, feesLPA: 0.9, feesUSD: 1080, eligibility: 'Class 12 Board Qualifier with English' }
    ],
    faculty: {
      ratio: '1:18',
      phdPercentage: 45.0,
      notableFaculty: [
        { name: 'Prof. Alok Shivapuri', designation: 'Director & Culinary Operations Head', education: 'Swiss Hospitality Academy Diploma' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 0.5,
      feesNonAC: 0.22,
      feesAC_USD: 600,
      feesNonAC_USD: 264,
      sharingOptions: ['Double Sharing Rooms'],
      messRating: 4.8, // Hospitality school mess is outstanding!
      description: 'Since the hostel is managed by culinary students, the food served is five-star quality, featuring diverse international cuisines.'
    },
    facilities: ['Commercial Training Kitchens', 'Mock Luxury Suite Rooms', 'Sensory Food Tasting Lab', 'Front Office Simulator', 'Lounge Bar Setup'],
    reviews: [
      { author: 'Rahul Gupta', rating: 5, text: 'Taj and Oberoi recruit our entire batch directly. Practical culinary exam sessions are intense but highly rewarding.', tag: 'Food Production, Class of 2024', date: '2026-03-30' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Take NCHMCT JEE', description: 'Attempt National Council entrance exam testing Aptitude, Reasoning, and Service Sector awareness.' },
      { stepNo: 2, title: 'Lock Pusa Choice in online counseling', description: 'Usually requires a rank in top 500 nationally to secure seat.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'NCHMCT JEE Rank', value: 'Opening: 45, Closing: 412' }
    ],
    scholarshipsDetail: [],
    virtualTour: {
      stations: [
        { name: 'Advance Training Kitchen', image: '🍳', description: 'A state-of-the-art commercial grade training kitchen featuring multi-burner ranges, blast chillers, and plating counters.', funFact: 'Students cook food for over 400 faculty members and external guests every Friday!' }
      ]
    }
  },
  {
    id: 'stanford_university',
    name: 'Stanford University',
    location: 'Stanford, California, United States',
    country: 'United States',
    state: 'California',
    city: 'Stanford',
    feesLPA: 50.0, // ~60,000 USD
    feesUSD: 60000,
    popularCourses: ['B.S. Computer Science', 'B.S. Symbolic Systems', 'M.S. Electrical Engineering'],
    entranceNeeded: ['SAT', 'ACT', 'TOEFL'],
    ranking: '#2 World Rank',
    rankingNumeric: 2,
    streamId: 'science_pcm',
    website: 'https://www.stanford.edu',
    description: 'Premier global university located in the heart of Silicon Valley. Synonymous with massive tech breakthroughs and multi-billion dollar startup creation.',
    scholarshipCutoff: 'SAT Score > 1550',
    ownership: 'Private',
    placementPercentage: 97,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#3 US News & World Report National Rankings',
      world: '#2 QS Global World Rankings 2026',
      streamRank: '#1 Computer Science and Tech program globally'
    },
    placements: {
      placementPercentage: 97,
      highestPackageLPA: 210, // ~250k USD
      averagePackageLPA: 110,  // ~130k USD
      highestPackageUSD: 250000,
      averagePackageUSD: 130000,
      topRecruiters: ['OpenAI', 'Google DeepMind', 'Apple', 'NVIDIA', 'Stripe', 'Y Combinator Startups', 'Sequoia Capital'],
      placementTrend: [
        { year: 2023, rate: 96, averageLPA: 102.0 },
        { year: 2024, rate: 97, averageLPA: 105.5 },
        { year: 2025, rate: 97, averageLPA: 110.0 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.S. Computer Science (AI Track)', duration: '4 Years', seats: 200, feesLPA: 50.0, feesUSD: 60000, eligibility: 'High School SAT (1500+), Essays, & Recommendation Letters' },
      { name: 'B.S. Symbolic Systems', duration: '4 Years', seats: 60, feesLPA: 50.0, feesUSD: 60000, eligibility: 'High School SAT, Essays, & Portfolio' }
    ],
    faculty: {
      ratio: '1:5',
      phdPercentage: 100,
      notableFaculty: [
        { name: 'Prof. Andrew Ng', designation: 'Adjunct Professor & AI pioneer', education: 'Ph.D., UC Berkeley' },
        { name: 'Fei-Fei Li', designation: 'Professor of Computer Science & ImageNet pioneer', education: 'Ph.D., Caltech' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 15.0, // In Lakhs
      feesNonAC: 12.0,
      feesAC_USD: 18000,
      feesNonAC_USD: 14400,
      sharingOptions: ['Single AC Studio', 'Double Room'],
      messRating: 4.6,
      description: 'Lush residential houses across the Stanford campus. Features private common spaces, state-of-the-art kitchenettes, internal study grids, and direct shuttle line access.'
    },
    facilities: ['10,000-acre Sun-kissed Redwood Campus', 'Stanford Linear Accelerator Center (SLAC)', 'Hasso Plattner Institute of Design (d.school)', 'Olympic Athletics Pools', 'Massive Student Startup Ecosystem'],
    reviews: [
      { author: 'Alice Vance', rating: 5, text: 'Being minutes away from Sand Hill Road VC firms is incredible. There is literally no better place on Earth to build a startup.', tag: 'B.S. Computer Science, Class of 2025', date: '2026-05-14' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Submit Common App Profile', description: 'Provide High School transcripts, personal statements, and 3 academic letters.' },
      { stepNo: 2, title: 'Standardized Scores & English Verification', description: 'Submit SAT / ACT and TOEFL / IELTS scores.' },
      { stepNo: 3, title: 'Holistic Admission Review', description: 'Admissions committee reviews extracurricular leadership, essays, and creative designs.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'SAT Score Range', value: '1510 - 1580 (Acceptance Rate: 3.6%)' }
    ],
    scholarshipsDetail: [
      { name: 'Stanford Need-Blind Financial Aid', benefit: '100% Tuition & Boarding Waiver', eligibility: 'Household income < $150,000 per year (unconditional)' }
    ],
    virtualTour: {
      stations: [
        { name: 'The Main Quad & Hoover Tower', image: '🗼', description: 'The historic heart of Stanford University, boasting Spanish colonial arches, giant redwoods, and the famous Hoover Tower.', funFact: 'Hoover Tower rises 285 feet high and was designed by Arthur Brown Jr!' }
      ]
    }
  },
  {
    id: 'cambridge_university',
    name: 'University of Cambridge',
    location: 'Cambridge, Cambridgeshire, United Kingdom',
    country: 'United Kingdom',
    state: 'Cambridgeshire',
    city: 'Cambridge',
    feesLPA: 38.0, // ~45,000 USD / £35,000
    feesUSD: 45000,
    popularCourses: ['B.A. Economics', 'B.A. Human, Social, and Political Sciences'],
    entranceNeeded: ['STEP', 'A-Levels', 'IB Diploma', 'SAT'],
    ranking: '#3 World Rank',
    rankingNumeric: 3,
    streamId: 'humanities',
    website: 'https://www.cam.ac.uk',
    description: 'One of the oldest, most prestigious collegiate universities in the world. Famous for scientific and economic breakthroughs, gorgeous gothic architecture, and rigorous tutorial learning.',
    scholarshipCutoff: 'IB Score > 42/45',
    ownership: 'Government', // Collegiate Public
    placementPercentage: 94,
    hasHostel: true,
    hasScholarships: true,
    rankingsExpanded: {
      national: '#2 UK Times Good University Guide',
      world: '#3 QS Global World Rankings 2026',
      streamRank: '#1 Economics & Humanities programs in Europe'
    },
    placements: {
      placementPercentage: 94,
      highestPackageLPA: 165, // ~200k USD
      averagePackageLPA: 68.0, // ~80k USD
      highestPackageUSD: 200000,
      averagePackageUSD: 82000,
      topRecruiters: ['Barclays Capital', 'McKinsey London', 'Bank of England', 'House of Commons', 'BBC News', 'DeepMind London', 'Cambridge University Press'],
      placementTrend: [
        { year: 2023, rate: 92, averageLPA: 62.0 },
        { year: 2024, rate: 94, averageLPA: 64.8 },
        { year: 2025, rate: 94, averageLPA: 68.0 }
      ]
    },
    images: {
      banner: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200',
      logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=120',
      gallery: [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800'
      ]
    },
    courses: [
      { name: 'B.A. Economics', duration: '3 Years', seats: 110, feesLPA: 38.0, feesUSD: 45000, eligibility: 'A*A*A in A-Levels with Mathematics or equivalent IB' },
      { name: 'B.A. Human, Social, and Political Sciences (HSPS)', duration: '3 Years', seats: 90, feesLPA: 36.0, feesUSD: 43000, eligibility: 'A*AA in A-Levels or equivalent IB score' }
    ],
    faculty: {
      ratio: '1:4',
      phdPercentage: 100,
      notableFaculty: [
        { name: 'Prof. Amartya Sen', designation: 'Economics Fellow & Nobel Laureate', education: 'Ph.D., Trinity College, Cambridge' }
      ]
    },
    hostel: {
      hasHostel: true,
      feesAC: 12.0, // In Lakhs equivalent per annum
      feesNonAC: 8.5,
      feesAC_USD: 14400,
      feesNonAC_USD: 10200,
      sharingOptions: ['Single Room (All undergraduate students in College)'],
      messRating: 4.3,
      description: 'Stunning historic accommodation inside centuries-old colleges (e.g. Trinity, Kings). Features high-ceiling lounges, student wardens, formal dining halls, and punting slips.'
    },
    facilities: ['800-year-old Collegiate Libraries', 'Cavendish Laboratory', 'Fitzwilliam Museum', 'Cambridge Union Debating Society', 'River Cam Rowing Slips'],
    reviews: [
      { author: 'James Sterling', rating: 5, text: 'The tutorial/supervision system is brilliant. You sit in a room with just one classmate and a world-leading professor discussing essays every week.', tag: 'Economics Tripos, Class of 2025', date: '2026-06-10' }
    ],
    admissionProcess: [
      { stepNo: 1, title: 'Submit UCAS Portal Application', description: 'Fill profile before October 15 deadline. Include extensive academic personal statement.' },
      { stepNo: 2, title: 'Attempt Written Subject Assessment', description: 'Complete relevant exam (e.g. TMUA, STEP, or local college essays).' },
      { stepNo: 3, title: 'Rigorous Academic Interviews', description: 'Undergo 2 to 3 live tutorial-style interviews with college supervisors solving problems on the spot.' }
    ],
    cutoffs: [
      { year: 2025, exam: 'UK A-Level Criteria', value: 'A*A*A (Acceptance Rate: 11.2%)' }
    ],
    scholarshipsDetail: [
      { name: 'Cambridge Trust Scholarships', benefit: '50% to 100% Tuition Fee Coverage', eligibility: 'Outstanding academic profiles from international backgrounds' }
    ],
    virtualTour: {
      stations: [
        { name: 'King\'s College Chapel', image: '⛪', description: 'The absolute pinnacle of gothic vault architecture in Europe, boasting majestic stained-glass layouts and breathtaking acoustics.', funFact: 'The vault contains over 2000 individual stone ribs and took 100 years to build!' },
        { name: 'River Cam Punting Dock', image: '⛵', description: 'The beautiful waterway that winds past all the old colleges, perfect for leisurely punting sessions.', funFact: 'Punts are flat-bottomed wooden boats propelled by pushing a long metal pole directly into the river bed!' }
      ]
    }
  }
];

export const SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'inspire_she',
    name: 'INSPIRE Scholarship for Higher Education (SHE)',
    provider: 'Department of Science and Technology (DST), Govt. of India',
    eligibility: 'Top 1% of CBSE/State Board scorers in Class 12 pursuing natural/basic sciences degrees.',
    awardAmount: { INR: 80000, USD: 1000 },
    deadline: '2026-12-31',
    category: 'academic',
    streamId: 'any',
    website: 'https://online-inspire.gov.in',
    description: 'A scheme to attract talented youth to study natural sciences, offering direct funding and summer research mentorships.'
  },
  {
    id: 'aditya_birla_schol',
    name: 'Aditya Birla Group Scholarship',
    provider: 'Aditya Birla Group',
    eligibility: 'First-year students at premier institutes like IITs, NLUs, or BITS who exhibit exceptional leadership qualities.',
    awardAmount: { INR: 150000, USD: 1800 },
    deadline: '2026-09-15',
    category: 'academic',
    streamId: 'any',
    website: 'http://www.adityabirlascholars.net',
    description: 'An elite private scholarship that funds full or partial college tuition and provides direct corporate mentorship with senior group directors.'
  },
  {
    id: 'loreal_women_sci',
    name: 'L\'Oréal India For Young Women in Science Scholarship',
    provider: 'L\'Oréal India',
    eligibility: 'Young female students who passed Class 12 with PCM/PCB (min 85% aggregate) and family income < ₹6 Lakhs.',
    awardAmount: { INR: 250000, USD: 3000 },
    deadline: '2026-10-15',
    category: 'women',
    streamId: 'any',
    website: 'http://www.foryoungwomeninscience.co.in',
    description: 'An outstanding corporate social responsibility initiative that supports young women as they pursue higher education in any scientific discipline.'
  },
  {
    id: 'ntse_scholar',
    name: 'National Talent Search Scholarship (NTSE)',
    provider: 'NCERT, Govt of India',
    eligibility: 'Class 10 students who clear both national and state levels of the NTSE examination.',
    awardAmount: { INR: 24000, USD: 300 },
    deadline: '2026-11-30',
    category: 'academic',
    streamId: 'any',
    website: 'https://ncert.nic.in',
    description: 'One of the oldest and most prestigious school-level scholarships in India, providing a monthly stipend through Ph.D. level studies.'
  },
  {
    id: 'kc_mahindra_schol',
    name: 'KC Mahindra Education Trust Need-Based Scholarship',
    provider: 'KC Mahindra Trust',
    eligibility: 'Low-income students pursuing vocational diplomas, professional degrees, or ITI technical training.',
    awardAmount: { INR: 50000, USD: 600 },
    deadline: '2026-08-30',
    category: 'need-based',
    streamId: 'vocational',
    website: 'https://www.kcmet.org',
    description: 'Assists bright but underprivileged students in completing vocational diplomas or engineering certificates to enter the skilled job market early.'
  }
];

export const INTERNSHIPS: Internship[] = [
  {
    id: 'int_web_dev',
    title: 'Junior Web UI Developer Intern',
    company: 'NextGen EdTech Solutions',
    stipendPerMonth: { INR: 15000, USD: 180 },
    durationMonths: 3,
    location: 'Remote',
    description: 'Help build clean responsive frontend views using React and Tailwind CSS for interactive student quizzes.',
    requirements: ['Basic HTML, CSS, JavaScript', 'Understanding of React hooks', 'Commitment of 20 hours per week'],
    streamId: 'science_pcm',
    status: 'Open'
  },
  {
    id: 'int_research_bio',
    title: 'Research Laboratory Assistant Intern',
    company: 'Apex Bio-Tech Laboratories',
    stipendPerMonth: { INR: 12000, USD: 150 },
    durationMonths: 6,
    location: 'Bengaluru, India',
    description: 'Assist Senior Research Scientists in conducting micro-organism culture studies and documenting test results.',
    requirements: ['Currently studying Biology/Biotech', 'Familiarity with standard lab equipment', 'Detailed observational reporting skills'],
    streamId: 'science_pcb',
    status: 'Open'
  },
  {
    id: 'int_finance',
    title: 'Financial Advisory Analyst Intern',
    company: 'Vanguard Capital Partners',
    stipendPerMonth: { INR: 20000, USD: 240 },
    durationMonths: 2,
    location: 'Mumbai, India',
    description: 'Assist in cleaning and structuring stock historical data and preparing visual company evaluation slides.',
    requirements: ['Familiarity with financial spreadsheets (Excel/Sheets)', 'Basic understanding of balance sheets', 'Good analytical mind'],
    streamId: 'commerce',
    status: 'Open'
  },
  {
    id: 'int_graphic_design',
    title: 'Graphic & Visual Design Intern',
    company: 'Canvas Creative Agency',
    stipendPerMonth: { INR: 10000, USD: 120 },
    durationMonths: 3,
    location: 'Remote',
    description: 'Design promotional banners, vector social posters, and creative infographics for client campaigns.',
    requirements: ['Proficiency with Canva or Adobe Illustrator', 'Strong understanding of typography and margins', 'Active design portfolio'],
    streamId: 'humanities',
    status: 'Open'
  }
];
