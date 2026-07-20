import React, { useState, useEffect } from 'react';
import { streams } from '../data/streamsData';
import { careers } from '../data/careersData';
import { Stream, Career } from '../types';
import { getDetailedCareerInfo } from '../data/careerDetailsData';
import { formatSalary } from '../lib/salaryUtils';
import { 
  Binary, 
  Dna, 
  CircleDollarSign, 
  Palette, 
  Wrench, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Brain,
  GraduationCap,
  Calendar,
  Layers,
  Award,
  Activity,
  UserCheck,
  Check,
  Clock,
  BookOpenCheck,
  Compass,
  AlertCircle,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StreamExplorerProps {
  currency: 'INR' | 'USD';
  onViewCareer: (careerId: string) => void;
  selectedStreamId?: string;
  setSelectedStreamId?: (id: string) => void;
}

// Highly detailed content mapping for each academic stream to create "dedicated comprehensive pages"
const STREAM_DEEP_PAGES: Record<string, {
  themeColor: {
    primary: string;
    gradient: string;
    text: string;
    bg: string;
    border: string;
    accent: string;
    glow: string;
  };
  class11Roadmap: {
    title: string;
    topics: string[];
    focus: string;
  };
  class12Roadmap: {
    title: string;
    topics: string[];
    focus: string;
  };
  exams: {
    name: string;
    fullName: string;
    difficulty: 'Very High' | 'High' | 'Moderate' | 'Balanced';
    prepTime: string;
    description: string;
    eligibility: string;
  }[];
  suitabilityQuestions: string[];
  dayInTheLife: string;
  studyStrategy: string;
  recommendedBooks: string[];
  averageStudyHours: number;
  criticalThinkingRating: number;
  practicalExposureRating: number;
}> = {
  science_pcm: {
    themeColor: {
      primary: 'text-blue-600',
      gradient: 'from-blue-600 to-indigo-900',
      text: 'text-blue-700',
      bg: 'bg-blue-50/50',
      border: 'border-blue-100',
      accent: 'bg-blue-600',
      glow: 'shadow-blue-100'
    },
    class11Roadmap: {
      title: 'Class 11: Conceptual Rigor & Foundation',
      topics: [
        'Physics: Newtonian Mechanics, Gravitation, Waves & Thermodynamics.',
        'Chemistry: Atomic Structure, Chemical Bonding, Gas Laws, Organic Basics.',
        'Mathematics: Trigonometry, Coordinate Geometry, Sets, Algebraic Matrices.'
      ],
      focus: 'Transitioning from memorization to logical visualization. Mastering Calculus basics is highly critical for advanced Physics modules.'
    },
    class12Roadmap: {
      title: 'Class 12: Applied Mathematics & Board Strategy',
      topics: [
        'Physics: Electrostatics, Magnetism, Optics, Modern Physics & Semiconductors.',
        'Chemistry: Electrochemistry, Kinetics, d & f Block Elements, Organic reaction chains.',
        'Mathematics: Calculus (Integration & Derivation), Probability, 3D Geometry, Vectors.'
      ],
      focus: 'Balancing board curriculum with speed-based competitive exams. Developing regular speed and practice for three-hour mathematical exams.'
    },
    exams: [
      {
        name: 'JEE Main',
        fullName: 'Joint Entrance Examination (Main)',
        difficulty: 'High',
        prepTime: '2 Years (Class 11 & 12)',
        description: 'The standard national gateway for NITs, IIITs, and Centrally Funded Technical Institutions. Tests concepts in speed, accuracy, and core problem solving.',
        eligibility: 'Pass in 12th Board with Physics, Chemistry & Math.'
      },
      {
        name: 'JEE Advanced',
        fullName: 'Joint Entrance Examination (Advanced)',
        difficulty: 'Very High',
        prepTime: '2 Years + Intensive Test Prep',
        description: 'Elite examination exclusively for the top 250,000 qualifiers of JEE Main. Gateway to the prestigious Indian Institutes of Technology (IITs). Emphasizes deep, multi-concept physics and calculus application.',
        eligibility: 'Top percentile in JEE Main.'
      },
      {
        name: 'BITSAT',
        fullName: 'Birla Institute of Technology Science Aptitude Test',
        difficulty: 'High',
        prepTime: '1.5 - 2 Years',
        description: 'Online test for admission to BITS Pilani, Goa, and Hyderabad. Tests speed, accuracy, along with English Proficiency and Logical Reasoning.',
        eligibility: 'Minimum 75% aggregate in PCM in 12th.'
      }
    ],
    suitabilityQuestions: [
      'Do you enjoy solving complex puzzles and mathematical brain-teasers?',
      'Are you curious about how machinery, electronics, and digital code work behind the scenes?',
      'Can you study for hours focusing purely on derived physics formulas and logical proofs?',
      'Do you prefer logical reasoning over memorizing thick textual content?',
      'Are you interested in inventing, coding, or constructing technological solutions?'
    ],
    dayInTheLife: 'A typical day involves solving mathematical calculus sheets, analyzing modern physics diagrams, writing lab journals, executing coding projects on a IDE, and practicing time-bound multiple-choice questions for engineering entries.',
    studyStrategy: 'Focus on building a strong conceptual foundation rather than skipping straight to formula shortcuts. Practice solving at least 30-40 mathematical and physical problems daily. Maintain a personal "Mistakes Logbook" to revise weak concepts.',
    recommendedBooks: ['Concepts of Physics by Dr. H.C. Verma', 'University Chemistry by Bruce Mahan', 'Play with Graphs by Amit M. Agarwal'],
    averageStudyHours: 7,
    criticalThinkingRating: 9.5,
    practicalExposureRating: 8.0
  },
  science_pcb: {
    themeColor: {
      primary: 'text-emerald-600',
      gradient: 'from-emerald-600 to-teal-950',
      text: 'text-emerald-700',
      bg: 'bg-emerald-50/50',
      border: 'border-emerald-100',
      accent: 'bg-emerald-600',
      glow: 'shadow-emerald-100'
    },
    class11Roadmap: {
      title: 'Class 11: Biological Taxonomy & Organic Chemistry',
      topics: [
        'Biology: Diversity in Living World, Plant & Animal Anatomy, Cell Structure & Division, Human Physiology.',
        'Physics: Physical World, Units, Laws of Motion, Kinetic Theory, Thermodynamics.',
        'Chemistry: Classification of Elements, Thermodynamics, Hydrocarbons, Environmental Chemistry.'
      ],
      focus: 'Understanding living structures through diagrams and complex biological terminologies. Establishing deep chemical bond foundations.'
    },
    class12Roadmap: {
      title: 'Class 12: Genetics, Ecology & Applied Bio-Tech',
      topics: [
        'Biology: Human Reproduction, Genetics & Evolution, Biology in Human Welfare, Biotechnology, Ecology.',
        'Physics: Electrostatics, Electromagnetic Induction, Optics, Atoms & Nuclei.',
        'Chemistry: Solid State, Electrochemistry, Biomolecules, Polymers, Organic synthesis.'
      ],
      focus: 'Perfecting detailed biological illustrations, step-by-step cycle diagrams, and chemistry reaction mechanisms for clinical medical prep.'
    },
    exams: [
      {
        name: 'NEET-UG',
        fullName: 'National Eligibility cum Entrance Test',
        difficulty: 'Very High',
        prepTime: '2 Years with extensive test prep',
        description: 'The sole national competitive exam for admission into MBBS, BDS, AYUSH, and veterinary programs in India. Features high competition with over 2 million annual applicants.',
        eligibility: 'Pass in 12th Board with Physics, Chemistry & Biology; Minimum 17 years of age.'
      },
      {
        name: 'ICAR AIEEA',
        fullName: 'Indian Council of Agricultural Research Entrance Exam',
        difficulty: 'High',
        prepTime: '1 - 2 Years',
        description: 'National level admission test for prestigious undergraduate degrees in agriculture, horticulture, forestry, and allied food tech sciences.',
        eligibility: 'Pass in 12th with PCB / PCMB.'
      }
    ],
    suitabilityQuestions: [
      'Do you have a deep interest in botany, zoology, ecosystems, and human anatomy?',
      'Can you retain large volumes of scientific classifications, medical names, and complex taxonomies?',
      'Are you patient enough to undergo a lengthy educational path (5-10 years) to practice medicine?',
      'Do you enjoy lab experiments, dissecting specimens, and studying micro-structures?',
      'Do you have strong empathy and a desire to work in crucial healthcare and life saving environments?'
    ],
    dayInTheLife: 'Your schedule features high-density reading of biology manuals, sketching cell cycles, conducting laboratory chemistry titrations, observing bio-specimens under microscopes, and memorizing comprehensive biological terminology.',
    studyStrategy: 'Utilize spaced repetition and mnemonic devices to memorize vast taxonomies and classifications. Focus heavily on NCERT textbooks as they constitute the core of medical entrance exams. Draw diagrams repeatedly to memorize pathways.',
    recommendedBooks: ['NCERT Biology Class XI & XII (The Bible for NEET)', 'Trueman’s Objective Biology', 'Physical Chemistry by O.P. Tandon'],
    averageStudyHours: 8,
    criticalThinkingRating: 8.5,
    practicalExposureRating: 9.0
  },
  commerce: {
    themeColor: {
      primary: 'text-amber-600',
      gradient: 'from-amber-500 to-yellow-950',
      text: 'text-amber-700',
      bg: 'bg-amber-50/50',
      border: 'border-amber-100',
      accent: 'bg-amber-500',
      glow: 'shadow-amber-100'
    },
    class11Roadmap: {
      title: 'Class 11: Introduction to Financial Registers',
      topics: [
        'Accountancy: Double Entry System, Journal, Ledger, Trial Balance, Depreciation, Bank Reconciliation.',
        'Business Studies: Nature of Business, Private & Public Enterprises, Emerging Modes of Trade, Social Responsibility.',
        'Economics: Microeconomics (Consumer Behavior, Demand & Supply), Statistics for Economics.'
      ],
      focus: 'Understanding the literal mechanics of monetary ledger keeping, ledger balancing, and economic laws of human consumption.'
    },
    class12Roadmap: {
      title: 'Class 12: Advanced Corporate Accounts & Policy',
      topics: [
        'Accountancy: Partnership Accounts, Company Share Capital & Debentures, Financial Statement Analysis.',
        'Business Studies: Principles of Management, Financial Markets, Marketing, Consumer Protection.',
        'Economics: Macroeconomics (National Income, Government Budget, Foreign Exchange), Development.'
      ],
      focus: 'Developing deep strategic insights on corporate balance sheets, marketing budgets, and international economic metrics.'
    },
    exams: [
      {
        name: 'CA Foundation',
        fullName: 'Chartered Accountancy Foundation Exam',
        difficulty: 'High',
        prepTime: '6 - 9 Months post-12th',
        description: 'First gateway examination to become a certified Chartered Accountant. Covers Principles of Accounting, Business Laws, Logical Reasoning, and Commercial Mathematics.',
        eligibility: 'Registered with ICAI and appeared in Class 12 Boards.'
      },
      {
        name: 'IPMAT',
        fullName: 'Integrated Program in Management Aptitude Test',
        difficulty: 'High',
        prepTime: '1 Year',
        description: 'Highly competitive exam conducted by IIM Indore and IIM Rohtak for direct entry to their integrated 5-Year BBA+MBA program straight after 12th.',
        eligibility: 'Minimum 60% in Class 10 and 12.'
      },
      {
        name: 'CUET Commerce',
        fullName: 'Common University Entrance Test (Commerce Domain)',
        difficulty: 'Moderate',
        prepTime: '6 Months',
        description: 'National level exam for admission to undergraduate programs like B.Com (Hons) in premier universities like Delhi University (SRCC, LSR, Hindu College).',
        eligibility: 'Pass in 12th Board.'
      }
    ],
    suitabilityQuestions: [
      'Do you find finance, corporate news, stock markets, and entrepreneurship fascinating?',
      'Are you comfortable working with statistical tables, percentage margins, and basic algebra?',
      'Do you enjoy analyzing how large businesses earn revenue, market products, and structure investments?',
      'Do you have good organizational, administrative, and strategic planning skills?',
      'Would you like a professional career in banking, corporate management, auditing, or stock analytics?'
    ],
    dayInTheLife: 'A standard day consists of ledger posting, auditing mock corporate balance sheets, discussing economic indicators (like inflation or trade tariffs), analyzing business case studies, and practicing strategic business writing.',
    studyStrategy: 'Never memorize accountancy entries; instead, focus strictly on the "Rules of Debit and Credit" logic. Stay updated with current corporate events, mergers, budget speeches, and stock market trends to gain practical context.',
    recommendedBooks: ['Double Entry Bookkeeping by T.S. Grewal', 'Indian Economic Development by Sandeep Garg', 'Business Studies by Poonam Gandhi'],
    averageStudyHours: 5,
    criticalThinkingRating: 8.0,
    practicalExposureRating: 8.5
  },
  humanities: {
    themeColor: {
      primary: 'text-rose-600',
      gradient: 'from-rose-500 to-pink-950',
      text: 'text-rose-700',
      bg: 'bg-rose-50/50',
      border: 'border-rose-100',
      accent: 'bg-rose-500',
      glow: 'shadow-rose-100'
    },
    class11Roadmap: {
      title: 'Class 11: Human Culture & Societal Governance',
      topics: [
        'History: Themes in World History, Early Societies, Nomadic Empires, Changing Traditions.',
        'Political Science: Indian Constitution at Work, Political Theory (Freedom, Equality, Justice).',
        'Geography: Fundamentals of Physical Geography, India Physical Environment.'
      ],
      focus: 'Fostering deep descriptive analysis, reading extensive texts, and learning to write structured arguments and descriptive briefs.'
    },
    class12Roadmap: {
      title: 'Class 12: Modern Civilizations & Human Minds',
      topics: [
        'History: Themes in Indian History (Ancient, Medieval, and Modern eras).',
        'Political Science: Contemporary World Politics, Politics in India since Independence.',
        'Psychology/Sociology: Human Strengths, Psychological Disorders, Therapeutic Approaches, Social Institutions.'
      ],
      focus: 'Drafting sophisticated essays, mastering mapping/geographical surveys, and constructing balanced political or psychological evaluations.'
    },
    exams: [
      {
        name: 'CLAT',
        fullName: 'Common Law Admission Test',
        difficulty: 'High',
        prepTime: '1 Year',
        description: 'National level entrance exam for admission into 5-year integrated law programs (BA LLB) across 24 National Law Universities (NLUs) in India. Emphasizes comprehension speed and legal logic.',
        eligibility: 'Pass in 12th Board with minimum 45% marks.'
      },
      {
        name: 'CUET Humanities',
        fullName: 'Common University Entrance Test (Arts Domain)',
        difficulty: 'Moderate',
        prepTime: '6 Months',
        description: 'Entrance for premium BA Honors courses (Pol Science, History, Economics, Psychology, English) in elite institutions like JNU, Delhi University, and BHU.',
        eligibility: 'Pass in 12th Board.'
      },
      {
        name: 'NID DAT',
        fullName: 'National Institute of Design - Design Aptitude Test',
        difficulty: 'High',
        prepTime: '1 Year (Portfolio + Sketching)',
        description: 'Elite entrance exam for creative minds aiming for Bachelor of Design (B.Des) at premier NIDs. Tests spatial ability, visualization, drawing, and color theory.',
        eligibility: 'Pass in 12th in any stream.'
      }
    ],
    suitabilityQuestions: [
      'Are you passionate about reading literature, analyzing global histories, and public speaking?',
      'Do you enjoy debating public policies, human rights, laws, and political structures?',
      'Are you fascinated by human psychology, counseling, societal patterns, or creative writing?',
      'Do you prefer creative and qualitative thinking over rigid mathematical derivations?',
      'Do you wish to build a career in law, public administration, international relations, design, or journalism?'
    ],
    dayInTheLife: 'You spend your time reviewing historical maps, reading socio-political critique papers, participating in mock debates, sketching creative portfolios, compiling psychological case reports, and drafting research essays.',
    studyStrategy: 'Avoid rote-learning history dates; instead, understand history as a connected chronological timeline of cause-and-effect. Build high speed reading comprehension skills, which are pivotal for both Law (CLAT) and Liberal Arts entry exams.',
    recommendedBooks: ['Indian Constitution at Work (NCERT Class XI)', 'Themes in Indian History (Class XII)', 'Introduction to Psychology (Morgan & King)'],
    averageStudyHours: 4,
    criticalThinkingRating: 9.0,
    practicalExposureRating: 7.5
  },
  vocational: {
    themeColor: {
      primary: 'text-purple-600',
      gradient: 'from-purple-600 to-violet-950',
      text: 'text-purple-700',
      bg: 'bg-purple-50/50',
      border: 'border-purple-100',
      accent: 'bg-purple-600',
      glow: 'shadow-purple-100'
    },
    class11Roadmap: {
      title: 'Year 1: Core Trade Theory & Safety Foundations',
      topics: [
        'Trade Basics: Core mechanics, electrical, digital media, or hospitality principles.',
        'Workshop Tools: Hands-on instruction in machine tools, coding IDEs, design software, or kitchen labs.',
        'General Skills: Functional English, Professional Communication, Business Ethics, IT Essentials.'
      ],
      focus: 'Safety procedures, basic diagnostic troubleshooting, and understanding industry standard tools under guided mentorship.'
    },
    class12Roadmap: {
      title: 'Year 2 & 3: Specialized Internships & Business Ventures',
      topics: [
        'Advanced Trade: Specializations, diagnostic systems, web apps, marketing plans, or gourmet food production.',
        'Live Projects: Working on actual client requirements, machinery servicing, or professional photography.',
        'Entrepreneurship: Basic business licensing, bookkeeping, digital outreach, and customer service.'
      ],
      focus: 'Active on-the-job internships, portfolio completion, and trade certification tests to ensure direct employment.'
    },
    exams: [
      {
        name: 'PolyCET',
        fullName: 'Polytechnic Common Entrance Test',
        difficulty: 'Moderate',
        prepTime: '3 - 6 Months',
        description: 'State-level entrance exams for 3-year engineering diploma courses (Mechanical, Electrical, Civil, CS) offering an direct alternative to academic high school.',
        eligibility: 'Pass in 10th grade (SSC) with math and science.'
      },
      {
        name: 'ITI All India Trade Test (AITT)',
        fullName: 'AITT (ITI Certification)',
        difficulty: 'Balanced',
        prepTime: '1 - 2 Years Coursework',
        description: 'Practical certification administered by NCVT (National Council for Vocational Training) that certifies highly skilled electrical, electronics, and precision machine mechanics.',
        eligibility: 'Pass in 10th grade.'
      }
    ],
    suitabilityQuestions: [
      'Do you prefer physical hands-on work, repairing things, or practical computer coding over textbook theory?',
      'Do you wish to enter the workforce early (within 1 to 3 years) instead of studying for years in college?',
      'Are you interested in specialized physical skills like welding, electrical repairs, web designing, culinary arts, or photography?',
      'Do you enjoy workshops, industrial labs, and building physical objects?',
      'Do you want to start a skilled service business or technical contracting company early?'
    ],
    dayInTheLife: 'A hands-on day consisting of servicing mechanical engine systems, building functional responsive website pages, practicing pastry baking in culinary labs, troubleshooting circuits, and presenting working models to mentors.',
    studyStrategy: 'Focus 80% of your energy on practical lab workshops and active tool mastery. Document your project milestones to compile a visual professional portfolio, which is far more powerful than a simple theoretical report card.',
    recommendedBooks: ['Basic Electronics by Bernard Grob', 'Professional Baking by Wayne Gisslen', 'HTML & CSS Design by Jon Duckett'],
    averageStudyHours: 3,
    criticalThinkingRating: 7.5,
    practicalExposureRating: 10.0
  }
};

const STREAM_CLASSIFICATIONS: Record<string, { id: string; name: string; icon: string; description: string }[]> = {
  science_pcm: [
    { 
      id: 'technical', 
      name: 'Technology & Engineering', 
      icon: '💻',
      description: 'Power the digital frontier with core computer programming, machine learning research, data structures, and software architectures.'
    },
    { 
      id: 'creative', 
      name: 'Architecture & Design', 
      icon: '🎨',
      description: 'Solve structural aesthetics by designing smart residential complexes, urban environments, or developing immersive 3D simulation engines.'
    },
    { 
      id: 'defence', 
      name: 'Defence & Aerospace', 
      icon: '⚔️',
      description: 'Innovate ballistics, weapon defense grids, and software encryption inside elite national entities like DRDO and defense units.'
    },
    { 
      id: 'government', 
      name: 'Government Infrastructure', 
      icon: '🏛️',
      description: 'Command critical engineering and technical roles in state departments like railways, urban infrastructure, and electricity boards.'
    },
    { 
      id: 'business', 
      name: 'Business & Quantitative Finance', 
      icon: '📊',
      description: 'Apply rigorous calculus and statistical modeling to evaluate stock options, optimize supply chains, or manage enterprise products.'
    }
  ],
  science_pcb: [
    { 
      id: 'social', 
      name: 'Medicine, Surgery & Healthcare', 
      icon: '🩺',
      description: 'Directly cure pain, perform surgical procedures, analyze behavioral psychology, or treat veterinary patients in clinical setups.'
    },
    { 
      id: 'technical', 
      name: 'Biotechnology & Genetics Research', 
      icon: '🧬',
      description: 'Engineer molecular structures, sequence genetics using CRISPR, or research vaccine/drug therapies in laboratory environments.'
    },
    { 
      id: 'defence', 
      name: 'Armed Forces Medical Corps', 
      icon: '⚔️',
      description: 'Serve as critical combat-front surgeons, trauma specialists, or aerospace medical advisors inside the armed forces.'
    },
    { 
      id: 'government', 
      name: 'Forest Services & Environment', 
      icon: '🏛️',
      description: 'Manage forest preserves, monitor soil/water quality indices, or execute national public health and vaccine campaigns.'
    },
    { 
      id: 'creative', 
      name: 'Medical Illustration & Design', 
      icon: '🎨',
      description: 'Combine fine arts and visual design with anatomy to publish textbooks, surgical guides, and VR health software.'
    },
    { 
      id: 'business', 
      name: 'Pharmaceutical Management', 
      icon: '💊',
      description: 'Oversee global pharmaceutical supply chains, direct life-science branding campaigns, and drive bio-tech commercialization.'
    }
  ],
  commerce: [
    { 
      id: 'business', 
      name: 'Corporate Finance, Management & CA', 
      icon: '📊',
      description: 'Navigate executive corporate boards, negotiate mergers, manage portfolios, audit books, or structure company finances.'
    },
    { 
      id: 'technical', 
      name: 'Actuarial Science & Risk Modeling', 
      icon: '💻',
      description: 'Model actuarial survivals, price risk parameters, and manage database queries to safeguard banking assets.'
    },
    { 
      id: 'government', 
      name: 'Treasury Taxation & Revenue Services', 
      icon: '🏛️',
      description: 'Audit state expenditure, direct treasury taxation frameworks, and combat financial frauds in tax departments.'
    },
    { 
      id: 'defence', 
      name: 'Military Finance & Accounts', 
      icon: '⚔️',
      description: 'Supervise procurement of weapon grids, audit army base accounting records, and streamline veteran pensions.'
    },
    { 
      id: 'creative', 
      name: 'Marketing & Brand Strategy', 
      icon: '🎨',
      description: 'Direct visually arresting advertising campaigns, plan brand placements, and analyze consumer psychology trends.'
    },
    { 
      id: 'social', 
      name: 'Social Microfinance & Co-operatives', 
      icon: '🤝',
      description: 'Direct development investments, support micro-lenders, or launch social cooperatives to support local businesses.'
    }
  ],
  humanities: [
    { 
      id: 'social', 
      name: 'Legal Services & Judicial Advocacy', 
      icon: '⚖️',
      description: 'Defend civil rights, consult corporations on legal liabilities, draft commercial contracts, or fight courtroom litigations.'
    },
    { 
      id: 'government', 
      name: 'Civil Services & Public Policy', 
      icon: '🏛️',
      description: 'Administer administrative districts, direct public policies, or represent national interests in global embassies.'
    },
    { 
      id: 'defence', 
      name: 'Geopolitical Intelligence & Defence Strategy', 
      icon: '⚔️',
      description: 'Brief national defense councils on geopolitical territorial risks, translate secret diplomatic archives, or decrypt foreign intelligence.'
    },
    { 
      id: 'creative', 
      name: 'Media, Journalism & Creative Arts', 
      icon: '🎨',
      description: 'Design friction-free digital screens, write news reporting scripts, or direct mass media visual programs.'
    },
    { 
      id: 'business', 
      name: 'Corporate PR & Communications', 
      icon: '📊',
      description: 'Coordinate corporate public relations, repair public brand crises, and manage executive communications.'
    }
  ],
  vocational: [
    { 
      id: 'technical', 
      name: 'IT Infrastructure & Systems Support', 
      icon: '💻',
      description: 'Configure server architectures, wire network relays, troubleshoot packet losses, or write functional web codes.'
    },
    { 
      id: 'defence', 
      name: 'Military Equipment Repair & Maintenance', 
      icon: '⚔️',
      description: 'Repair tactical mechanical gear, armored vehicle engines, and weapon setups on military base stations.'
    },
    { 
      id: 'creative', 
      name: 'Culinary Arts & Event Design', 
      icon: '👩‍🍳',
      description: 'Direct fine-dining kitchens, sculpt digital animation models, render movie effects, or coordinate events.'
    },
    { 
      id: 'business', 
      name: 'Hospitality & Franchise Operations', 
      icon: '🏨',
      description: 'Coordinate luxury hotel accommodations, schedule guest relations, or run regional retail franchise stores.'
    },
    { 
      id: 'social', 
      name: 'Sports Coaching & Physical Wellness', 
      icon: '💪',
      description: 'Manage physical sports teams, correction routines, strength trainings, or wellness programs.'
    },
    { 
      id: 'government', 
      name: 'Municipal & Utility Engineering', 
      icon: '🏛️',
      description: 'Deploy as senior municipal technicians maintaining state electrical lines, transit signals, or water treatment hubs.'
    }
  ]
};

export default function StreamExplorer({ 
  currency, 
  onViewCareer,
  selectedStreamId: propSelectedStreamId,
  setSelectedStreamId: propSetSelectedStreamId
}: StreamExplorerProps) {
  const [localSelectedStreamId, localSetSelectedStreamId] = useState<string>('science_pcm');
  const [activeSubTab, setActiveSubTab] = useState<string>('technical');
  
  // States for suitability checker
  const [userAnswers, setUserAnswers] = useState<Record<string, boolean>>({});

  const selectedStreamId = propSelectedStreamId !== undefined ? propSelectedStreamId : localSelectedStreamId;
  const setSelectedStreamId = propSetSelectedStreamId !== undefined ? propSetSelectedStreamId : localSetSelectedStreamId;

  const selectedStream = streams.find(s => s.id === selectedStreamId) || streams[0];
  const deepPageInfo = STREAM_DEEP_PAGES[selectedStream.id] || STREAM_DEEP_PAGES.science_pcm;

  useEffect(() => {
    const list = STREAM_CLASSIFICATIONS[selectedStreamId] || [];
    if (list.length > 0) {
      const hasTab = list.some(t => t.id === activeSubTab);
      if (!hasTab) {
        setActiveSubTab(list[0].id);
      }
    }
  }, [selectedStreamId]);

  // Filter careers associated with the active stream
  const associatedCareers = careers.filter(c => c.streamId === selectedStreamId);

  // Map icon component based on stream ID
  const getStreamIcon = (id: string, className: string = "h-5 w-5") => {
    switch (id) {
      case 'science_pcm':
        return <Binary className={className} />;
      case 'science_pcb':
        return <Dna className={className} />;
      case 'commerce':
        return <CircleDollarSign className={className} />;
      case 'humanities':
        return <Palette className={className} />;
      case 'vocational':
        return <Wrench className={className} />;
      default:
        return <BookOpen className={className} />;
    }
  };

  const handleAnswerToggle = (questionIdx: number) => {
    const key = `${selectedStream.id}-${questionIdx}`;
    setUserAnswers(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate matching score for current stream
  const getMatchingScore = () => {
    let score = 0;
    const questions = deepPageInfo.suitabilityQuestions;
    questions.forEach((_, idx) => {
      const key = `${selectedStream.id}-${idx}`;
      if (userAnswers[key]) {
        score += 1;
      }
    });
    return Math.round((score / questions.length) * 100);
  };

  const getDifficultyBadge = (difficulty: 'High' | 'Medium' | 'Easy') => {
    switch (difficulty) {
      case 'High':
        return (
          <span className="inline-flex items-center rounded-md bg-rose-50 px-2.5 py-1 text-2xs font-bold text-rose-700 ring-1 ring-inset ring-rose-600/10">
            Rigor: High (Academic Focus)
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-1 text-2xs font-bold text-amber-800 ring-1 ring-inset ring-amber-600/10">
            Rigor: Medium (Balanced theory)
          </span>
        );
      case 'Easy':
        return (
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-2xs font-bold text-emerald-700 ring-1 ring-inset ring-emerald-600/10">
            Rigor: Practical / Hands-on
          </span>
        );
    }
  };

  return (
    <div className="space-y-12 py-4" id="stream-explorer-container">
      {/* Intro Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-xs font-bold text-indigo-700">
          <GraduationCap className="h-3.5 w-3.5" />
          <span>Interactive Stream Hub</span>
        </div>
        <h1 className="font-display text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          Comprehensive Stream Catalog
        </h1>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Choose a stream card from the top bar to visit its dedicated page. Each page contains exhaustive curricula, entrance exam lists, timelines, compatibility testers, and pros/cons.
        </p>
      </div>

      {/* Primary Dynamic Dedicated Stream Page */}
      <motion.div 
        key={selectedStream.id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" 
        id={`stream-dedicated-page-${selectedStream.id}`}
      >
        {/* Full-Width Massive Themed Interactive Page */}
        <div className="lg:col-span-12 space-y-8">
          
          {/* Majestic Hero Banner Custom Built for this Stream */}
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${deepPageInfo.themeColor.gradient} text-white p-8 sm:p-10 shadow-lg ${deepPageInfo.themeColor.glow}`}>
            {/* Visual Decorative Overlay Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-xs font-bold tracking-wider uppercase backdrop-blur-sm">
                  Dedicated Resource Page
                </span>
                <div className="flex items-center gap-2 text-white/90">
                  <Clock className="h-4 w-4" />
                  <span className="text-xs font-bold">{selectedStream.durationText}</span>
                </div>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 border border-white/25 text-white backdrop-blur-md shadow-md">
                    {getStreamIcon(selectedStream.id, "h-7 w-7")}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl sm:text-4.5xl font-black tracking-tight leading-none text-white">
                      {selectedStream.fullName}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-white/80 uppercase tracking-wider mt-1.5">
                      Stream Pathway: {selectedStream.name}
                    </p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-white/90 font-medium italic border-l-4 border-white/30 pl-4 py-1 leading-relaxed">
                  "{selectedStream.tagline}"
                </p>
              </div>

              {/* Core quick summary */}
              <div className="pt-4 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="space-y-1 bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-xs">
                  <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Academic Rigor</span>
                  <div className="text-xs font-extrabold flex items-center gap-1.5 mt-0.5">
                    <Activity className="h-3.5 w-3.5" />
                    <span>{selectedStream.difficulty}</span>
                  </div>
                </div>
                <div className="space-y-1 bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-xs">
                  <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Weekly Study Suggestion</span>
                  <div className="text-xs font-extrabold flex items-center gap-1.5 mt-0.5">
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    <span>{deepPageInfo.averageStudyHours * 5} hrs total</span>
                  </div>
                </div>
                <div className="space-y-1 bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-xs">
                  <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Critical Logic Score</span>
                  <div className="text-xs font-extrabold flex items-center gap-1.5 mt-0.5">
                    <Brain className="h-3.5 w-3.5" />
                    <span>{deepPageInfo.criticalThinkingRating * 10}%</span>
                  </div>
                </div>
                <div className="space-y-1 bg-white/5 border border-white/10 rounded-2xl p-3.5 backdrop-blur-xs">
                  <span className="text-[10px] uppercase font-bold text-white/60 tracking-wider">Practical Fieldwork</span>
                  <div className="text-xs font-extrabold flex items-center gap-1.5 mt-0.5">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>{deepPageInfo.practicalExposureRating * 10}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Who is this Path For & Core Outcomes */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-3xl p-6 sm:p-8 space-y-6" id="stream-suitability-achievements">
            <div className="border-b border-slate-150 pb-4">
              <h3 className="font-display text-lg font-black text-slate-950 flex items-center gap-2">
                <Target className="h-5 w-5 text-indigo-600" />
                <span>Who is this Path for & What does it help you achieve?</span>
              </h3>
              <p className="text-2xs text-slate-500 mt-1">
                Explore student profiles, critical alignments, and the long-term career outcomes of this academic decision.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Target Students */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold uppercase text-indigo-700 tracking-wider flex items-center gap-1.5 bg-indigo-50 px-3 py-1.5 rounded-lg w-fit">
                  <UserCheck className="h-3.5 w-3.5" /> Best Suited For
                </h4>
                <div className="space-y-3">
                  {selectedStream.suitableFor.map((item, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-2xs font-bold mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs font-semibold text-slate-700 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Path Achievement */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold uppercase text-emerald-800 tracking-wider flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
                  <GraduationCap className="h-3.5 w-3.5 text-emerald-700" /> What You Achieve
                </h4>
                <div className="space-y-3.5">
                  <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                    {selectedStream.description}
                  </p>
                  <div className="bg-white border border-slate-150 rounded-xl p-3.5 text-2xs font-semibold text-slate-600 leading-relaxed flex items-start gap-2">
                    <Sparkles className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>
                      Completing this pathway empowers you to command deep intellectual domains, unlock high-demand global job pipelines, and solve critical systemic problems.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Sector-Based Navigation (Sub-Tabs Selector) */}
          <div className="space-y-4" id="stream-inner-tabs-container">
            <div className="border-b border-slate-200 pb-2">
              <h3 className="font-display text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
                <Compass className="h-5 w-5 text-indigo-600" />
                <span>Sector-Wise Career Pathways & Roadmaps</span>
              </h3>
              <p className="text-2xs text-slate-500 mt-1">
                Explore how the <strong>{selectedStream.name}</strong> stream branches out into different industry sectors. Choose a classification tab to view tailored career pathways, roadmaps, entrance exams, and suitability tests.
              </p>
            </div>

            <div className="flex overflow-x-auto no-scrollbar border border-slate-200 pb-px gap-1 bg-slate-100 p-1.5 rounded-2xl" id="stream-inner-tabs">
              {(STREAM_CLASSIFICATIONS[selectedStream.id] || []).map((classification) => (
                <button
                  key={classification.id}
                  id={`inner-tab-btn-${classification.id}`}
                  onClick={() => setActiveSubTab(classification.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-bold tracking-tight shrink-0 transition-all cursor-pointer ${
                    activeSubTab === classification.id
                      ? 'bg-white text-indigo-750 shadow-sm border border-slate-200/40 font-black'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/50'
                  }`}
                >
                  <span className="text-sm">{classification.icon}</span>
                  <span>{classification.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Selected Classification Content Area */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs" id="inner-tab-content">
            <AnimatePresence mode="wait">
              {(() => {
                const currentList = STREAM_CLASSIFICATIONS[selectedStream.id] || [];
                const activeClassification = currentList.find(c => c.id === activeSubTab) || currentList[0];
                if (!activeClassification) return null;

                const sectorCareers = associatedCareers.filter(c => c.classification === activeClassification.id);

                return (
                  <motion.div
                    key={activeClassification.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-8"
                    id={`classification-panel-${activeClassification.id}`}
                  >
                    {/* Sector Info Banner */}
                    <div className="bg-gradient-to-r from-slate-50 to-indigo-50/30 border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-3 relative overflow-hidden">
                      <div className="absolute right-6 top-6 text-7xl opacity-10 font-black pointer-events-none select-none">
                        {activeClassification.icon}
                      </div>
                      
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 border border-indigo-100 text-lg shadow-2xs">
                          {activeClassification.icon}
                        </span>
                        <span className="text-3xs uppercase tracking-wider text-indigo-600 font-extrabold bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-md">
                          {selectedStream.fullName} Sector
                        </span>
                      </div>

                      <h3 className="font-display text-lg sm:text-xl font-black text-slate-900 leading-tight">
                        {activeClassification.name} Pathway
                      </h3>
                      
                      <p className="text-2xs sm:text-xs text-slate-600 leading-relaxed max-w-3xl font-semibold">
                        {activeClassification.description}
                      </p>
                    </div>

                    {/* Two-Column Utility: Sector Matchmaker Scorecard & Prep Roadmaps */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      {/* Suitability Scorecard Box (Left Column) */}
                      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 space-y-6 shadow-2xs">
                        <div>
                          <h4 className="font-display font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                            <UserCheck className="h-4 w-4 text-indigo-600" />
                            <span>Sector Compatibility Matchmaker</span>
                          </h4>
                          <p className="text-[10px] uppercase font-bold text-slate-400 mt-1">
                            Test your personal aptitude for this sector
                          </p>
                        </div>

                        {/* Interactive Questions List */}
                        <div className="space-y-3">
                          {deepPageInfo.suitabilityQuestions.map((question, idx) => {
                            const answerKey = `${selectedStream.id}-${idx}`;
                            const isChecked = !!userAnswers[answerKey];
                            return (
                              <div 
                                key={idx}
                                onClick={() => handleAnswerToggle(idx)}
                                className={`flex items-start gap-3 p-3 rounded-2xl border transition-all cursor-pointer ${
                                  isChecked 
                                    ? 'bg-indigo-50/40 border-indigo-200' 
                                    : 'bg-slate-50/50 border-slate-150 hover:bg-slate-50'
                                }`}
                              >
                                <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border mt-0.5 transition-all ${
                                  isChecked 
                                    ? 'bg-indigo-600 border-indigo-600 text-white' 
                                    : 'border-slate-300 bg-white'
                                }`}>
                                  {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                                </div>
                                <span className="text-[11px] font-bold text-slate-700 leading-normal select-none">
                                  {question}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Interactive Dial Gauge / Circular Scorecard */}
                        <div className="pt-4 border-t border-slate-150 flex items-center justify-between gap-4">
                          <div className="space-y-1">
                            <span className="text-[8px] uppercase tracking-wider text-slate-400 block font-black">Compatibility Rating</span>
                            <span className="text-xs font-black text-slate-850 leading-none">
                              {getMatchingScore() >= 70 ? '🔥 High Alignment' : getMatchingScore() >= 40 ? '⚖️ Moderate Match' : '🔍 Exploration Advised'}
                            </span>
                          </div>
                          
                          <div className="relative flex items-center justify-center">
                            <svg className="w-16 h-16 transform -rotate-90">
                              <circle cx="32" cy="32" r="26" className="text-slate-100 stroke-current" strokeWidth="6" fill="transparent" />
                              <circle cx="32" cy="32" r="26" className="text-indigo-600 stroke-current transition-all duration-300" strokeWidth="6" strokeDasharray="163.3" strokeDashoffset={163.3 - (163.3 * getMatchingScore()) / 100} fill="transparent" strokeLinecap="round" />
                            </svg>
                            <span className="absolute font-display font-black text-xs text-slate-800">
                              {getMatchingScore()}%
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Academic Roadmaps & Targeted Exams (Right Column) */}
                      <div className="lg:col-span-7 space-y-6">
                        {/* High School Academic Milestones */}
                        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 space-y-4">
                          <h4 className="font-display font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                            <Layers className="h-4 w-4 text-emerald-600" />
                            <span>Academic Milestones & High School Syllabus</span>
                          </h4>

                          <div className="space-y-3">
                            <div className="border-l-2 border-slate-200 pl-4 space-y-1">
                              <span className="text-[9px] font-extrabold uppercase tracking-wide text-slate-400 block">Class 11 Focus</span>
                              <span className="text-xs font-bold text-slate-850 leading-snug block">{deepPageInfo.class11Roadmap.title}</span>
                              <span className="text-[11px] text-slate-600 font-semibold block leading-normal">{deepPageInfo.class11Roadmap.topics.join(', ')}</span>
                            </div>

                            <div className="border-l-2 border-slate-200 pl-4 space-y-1">
                              <span className="text-[9px] font-extrabold uppercase tracking-wide text-slate-400 block">Class 12 Focus</span>
                              <span className="text-xs font-bold text-slate-850 leading-snug block">{deepPageInfo.class12Roadmap.title}</span>
                              <span className="text-[11px] text-slate-600 font-semibold block leading-normal">{deepPageInfo.class12Roadmap.topics.join(', ')}</span>
                            </div>
                          </div>
                        </div>

                        {/* Targeted Entrance Examinations / Gateways */}
                        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xs">
                          <div className="flex items-center justify-between">
                            <h4 className="font-display font-extrabold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                              <Award className="h-4 w-4 text-amber-500" />
                              <span>Target Entrance Exams & Gateways</span>
                            </h4>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {deepPageInfo.exams.map((exam, idx) => (
                              <div key={idx} className="bg-slate-50 hover:bg-indigo-50/30 p-4 rounded-2xl border border-slate-200 space-y-1.5 transition-all">
                                <div className="flex items-center justify-between">
                                  <span className="font-display font-black text-xs text-slate-900">{exam.name}</span>
                                  <span className="text-[8px] font-black px-1.5 py-0.5 rounded-full bg-white border border-slate-200">
                                    Rigor: {exam.difficulty}
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-400 font-bold block truncate leading-none">{exam.fullName}</span>
                                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                                  {exam.description}
                                </p>
                                <div className="pt-2 border-t border-slate-200/50 flex items-center justify-between text-[9px] font-bold text-slate-500">
                                  <span>Prep Time: {exam.prepTime}</span>
                                  <span className="text-indigo-650">Info &rarr;</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sector Careers Header */}
                    <div className="pt-4 border-t border-slate-200 space-y-1">
                      <h4 className="font-display text-sm sm:text-base font-black text-slate-900 tracking-tight">
                        Strategic Careers in {activeClassification.name}
                      </h4>
                      <p className="text-2xs sm:text-xs text-slate-500 leading-relaxed font-semibold">
                        Below are the highly vetted corporate, government, and creative career paths stemming from {selectedStream.fullName} specializing in {activeClassification.name}. Click on any path to view its extensive timeline and educational criteria.
                      </p>
                    </div>

                    {/* Careers Grid */}
                    {sectorCareers.length === 0 ? (
                      <div className="text-center p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                        <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                        <p className="text-xs font-bold text-slate-650">No careers classified under this sector for {selectedStream.name} currently.</p>
                        <p className="text-2xs text-slate-400 mt-1">Please explore other classifications in the tabs above.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {sectorCareers.map((career) => {
                          const salaryRangeStr = `${formatSalary(career.salaryInsights.entry, currency)} - ${formatSalary(career.salaryInsights.senior, currency)}`;
                          const extraDetails = getDetailedCareerInfo(career.id, career.streamId, career.title);
                          return (
                            <div
                              key={career.id}
                              id={`sector-career-card-${career.id}`}
                              onClick={() => onViewCareer(career.id)}
                              className="group cursor-pointer bg-white border border-slate-200 rounded-2xl p-5 hover:border-indigo-500 hover:shadow-md transition-all flex flex-col justify-between"
                            >
                              <div className="space-y-3">
                                {/* Career Title & Badges */}
                                <div className="flex items-start justify-between gap-2">
                                  <div className="space-y-1">
                                    <h5 className="font-display font-bold text-sm text-slate-900 group-hover:text-indigo-700 transition-colors line-clamp-1">
                                      {career.title}
                                    </h5>
                                    <span className="inline-flex items-center rounded-md bg-indigo-50 text-[9px] font-bold text-indigo-700 px-2 py-0.5 border border-indigo-100">
                                      {career.demandLevel} Demand
                                    </span>
                                  </div>
                                  <span className="text-[9px] font-bold text-slate-500 shrink-0 bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg font-mono">
                                    ⏱️ {career.durationYears}
                                  </span>
                                </div>

                                {/* Description */}
                                <p className="text-2xs text-slate-500 font-medium leading-relaxed line-clamp-2">
                                  {career.shortDescription}
                                </p>

                                {/* Salary Range */}
                                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-xl border border-slate-100 mt-2">
                                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">Salary Potential</span>
                                  <span className="text-xs font-black text-indigo-600">{salaryRangeStr}</span>
                                </div>
                              </div>

                              {/* Action CTA Button */}
                              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-3xs font-bold text-indigo-600 group-hover:text-indigo-800 transition-all">
                                <span>Explore Roadmap & Resources</span>
                                <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>

        {/* End of Full-Width Interactive Page */}
      </motion.div>
    </div>
  );
}
