export interface ExamMockQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExamPatternItem {
  sections: string;
  duration: string;
  totalMarks: number;
  markingScheme: string;
  format: string;
}

export interface PrepTimelineMilestone {
  phase: string;
  monthsLeft: string;
  focusArea: string;
  checklist: string[];
}

export interface PastYearPaper {
  year: number;
  paperName: string;
  downloadLink: string;
  questionCount: number;
}

export interface CollegeAcceptance {
  collegeName: string;
  cutoffScore: string;
  seatsOffered: string;
  ranking: string;
}

export interface CutoffItem {
  category: string;
  score: string;
  year: string;
}

export interface ExamFAQ {
  question: string;
  answer: string;
}

export interface ExamNotification {
  id: string;
  title: string;
  date: string;
  type: 'info' | 'warning' | 'success';
  content: string;
}

export interface RecommendedBook {
  title: string;
  author: string;
  utility: string;
}

export interface EntranceExam {
  id: string;
  name: string;
  fullName: string;
  streamId: 'science_pcm' | 'science_pcb' | 'commerce' | 'humanities' | 'vocational' | 'any';
  conductedBy: string;
  eligibility: string;
  frequency: string;
  difficulty: 'Extreme' | 'High' | 'Moderate';
  registrationStatus: 'Open' | 'Closed' | 'Coming Soon';
  registrationDeadline: string;
  examDate: string;
  syllabusOverview: string;
  subjects: string[];
  preparationTips: string[];
  resources: { name: string; type: 'Book' | 'Website' | 'Video Course'; link: string }[];
  recommendedBooks: RecommendedBook[];
  mockQuestions: ExamMockQuestion[];
  examPattern: ExamPatternItem;
  detailedSyllabus: { subject: string; chapters: string[] }[];
  timeline: PrepTimelineMilestone[];
  pastPapers: PastYearPaper[];
  acceptingColleges: CollegeAcceptance[];
  cutoffs: CutoffItem[];
  faqs: ExamFAQ[];
  notifications: ExamNotification[];
}

export const ENTRANCE_EXAMS: EntranceExam[] = [
  {
    id: 'jee',
    name: 'JEE Main & Advanced',
    fullName: 'Joint Entrance Examination',
    streamId: 'science_pcm',
    conductedBy: 'National Testing Agency (NTA) & IIT JAB',
    eligibility: 'Class 12 passed or appearing with Physics, Chemistry, Mathematics. Minimum 75% aggregate marks (65% for SC/ST) required for admission to NITs/IIITs/CFTIs.',
    frequency: 'JEE Main: Twice a year (Jan & April) | JEE Advanced: Once a year (May/June)',
    difficulty: 'Extreme',
    registrationStatus: 'Open',
    registrationDeadline: '2026-11-20',
    examDate: '2026-01-24',
    syllabusOverview: 'Rigorous high school level Physics, Chemistry, and Mathematics focusing on conceptual depth, mathematical application, and quick problem solving.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    preparationTips: [
      'Focus deeply on mechanics, organic mechanisms, and calculus.',
      'Maintain an error logbook for tracking complex question workarounds.',
      'Solve previous 15 years papers to build quick pacing and high stamina.'
    ],
    resources: [
      { name: 'NTA JEE Practice Platform', type: 'Website', link: '#' },
      { name: 'Concepts of Physics by H.C. Verma', type: 'Book', link: '#' },
      { name: 'Organic Chemistry by Morrison & Boyd', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Concepts of Physics (Vol 1 & 2)', author: 'H.C. Verma', utility: 'Essential for conceptual clarity in Physics.' },
      { title: 'Cengage Maths Series', author: 'G. Tewani', utility: 'Best for advanced algebraic and calculus practice.' },
      { title: 'Modern Approach to Chemical Calculations', author: 'R.C. Mukherjee', utility: 'Excellent for Physical Chemistry numerics.' }
    ],
    mockQuestions: [
      {
        id: 'jee-q1',
        question: 'If z is a complex number such that |z| = 1, what is the maximum value of |z^3 - z + 2|?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'By using the triangle inequality: |z^3 - z + 2| <= |z|^3 + |z| + 2. Since |z| = 1, we get 1 + 1 + 2 = 4. This maximum value is attainable when z is in proper alignment on the unit circle.'
      },
      {
        id: 'jee-q2',
        question: 'A particle of mass m moves in a circular path of radius r with a constant speed v. If the radius is doubled while keeping kinetic energy constant, the centripetal force will:',
        options: ['Be halved', 'Double', 'Be quartered', 'Remain unchanged'],
        correctIndex: 0,
        explanation: 'Centripetal Force F = mv^2 / r. Since Kinetic Energy K = 1/2 mv^2 is constant, mv^2 is constant. Therefore, F is inversely proportional to r. If r is doubled, the centripetal force is halved.'
      }
    ],
    examPattern: {
      sections: 'Physics (30 questions), Chemistry (30 questions), Mathematics (30 questions)',
      duration: '3 Hours per Paper',
      totalMarks: 300,
      markingScheme: '+4 for Correct, -1 for Incorrect (MCQs); Numerical Value Questions have different rules.',
      format: 'Computer Based Test (CBT) with MCQ and Numerical Type questions.'
    },
    detailedSyllabus: [
      { subject: 'Physics', chapters: ['Mechanics & Kinematics', 'Thermodynamics & Kinetic Theory', 'Electrostatics & Current Electricity', 'Optics & Wave Motion', 'Modern Physics & Quantum Theory'] },
      { subject: 'Chemistry', chapters: ['Atomic Structure & Bonding', 'Chemical Thermodynamics & Equilibrium', 'Coordination Compounds', 'Organic Reaction Mechanisms', 'Biomolecules & Polymers'] },
      { subject: 'Mathematics', chapters: ['Complex Numbers & Quadratic Equations', 'Matrices & Determinants', 'Differential & Integral Calculus', 'Vector Algebra & 3D Geometry', 'Probability & Combinatorics'] }
    ],
    timeline: [
      { phase: 'Phase 1: Syllabus Mastery', monthsLeft: '12-6 Months', focusArea: 'Deep conceptual building, solving textbook derivations, and standard numericals.', checklist: ['Complete NCERT books', 'Make formulas short notes', 'Resolve doubts immediately'] },
      { phase: 'Phase 2: Rigorous Practice', monthsLeft: '5-2 Months', focusArea: 'Topic-wise tests, solving Cengage/HC Verma, and daily revision cycle.', checklist: ['Solve 50 MCQs daily', 'Give bi-weekly chapter tests', 'Review weak areas'] },
      { phase: 'Phase 3: Mock Testing & Speed', monthsLeft: 'Last Month', focusArea: 'Full length mock tests at exact exam timings (9 AM - 12 PM), formula flashcards.', checklist: ['Write 10 full mock papers', 'No new topic exploration', 'Revise mistake logbook'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'JEE Main 2025 January Shift 1', downloadLink: '#', questionCount: 90 },
      { year: 2024, paperName: 'JEE Advanced 2024 Paper 1 & 2', downloadLink: '#', questionCount: 108 },
      { year: 2023, paperName: 'JEE Main 2023 April Session Consolidated', downloadLink: '#', questionCount: 90 }
    ],
    acceptingColleges: [
      { collegeName: 'Indian Institutes of Technology (IITs)', cutoffScore: 'JEE Advanced Rank < 10000', seatsOffered: '17,385', ranking: 'Top Technical in India' },
      { collegeName: 'National Institutes of Technology (NITs)', cutoffScore: 'JEE Main Percentile > 98.5', seatsOffered: '23,954', ranking: 'Premier National Tech' },
      { collegeName: 'Indian Institutes of Information Technology (IIITs)', cutoffScore: 'JEE Main Percentile > 97.2', seatsOffered: '8,500', ranking: 'Specialized IT Institutions' }
    ],
    cutoffs: [
      { category: 'General (Common Rank List)', score: '93.23 Percentile', year: '2025' },
      { category: 'OBC-NCL', score: '78.10 Percentile', year: '2025' },
      { category: 'SC / ST', score: '52.40 / 39.15 Percentile', year: '2025' }
    ],
    faqs: [
      { question: 'What is the difference between JEE Main and Advanced?', answer: 'JEE Main is the qualifying exam for NITs, IIITs and GFTIs. The top 2.5 Lakh rankers of JEE Main are eligible to sit for JEE Advanced, which is the sole gateway to secure a seat in the prestigious IITs.' },
      { question: 'Is there a limit on the number of attempts?', answer: 'Yes. You can attempt JEE Main for 3 consecutive years starting from the year of passing Class 12. JEE Advanced can be attempted a maximum of 2 times in 2 consecutive years.' }
    ],
    notifications: [
      { id: 'jee-notif-1', title: 'JEE Main 2026 Session 1 Registration Commenced', date: '2025-11-01', type: 'success', content: 'Online applications are live on the official website. The deadline for form submission is November 20, 2025.' },
      { id: 'jee-notif-2', title: 'Admit Card Release Date Announced', date: '2026-01-15', type: 'info', content: 'NTA will release the admit cards for the January attempt on the official portal 3 days prior to the examination.' }
    ]
  },
  {
    id: 'neet',
    name: 'NEET-UG',
    fullName: 'National Eligibility cum Entrance Test',
    streamId: 'science_pcb',
    conductedBy: 'National Testing Agency (NTA)',
    eligibility: 'Class 12 Passed/Appearing with Physics, Chemistry, Biology/Biotechnology, and English as core subjects. Minimum 50% aggregate (40% for SC/ST/OBC) in PCB. Minimum age: 17 years.',
    frequency: 'Once a year (Usually first Sunday of May)',
    difficulty: 'Extreme',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-03-10',
    examDate: '2026-05-03',
    syllabusOverview: 'Highly detailed biological science covering Zoology and Botany alongside application-based secondary-level Physics and Inorganic/Organic Chemistry.',
    subjects: ['Biology (Botany & Zoology)', 'Chemistry', 'Physics'],
    preparationTips: [
      'NCERT is your Bible: study every single line, diagram, and table caption.',
      'Speed and accuracy are crucial - 180 questions must be answered in 200 minutes.',
      'Practice drawing-based questions and taxonomy classifications repeatedly.'
    ],
    resources: [
      { name: 'NTA NEET Mock Hub', type: 'Website', link: '#' },
      { name: 'NCERT Biology textbook Class XI & XII', type: 'Book', link: '#' },
      { name: 'MTG Objective NCERT at your Fingertips', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'NCERT Biology (Class 11 & 12)', author: 'NCERT', utility: 'Mandatory. Covers 90%+ of the Biology questions.' },
      { title: 'Physical Chemistry', author: 'O.P. Tandon', utility: 'Ideal for building physical chemistry concepts.' },
      { title: 'Objective Physics for NEET', author: 'D.C. Pandey', utility: 'Excellent for target practice and physics numeric builds.' }
    ],
    mockQuestions: [
      {
        id: 'neet-q1',
        question: 'Which of the following plant hormones is responsible for maintaining apical dominance?',
        options: ['Gibberellin', 'Cytokinin', 'Auxin', 'Abscisic Acid'],
        correctIndex: 2,
        explanation: 'Auxin is produced in the apical buds and inhibits the growth of lateral buds, maintaining strong apical dominance. Cytokinins act antagonistically to auxins.'
      },
      {
        id: 'neet-q2',
        question: 'In human respiration, the principal gas that regulates the breathing rate is:',
        options: ['Oxygen', 'Carbon Dioxide', 'Carbon Monoxide', 'Nitrogen'],
        correctIndex: 1,
        explanation: 'Carbon dioxide concentration (and resulting pH changes in blood) is the primary chemical stimulus that regulates the breathing rate through medulla chemoreceptors.'
      }
    ],
    examPattern: {
      sections: 'Physics (45 questions), Chemistry (45 questions), Biology (Botany + Zoology - 90 questions)',
      duration: '3 Hours 20 Minutes',
      totalMarks: 720,
      markingScheme: '+4 for Correct, -1 for Incorrect.',
      format: 'Pen & Paper Offline OMR Exam.'
    },
    detailedSyllabus: [
      { subject: 'Biology', chapters: ['Diversity in Living World', 'Cell Structure & Division', 'Plant Physiology & Photosynthesis', 'Human Anatomy & Genetics', 'Ecology & Biodiversity'] },
      { subject: 'Chemistry', chapters: ['Some Basic Concepts & States of Matter', 'Classification of Elements & Periodicity', 'Chemical Thermodynamics & Kinetics', 'Organic Chemistry Basics & Mechanism', 'Inorganic p, d, f-block chemistry'] },
      { subject: 'Physics', chapters: ['Physical World & Measurement', 'Laws of Motion & Work Energy', 'Thermodynamics & Thermal Properties', 'Electromagnetism & Wave Optics', 'Dual Nature of Matter & Atoms'] }
    ],
    timeline: [
      { phase: 'Phase 1: NCERT Memorization', monthsLeft: '12-6 Months', focusArea: 'Highlight and memorize every single chapter in Biology. Solidify inorganic reactions.', checklist: ['Highlight biology books', 'Solve NCERT exemplar', 'Formulate formula maps'] },
      { phase: 'Phase 2: Question Practice', monthsLeft: '5-2 Months', focusArea: 'Solve mock objective databases like MTG, focus on speed-solving Physics calculations.', checklist: ['Solve 100 MCQs daily', 'Give weekly chapter mock tests', 'Keep list of confusing animal kingdom names'] },
      { phase: 'Phase 3: Complete Mocks', monthsLeft: 'Last Month', focusArea: 'Daily full mock tests on real OMR sheets to prevent bubbling errors.', checklist: ['Practice OMR bubbling', 'Analyze mistakes daily', 'Relax and manage sleep cycle'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'NEET UG 2025 Question Paper Code A', downloadLink: '#', questionCount: 200 },
      { year: 2024, paperName: 'NEET UG 2024 Consolidated', downloadLink: '#', questionCount: 200 },
      { year: 2023, paperName: 'NEET UG 2023 Retest Paper', downloadLink: '#', questionCount: 200 }
    ],
    acceptingColleges: [
      { collegeName: 'All India Institute of Medical Sciences (AIIMS)', cutoffScore: 'Rank < 500 (Gen)', seatsOffered: '2,044', ranking: 'Rank #1 Medical' },
      { collegeName: 'Maulana Azad Medical College (MAMC), Delhi', cutoffScore: 'Rank < 100', seatsOffered: '250', ranking: 'Top State Medical' },
      { collegeName: 'Armed Forces Medical College (AFMC), Pune', cutoffScore: 'Score > 630 + Interview', seatsOffered: '150', ranking: 'Premier Defence Medical' }
    ],
    cutoffs: [
      { category: 'General / UR (50th percentile)', score: '137 - 720 Marks', year: '2025' },
      { category: 'OBC / SC / ST (40th percentile)', score: '107 - 136 Marks', year: '2025' },
      { category: 'General PH (45th percentile)', score: '121 - 136 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'Is the NEET syllabus different from CBSE board?', answer: 'The NEET syllabus is completely aligned with the common core curriculum designed by COBSE, which is identical to CBSE Class XI and XII physics, chemistry, and biology syllabi.' },
      { question: 'Can I attempt NEET if I took Biotechnology instead of Biology?', answer: 'Yes. Candidates who have passed Class 12 with Biotechnology as a core subject instead of Biology are eligible to sit for NEET.' }
    ],
    notifications: [
      { id: 'neet-notif-1', title: 'NEET UG 2026 Information Bulletin Released', date: '2026-02-01', type: 'info', content: 'NTA has released the rules, seat matrices, and application dates. Registrations open on February 5, 2026.' },
      { id: 'neet-notif-2', title: 'Syllabus Reductions Confirmed', date: '2025-10-10', type: 'warning', content: 'A few chapters in organic chemistry and botany have been officially removed to reduce student burden.' }
    ]
  },
  {
    id: 'cuet',
    name: 'CUET-UG',
    fullName: 'Common University Entrance Test',
    streamId: 'any',
    conductedBy: 'National Testing Agency (NTA)',
    eligibility: 'Class 12 Passed or appearing from any recognized board. Specific university and program-level eligibility requirements apply based on subject mappings chosen.',
    frequency: 'Once a year (Usually May)',
    difficulty: 'Moderate',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-03-30',
    examDate: '2026-05-15',
    syllabusOverview: 'Broad curriculum matching CBSE Class 12 domain subjects, general test (aptitude, logical reasoning, numerical ability), and language proficiency tests.',
    subjects: ['Language Tests', 'Domain Specific Subjects', 'General Test'],
    preparationTips: [
      'Focus strictly on Class 12 syllabus as CUET does not test Class 11 topics.',
      'Practice fast comprehension reading and basic numeric reasoning tricks.',
      'Map your subject selections carefully to match the targets in your chosen university.'
    ],
    resources: [
      { name: 'NTA CUET Main Portal', type: 'Website', link: '#' },
      { name: 'Oswaal CUET Question Banks', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Class 12 NCERT Textbooks (Domain)', author: 'NCERT', utility: 'The syllabus is exclusively sourced from CBSE Class 12 NCERT.' },
      { title: 'Quantitative Aptitude for Competitive Examinations', author: 'R.S. Aggarwal', utility: 'Best resource to build numerical ability for General Test.' },
      { title: 'A Modern Approach to Verbal Reasoning', author: 'R.S. Aggarwal', utility: 'Excellent for logical thinking patterns.' }
    ],
    mockQuestions: [
      {
        id: 'cuet-q1',
        question: 'Identify the synonym of the word "Meticulous":',
        options: ['Careless', 'Diligent', 'Rapid', 'Sloppy'],
        correctIndex: 1,
        explanation: 'Meticulous means showing great attention to detail or being very careful and precise. "Diligent" is a synonym representing care and persistent effort.'
      },
      {
        id: 'cuet-q2',
        question: 'If the price of a commodity increases by 25%, by what percentage must a household reduce consumption to keep the expenditure unchanged?',
        options: ['15%', '20%', '25%', '30%'],
        correctIndex: 1,
        explanation: 'Reduction in consumption = [R / (100 + R)] * 100 = [25 / 125] * 100 = 20%.'
      }
    ],
    examPattern: {
      sections: 'Section IA & IB (Languages), Section II (Domain Specific), Section III (General Test)',
      duration: '45 mins per Domain subject, 60 mins for General Test & Math',
      totalMarks: 800,
      markingScheme: '+5 for Correct, -1 for Incorrect.',
      format: 'Computer Based Test (CBT) with MCQ structure.'
    },
    detailedSyllabus: [
      { subject: 'Languages (Section 1)', chapters: ['Reading Comprehension passages', 'Literary Aptitude & Vocabulary', 'Grammar Correction & Jumbled sentences'] },
      { subject: 'Domain Subjects (Section 2)', chapters: ['Physics, Chemistry, Maths, Biology', 'Accountancy, Business Studies, Economics', 'History, Political Science, Sociology, Psychology'] },
      { subject: 'General Test (Section 3)', chapters: ['General Knowledge & Current Affairs', 'Mental Ability & Quantitative Reasoning', 'Logical & Analytical Reasoning'] }
    ],
    timeline: [
      { phase: 'Phase 1: Board Exam Prep', monthsLeft: '12-3 Months', focusArea: 'Mastering the NCERT Class 12 syllabus which forms the complete core of CUET.', checklist: ['Excel in school boards', 'Understand core principles', 'Take class notes'] },
      { phase: 'Phase 2: Aptitude & Grammar', monthsLeft: '2 Months', focusArea: 'Start dedicated focus on English vocabulary, logic puzzles, and fast math tricks.', checklist: ['Solve logical puzzles', 'Practice 20 speed math formulas', 'Build active vocabulary'] },
      { phase: 'Phase 3: Domain Speed runs', monthsLeft: 'Last Month', focusArea: 'Time-bound mock testing for mapped domains. Reviewing MCQ shortcuts.', checklist: ['Write 12 NTA sample tests', 'Review error logs', 'Clarify application rules'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'CUET UG General Test Consolidated', downloadLink: '#', questionCount: 60 },
      { year: 2024, paperName: 'CUET UG English & Political Science domain', downloadLink: '#', questionCount: 90 }
    ],
    acceptingColleges: [
      { collegeName: 'University of Delhi (DU)', cutoffScore: 'Score > 760/800 for top courses', seatsOffered: '70,000+', ranking: 'Premier Central Varsity' },
      { collegeName: 'Banaras Hindu University (BHU)', cutoffScore: 'Score > 350 for General Test (BA)', seatsOffered: '12,000+', ranking: 'Heritage University' },
      { collegeName: 'Jawaharlal Nehru University (JNU)', cutoffScore: 'Score > 85% in Language + GT', seatsOffered: '1,500', ranking: 'Top Research Institute' }
    ],
    cutoffs: [
      { category: 'SRCC (B.Com Hons) - Gen', score: '782 / 800 Marks', year: '2025' },
      { category: 'Hindu College (BA Eng) - Gen', score: '768 / 800 Marks', year: '2025' },
      { category: 'Miranda House (B.Sc Phys) - Gen', score: '715 / 800 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'How many subjects can I choose in CUET?', answer: 'A candidate can choose a maximum of 6 subjects from Section I (Languages), Section II (Domain Subjects), and Section III (General Test) combined.' },
      { question: 'Is Class 11 syllabus tested in CUET?', answer: 'No, NTA has specified that the domain-specific syllabus for CUET is strictly based on Class 12 CBSE curriculum only.' }
    ],
    notifications: [
      { id: 'cuet-notif-1', title: 'Registration Window Extended', date: '2026-03-20', type: 'success', content: 'Due to high traffic volumes, NTA has extended the registration date by 5 additional days.' },
      { id: 'cuet-notif-2', title: 'Subject Mapping advisory released', date: '2025-12-01', type: 'info', content: 'Students are strongly advised to check college specific eligibility maps before submitting their application choices.' }
    ]
  },
  {
    id: 'clat',
    name: 'CLAT',
    fullName: 'Common Law Admission Test',
    streamId: 'any',
    conductedBy: 'Consortium of National Law Universities (NLUs)',
    eligibility: 'Passed Class 12 or equivalent with minimum 45% aggregate marks (40% for SC/ST). No upper age limit.',
    frequency: 'Once a year (Usually December)',
    difficulty: 'High',
    registrationStatus: 'Open',
    registrationDeadline: '2026-10-22',
    examDate: '2026-12-07',
    syllabusOverview: 'Highly reading-heavy comprehensive exam checking logical deduction, constitutional and legal reasoning, English language skills, current affairs, and basic math.',
    subjects: ['Legal Reasoning', 'Logical Reasoning', 'English Language', 'Current Affairs & GK', 'Quantitative Techniques'],
    preparationTips: [
      'Read premium newspapers (The Hindu, Indian Express) daily to build extreme reading speeds.',
      'Practice the art of separating claims, premises, and logical errors in editorials.',
      'Learn legal basics regarding Contracts, Torts, and Constitutional amendments.'
    ],
    resources: [
      { name: 'Consortium CLAT official site', type: 'Website', link: '#' },
      { name: 'Word Power Made Easy by Norman Lewis', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Word Power Made Easy', author: 'Norman Lewis', utility: 'Unmatched book for building legal vocabulary and reading agility.' },
      { title: 'Legal Awareness and Legal Reasoning', author: 'A.P. Bhardwaj', utility: 'Excellent guide for legal principles, contracts and torts.' },
      { title: 'Manorama Yearbook', author: 'Mammen Mathew', utility: 'High density information compilation for GK and Current Affairs.' }
    ],
    mockQuestions: [
      {
        id: 'clat-q1',
        question: 'Principle: A contract is an agreement enforceable by law. An agreement made with a minor is void-ab-initio (void from the very beginning).\n\nFact: Aarav, a 17-year-old school student, buys a high-end laptop on installment by misrepresenting himself as an adult. He fails to pay. Can the laptop shop sue him for breach of contract?',
        options: [
          'Yes, because he lied about his age.',
          'No, because Aarav is a minor, the contract is void from the beginning.',
          'Yes, if his school principal approves.',
          'No, but he must pay a penalty in the juvenile court.'
        ],
        correctIndex: 1,
        explanation: 'Applying the minor principle strictly, contracts with minors are void from the very beginning. Misrepresenting age does not make a void contract valid.'
      },
      {
        id: 'clat-q2',
        question: 'In legal terminology, "Caveat Emptor" means:',
        options: [
          'Let the seller beware',
          'Let the buyer beware',
          'Let the court decide',
          'Agreement is absolute'
        ],
        correctIndex: 1,
        explanation: 'Caveat Emptor is a neo-Latin maxim that translates to "Let the buyer beware." It is a contract law principle that places the burden of due diligence on the purchaser.'
      }
    ],
    examPattern: {
      sections: 'English (20%), Current Affairs/GK (25%), Legal Reasoning (25%), Logical Reasoning (20%), Quantitative (10%)',
      duration: '2 Hours',
      totalMarks: 120,
      markingScheme: '+1 for Correct, -0.25 for Incorrect.',
      format: 'Offline Pen-Paper OMR passage-based exam.'
    },
    detailedSyllabus: [
      { subject: 'Legal Reasoning', chapters: ['Law of Torts & Negligence', 'Law of Contracts & Agreements', 'Indian Penal Code & Criminal Law', 'Constitutional Law & Landmarks', 'General Legal Maxims'] },
      { subject: 'Logical & Verbal', chapters: ['Reading Comprehension and Context', 'Argument Analysis & Premise Strength', 'Logical Deductions & Syllogisms', 'Inferences & Critical Reasoning', 'Vocabulary in Context'] },
      { subject: 'Current Affairs & GK', chapters: ['National and International Events', 'Legal Developments & Judgments', 'Science, Arts, & Bilateral Treaties', 'International Organizations', 'Historical Landmarks'] }
    ],
    timeline: [
      { phase: 'Phase 1: Speed Reading & GK', monthsLeft: '12-8 Months', focusArea: 'Building high reading velocity (300+ words per minute) and cataloging current events daily.', checklist: ['Read The Hindu editorial page daily', 'Memorize Norman Lewis vocabulary', 'Start GK monthly digests'] },
      { phase: 'Phase 2: Legal Foundations', monthsLeft: '7-3 Months', focusArea: 'Understanding contracts, torts, constitution basics and resolving critical logic.', checklist: ['Solve 500 legal passages', 'Learn standard logic deductions', 'Review tort guidelines'] },
      { phase: 'Phase 3: Intensive Mocks', monthsLeft: '2-0 Months', focusArea: 'Solving complete 120-question papers under tight 2-hour timers. Building paper prioritization.', checklist: ['Write 25 full mocks', 'Perfect GK selection speed', 'Refine time distribution strategy'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'CLAT 2025 General Exam Paper', downloadLink: '#', questionCount: 120 },
      { year: 2024, paperName: 'CLAT 2024 Question Booklet', downloadLink: '#', questionCount: 120 }
    ],
    acceptingColleges: [
      { collegeName: 'National Law School of India University (NLSIU), Bengaluru', cutoffScore: 'Rank < 80', seatsOffered: '240', ranking: 'Rank #1 Law' },
      { collegeName: 'NALSAR University of Law, Hyderabad', cutoffScore: 'Rank < 160', seatsOffered: '132', ranking: 'Top Law Institution' },
      { collegeName: 'The West Bengal National University of Juridical Sciences (NUJS), Kolkata', cutoffScore: 'Rank < 250', seatsOffered: '132', ranking: 'Excellent Corporate Placements' }
    ],
    cutoffs: [
      { category: 'NLSIU Bengaluru - Gen', score: 'Score > 98.5 / 120', year: '2025' },
      { category: 'NALSAR Hyderabad - Gen', score: 'Score > 94.75 / 120', year: '2025' },
      { category: 'Generic top-10 NLU entry', score: 'Score > 82.50 / 120', year: '2025' }
    ],
    faqs: [
      { question: 'Is prior legal knowledge required to clear CLAT?', answer: 'No. The legal reasoning section does not assume any prior technical knowledge of law. All rules and laws are provided in the passages; candidates just need to apply them strictly to the facts.' },
      { question: 'Can Commerce or Arts students perform well in CLAT?', answer: 'Absolutely. Over 50% of top CLAT rankers come from non-science streams. The core requirements are English comprehension, logical thinking, and general awareness, which are stream-agnostic.' }
    ],
    notifications: [
      { id: 'clat-notif-1', title: 'CLAT 2026 Notification Published', date: '2026-07-01', type: 'info', content: 'The Consortium of NLUs has announced that registration begins on July 5, 2026. The examination date is set for December 6, 2026.' },
      { id: 'clat-notif-2', title: 'Sample Paper Batch 1 Released', date: '2026-08-10', type: 'success', content: 'Official portal has uploaded sample passage papers to orient students with the new digital testing system.' }
    ]
  },
  {
    id: 'cat',
    name: 'CAT',
    fullName: 'Common Admission Test',
    streamId: 'commerce',
    conductedBy: 'Indian Institutes of Management (IIMs) on rotational basis',
    eligibility: 'Bachelor\'s Degree with at least 50% marks or equivalent CGPA (45% for SC, ST, PwD). Candidates in their final year of graduation can also apply.',
    frequency: 'Once a year (Usually late November)',
    difficulty: 'Extreme',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-09-15',
    examDate: '2026-11-29',
    syllabusOverview: 'Advanced post-secondary levels of quantitative aptitude, complex data interpretation, logical puzzles, and high-order verbal comprehension.',
    subjects: ['Verbal Ability & Reading Comprehension (VARC)', 'Data Interpretation & Logical Reasoning (DILR)', 'Quantitative Aptitude (QA)'],
    preparationTips: [
      'Build rapid calculation and algebraic tricks for the QA section.',
      'Solve daily complex puzzles (Venn diagrams, grid arrangements) for DILR.',
      'Develop active habits of reading complex philosophical and scientific essays for VARC.'
    ],
    resources: [
      { name: 'IIM CAT Official Portal', type: 'Website', link: '#' },
      { name: 'How to Prepare for Quantitative Aptitude for CAT by Arun Sharma', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'How to Prepare for Quantitative Aptitude for CAT', author: 'Arun Sharma', utility: 'The golden standard book to build advanced QA skills.' },
      { title: 'How to Prepare for VARC for CAT', author: 'Meenakshi Upadhyay', utility: 'Excellent parsing of comprehension traps and logic pathways.' },
      { title: 'Logical Reasoning and Data Interpretation for CAT', author: 'Nishit K. Sinha', utility: 'Very detailed set of high difficulty puzzles and caselet questions.' }
    ],
    mockQuestions: [
      {
        id: 'cat-q1',
        question: 'If log_2 (log_8 x) = log_8 (log_2 x), what is the value of (log_2 x)^2?',
        options: ['3', '9', '27', '81'],
        correctIndex: 2,
        explanation: 'By converting bases using logarithmic properties, we find log_2 x = 3^(3/2) = sqrt(27). Squaring both sides yields (log_2 x)^2 = 27.'
      },
      {
        id: 'cat-q2',
        question: 'In a class of 60 students, 35 play Hockey, 24 play Football, and 12 play both games. How many students do not play either game?',
        options: ['11', '13', '15', '17'],
        correctIndex: 1,
        explanation: 'Using set union: N(H or F) = N(H) + N(F) - N(H and F) = 35 + 24 - 12 = 47. Students not playing either = Total - N(H or F) = 60 - 47 = 13.'
      }
    ],
    examPattern: {
      sections: 'VARC (24 questions), DILR (20 questions), QA (22 questions)',
      duration: '2 Hours (40 minutes sectional limit)',
      totalMarks: 198,
      markingScheme: '+3 for Correct, -1 for Incorrect (for MCQs only). Non-MCQs have no negative marks.',
      format: 'Computer Based Test (CBT) with MCQ and TITA (Type In The Answer) input styles.'
    },
    detailedSyllabus: [
      { subject: 'VARC', chapters: ['Comprehension of Abstract Topics', 'Para-jumbles and Summary questions', 'Inferences & Sentence Exclusions', 'Vocabulary and Context Usage'] },
      { subject: 'DILR', chapters: ['Caselets & Data Tables', 'Venn Diagrams & Binary Logic', 'Clocks, Calendars, & Cubes', 'Team Formations & Grid Arrangements', 'Seating Position Matrices'] },
      { subject: 'Quantitative Aptitude', chapters: ['Number Systems & Divisibility', 'Arithmetic (Ratios, Mixtures, Percentages)', 'Algebra & Polynomial Functions', 'Geometry & Coordinate Equations', 'Modern Math (Permutations & Series)'] }
    ],
    timeline: [
      { phase: 'Phase 1: Basics Building', monthsLeft: '10-6 Months', focusArea: 'Covering basic high school math concepts, reading regularly, and learning easy puzzle methods.', checklist: ['Brush up arithmetic rules', 'Read 2 editorial essays daily', 'Solve basic grid puzzles'] },
      { phase: 'Phase 2: Sectional Mastery', monthsLeft: '5-2 Months', focusArea: 'Timed sectional practice, learning when to leave extremely difficult questions.', checklist: ['Take 20 sectional mocks', 'Develop 2-pass math solving method', 'Consolidate algebraic rules'] },
      { phase: 'Phase 3: Deep Mocking', monthsLeft: 'Last Month', focusArea: 'Taking complete 3-section papers, stabilizing emotional focus when one section goes poorly.', checklist: ['Write 15 complete mocks', 'Perfect sectional strategies', 'Resolve previous year CAT papers'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'CAT 2025 Slot 1 exam', downloadLink: '#', questionCount: 66 },
      { year: 2024, paperName: 'CAT 2024 Slot 2 paper', downloadLink: '#', questionCount: 66 }
    ],
    acceptingColleges: [
      { collegeName: 'IIM Ahmedabad (IIMA)', cutoffScore: '99.85 Percentile + Academic Profile', seatsOffered: '440', ranking: 'Rank #1 Business School' },
      { collegeName: 'IIM Bangalore (IIMB)', cutoffScore: '99.75 Percentile + Work Experience', seatsOffered: '480', ranking: 'Top MBA Institution' },
      { collegeName: 'Faculty of Management Studies (FMS), Delhi', cutoffScore: '99.60 Percentile (High ROI focus)', seatsOffered: '287', ranking: 'Best ROI in MBA' }
    ],
    cutoffs: [
      { category: 'IIM Ahmedabad - Gen', score: '99.85 Percentile', year: '2025' },
      { category: 'IIM Calcutta - Gen', score: '99.80 Percentile', year: '2025' },
      { category: 'New/Baby IIMs consolidated', score: '93.50 Percentile', year: '2025' }
    ],
    faqs: [
      { question: 'What is the TITA question format?', answer: 'TITA stands for "Type In The Answer". These are non-multiple choice questions where no options are provided, and you must key in your numerical answer using the virtual keyboard. There are no negative marks for incorrect TITA answers.' },
      { question: 'Do my 10th and 12th board marks matter for IIM admissions?', answer: 'Yes, heavily. Most premier IIMs calculate a composite score for shortlisting, which allocates 15% to 30% weight to Class 10 and Class 12 board percentages.' }
    ],
    notifications: [
      { id: 'cat-notif-1', title: 'CAT 2026 Portal Registration Opening', date: '2026-07-28', type: 'info', content: 'IIM Bangalore (convening body) will activate the registration links on August 2, 2026.' },
      { id: 'cat-notif-2', title: 'Syllabus guidelines updated', date: '2026-05-15', type: 'success', content: 'No changes in exam format. Number of questions remains standardized at 66 across 3 slots.' }
    ]
  },
  {
    id: 'gate',
    name: 'GATE',
    fullName: 'Graduate Aptitude Test in Engineering',
    streamId: 'science_pcm',
    conductedBy: 'IISc and IITs (Rotational basis)',
    eligibility: 'Candidates holding a Bachelor\'s degree in Engineering/Technology/Architecture/Science/Humanities, or currently in their 3rd or higher year of undergraduate study.',
    frequency: 'Once a year (February)',
    difficulty: 'Extreme',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-09-30',
    examDate: '2026-02-07',
    syllabusOverview: 'Deep academic core engineering subjects combined with Engineering Mathematics and General Aptitude.',
    subjects: ['Core Engineering Subjects', 'Engineering Mathematics', 'General Aptitude'],
    preparationTips: [
      'Understand core technical derivations completely; questions test fundamentals, not rote facts.',
      'Be highly proficient with using the virtual scientific calculator.',
      'Divide study hours into 70% core technical concepts and 30% math/general aptitude.'
    ],
    resources: [
      { name: 'GATE Official Portal', type: 'Website', link: '#' },
      { name: 'NPTEL Video Lectures Series', type: 'Website', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Higher Engineering Mathematics', author: 'B.S. Grewal', utility: 'Essential reference book to cover GATE maths completely.' },
      { title: 'GATE General Aptitude Guide', author: 'Made Easy Publications', utility: 'Excellent compilation of logical and quantitative practice.' },
      { title: 'Topic-wise GATE Solved Papers', author: 'Ace Academy', utility: 'Ideal compilation of 25+ years actual gate questions categorized.' }
    ],
    mockQuestions: [
      {
        id: 'gate-q1',
        question: 'Let A be a 3x3 matrix with eigenvalues 1, -1, 3. What is the determinant of the matrix A^2 - A?',
        options: ['0', '12', '24', '48'],
        correctIndex: 0,
        explanation: 'The eigenvalues of (A^2 - A) are given by l_i^2 - l_i. For l = 1, we get 1^2 - 1 = 0. Since one of the eigenvalues of the transformed matrix is 0, the determinant (which is the product of eigenvalues) must be 0.'
      },
      {
        id: 'gate-q2',
        question: 'Which of the following data structures is most suitable for implementing a Breadth-First Search (BFS) on a graph?',
        options: ['Stack', 'Queue', 'Binary Tree', 'Priority Queue'],
        correctIndex: 1,
        explanation: 'BFS explores vertices level-by-level, necessitating a First-In-First-Out processing order, which is natively provided by a Queue.'
      }
    ],
    examPattern: {
      sections: 'General Aptitude (15%), Engineering Mathematics (13%), Core Subject Specific Questions (72%)',
      duration: '3 Hours',
      totalMarks: 100,
      markingScheme: '1-mark and 2-mark questions. -1/3 for 1-mark MCQ, -2/3 for 2-mark MCQ. No negative marks for MSQ and NAT.',
      format: 'Computer Based Test (CBT) with MCQ, MSQ (Multiple Select), and NAT (Numerical Answer Type) questions.'
    },
    detailedSyllabus: [
      { subject: 'General Aptitude', chapters: ['Quantitative Reasoning & Fractions', 'Spatial Aptitude & Folding', 'Verbal Deduction & Vocabulary', 'Critical Reasoning & Logical sequences'] },
      { subject: 'Engineering Mathematics', chapters: ['Linear Algebra & Matrices', 'Calculus & Taylor Series', 'Differential Equations & Laplacians', 'Probability Distributions & Bayes Theorem', 'Numerical Methods'] },
      { subject: 'Computer Science (Core Ex)', chapters: ['Digital Logic & Automata Theory', 'Computer Organization & Architecture', 'Data Structures & Algorithms', 'Operating Systems & Threading', 'Database Systems & SQL Queries'] }
    ],
    timeline: [
      { phase: 'Phase 1: Core Conceptualization', monthsLeft: '10-6 Months', focusArea: 'Mastering the fundamental textbooks for your specific paper branch (CS, EE, ME, etc).', checklist: ['Study standard university books', 'Read NPTEL lecture notes', 'Complete 50% math syllabus'] },
      { phase: 'Phase 2: Gate Numeric drills', monthsLeft: '5-2 Months', focusArea: 'Practice Multiple Select and NAT (Numerical Answer) questions using virtual scientific calculator.', checklist: ['Solve past 20 years GATE book', 'Use virtual calculator daily', 'Write weekly subject tests'] },
      { phase: 'Phase 3: Mock & Stamina', monthsLeft: 'Last Month', focusArea: 'Consolidating formula directories, taking full multi-subject mock exams.', checklist: ['Take 12 complete full length mocks', 'Minimize negative mark tendencies', 'Revise critical structural concepts'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'GATE Computer Science 2025 Paper', downloadLink: '#', questionCount: 65 },
      { year: 2024, paperName: 'GATE Mechanical Engineering 2024', downloadLink: '#', questionCount: 65 }
    ],
    acceptingColleges: [
      { collegeName: 'Indian Institute of Science (IISc), Bangalore', cutoffScore: 'GATE Score > 850 / 1000', seatsOffered: '400 (M.Tech/Ph.D)', ranking: 'Rank #1 Research Varsity' },
      { collegeName: 'IIT Bombay (IITB)', cutoffScore: 'GATE Score > 800 (Subject Dependent)', seatsOffered: '850', ranking: 'Premier Technical Center' },
      { collegeName: 'Public Sector Undertakings (IOCL, NTPC, ONGC)', cutoffScore: 'Direct Recruitment Rank < 100', seatsOffered: '3,000+', ranking: 'High Salary Govt Jobs' }
    ],
    cutoffs: [
      { category: 'Computer Science (Gen)', score: '32.5 / 100 Marks', year: '2025' },
      { category: 'Electronics & Comm (Gen)', score: '29.8 / 100 Marks', year: '2025' },
      { category: 'Mechanical Engineering (Gen)', score: '34.2 / 100 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'What is MSQ format in GATE?', answer: 'MSQ stands for Multiple Select Question. These are questions where one or more than one option can be correct. To get full marks, candidates must tick all the correct options and no incorrect options. There are no partial marks, but there is no negative marking for MSQs.' },
      { question: 'How long is the GATE scorecard valid?', answer: 'The GATE scorecard is officially valid for 3 years from the date of announcement of results, for securing admissions into post-graduate academic courses.' }
    ],
    notifications: [
      { id: 'gate-notif-1', title: 'GATE 2026 Convening Institute announced', date: '2026-05-10', type: 'info', content: 'IIT Kanpur will convene the GATE 2026 examinations. The official website portal is active.' },
      { id: 'gate-notif-2', title: 'Two-Paper Combination list released', date: '2026-06-20', type: 'success', content: 'Candidates can now register to write two relevant papers in designated slots (e.g., Computer Science + Data Science).' }
    ]
  },
  {
    id: 'nda',
    name: 'NDA Exam',
    fullName: 'National Defence Academy Entrance Exam',
    streamId: 'any',
    conductedBy: 'Union Public Service Commission (UPSC)',
    eligibility: 'Unmarried male and female candidates aged between 16.5 to 19.5 years. Passed/appearing in Class 12. Physics and Mathematics mandatory for Navy and Air Force tracks.',
    frequency: 'Twice a year (April & September)',
    difficulty: 'High',
    registrationStatus: 'Closed',
    registrationDeadline: '2026-06-04',
    examDate: '2026-09-06',
    syllabusOverview: 'Wide syllabus containing intermediate school level Mathematics, English grammar/vocabulary, general science, social history, geography, and current GK affairs, followed by a 5-day SSB interview.',
    subjects: ['Mathematics', 'General Ability Test (GAT)', 'SSB Interview (Stage 2)'],
    preparationTips: [
      'Practice quick shortcut matrix and trigonometry tricks to resolve 120 math problems fast.',
      'Develop strong physical endurance, cardiovascular health, and correct body posture.',
      'Read Indian history, constitution basics, and geography patterns to clear the GAT.'
    ],
    resources: [
      { name: 'UPSC NDA official site', type: 'Website', link: '#' },
      { name: 'Pathfinder for NDA by Arihant', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Pathfinder for NDA & NA Entrance Examination', author: 'Arihant Publications', utility: 'Comprehensive single-volume guide for both Maths and GAT subjects.' },
      { title: 'Quantitative Aptitude for NDA', author: 'R.S. Aggarwal', utility: 'Best book to build high speed and accuracy in trigonometry and calculus.' },
      { title: 'SSB Interview: The Complete Guide', author: 'N.K. Natarajan', utility: 'The ultimate guide to pass the 5-day psychological and physical tests.' }
    ],
    mockQuestions: [
      {
        id: 'nda-q1',
        question: 'What is the sum of the coefficients of all terms in the algebraic expansion of (x + y)^5?',
        options: ['16', '32', '64', '128'],
        correctIndex: 1,
        explanation: 'The sum of coefficients is calculated by substituting all variable components (x, y) with 1. Here, (1 + 1)^5 = 2^5 = 32.'
      },
      {
        id: 'nda-q2',
        question: 'Which of the following layers of the atmosphere is responsible for reflecting radio waves back to the earth?',
        options: ['Troposphere', 'Stratosphere', 'Mesosphere', 'Ionosphere'],
        correctIndex: 3,
        explanation: 'The Ionosphere contains ionized particles that reflect low-frequency electromagnetic radio waves back to Earth, aiding communication.'
      }
    ],
    examPattern: {
      sections: 'Paper 1: Mathematics (120 questions), Paper 2: GAT (150 questions)',
      duration: '5 Hours total (2.5 Hours per paper)',
      totalMarks: 900,
      markingScheme: 'Maths: +2.5 (Correct), -0.83 (Incorrect). GAT: +4 (Correct), -1.33 (Incorrect).',
      format: 'Offline Pen and Paper OMR Exam.'
    },
    detailedSyllabus: [
      { subject: 'Mathematics (Paper 1)', chapters: ['Trigonometry & Functions', 'Matrices & Determinants', 'Integral Calculus & Area', 'Probability & Statistics', 'Analytical Geometry'] },
      { subject: 'GAT English (Paper 2A)', chapters: ['Grammar & Error Spotting', 'Comprehension passages', 'Antonyms & Synonyms in sentences', 'Idioms & Phrases'] },
      { subject: 'GAT General (Paper 2B)', chapters: ['Physics, Chemistry, General Science', 'Indian History & Freedom Movement', 'Global & Indian Geography', 'Current National Events'] }
    ],
    timeline: [
      { phase: 'Phase 1: Basic Study & Maths', monthsLeft: '6-4 Months', focusArea: 'Solve Class 11 and 12 NCERT Mathematics with focus on formulas and shortcut tricks.', checklist: ['Solve Arihant math chapters', 'Read daily news capsule', 'Understand basic physics'] },
      { phase: 'Phase 2: GAT Mastery & Practice', monthsLeft: '3-1 Months', focusArea: 'Covering history, geography, and current GK while maintaining cardiovascular training.', checklist: ['Solve 10 years GAT papers', 'Run 3km daily', 'Revise English grammar rules'] },
      { phase: 'Phase 3: Mock Papers', monthsLeft: 'Last Month', focusArea: 'Write full paper mock drills to balance time allocation between math and GAT.', checklist: ['Complete 8 OMR mocks', 'Correct posture & communication', 'No new mathematical concepts'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'NDA I 2025 Official UPSC Paper', downloadLink: '#', questionCount: 270 },
      { year: 2024, paperName: 'NDA II 2024 Consolidated', downloadLink: '#', questionCount: 270 }
    ],
    acceptingColleges: [
      { collegeName: 'National Defence Academy (NDA), Khadakwasla', cutoffScore: 'Written Score > 360 + SSB', seatsOffered: '370', ranking: 'Elite Tri-Services Academy' },
      { collegeName: 'Indian Naval Academy (INA), Ezhimala', cutoffScore: 'Written Score > 380 + SSB', seatsOffered: '30', ranking: 'Premier Naval Training' }
    ],
    cutoffs: [
      { category: 'Written Test Cutoff', score: '350 - 365 / 900 Marks', year: '2025' },
      { category: 'Final Merit Cutoff (SSB included)', score: '720 - 740 / 1800 Marks', year: '2025' },
      { category: 'Sectional Cutoff per paper', score: '25% minimum marks', year: '2025' }
    ],
    faqs: [
      { question: 'What is the SSB Interview?', answer: 'The SSB (Services Selection Board) is a comprehensive 5-day intelligence and personality evaluation system that tests candidates on group dynamics, psychological strength, command tasks, and physical agility.' },
      { question: 'Are female candidates allowed in NDA?', answer: 'Yes. Following Supreme Court directives, female candidates are fully eligible to apply, sit, and secure seats at the National Defence Academy.' }
    ],
    notifications: [
      { id: 'nda-notif-1', title: 'NDA II 2026 Results Published', date: '2026-07-15', type: 'success', content: 'UPSC has published the names of written exam qualifiers. SSB dates are being issued.' },
      { id: 'nda-notif-2', title: 'Medical Standards Guidelines modified', date: '2026-03-10', type: 'warning', content: 'Subtle updates on visual correction regulations have been published on the official recruitment site.' }
    ]
  },
  {
    id: 'nift',
    name: 'NIFT Exam',
    fullName: 'National Institute of Fashion Technology Entrance Exam',
    streamId: 'vocational',
    conductedBy: 'National Testing Agency (NTA)',
    eligibility: 'Class 12 pass from any stream (B.Des programs) or Class 12 with Physics, Chemistry, and Math (B.F.Tech program). Maximum age: 24 years.',
    frequency: 'Once a year (Usually February)',
    difficulty: 'Moderate',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-12-15',
    examDate: '2026-02-05',
    syllabusOverview: 'Tests observation, creative color logic, drawing, geometry spatial visualization, design aesthetics, and communicative English.',
    subjects: ['Creative Ability Test (CAT)', 'General Ability Test (GAT)', 'Situation Test (Stage 2)'],
    preparationTips: [
      'Learn fast sketching, human figure proportions, and shading methods.',
      'Practice utilizing standard geometric objects to build futuristic functional shapes.',
      'Master working with basic material models (paper, wires, clay).'
    ],
    resources: [
      { name: 'NIFT Official Portal', type: 'Website', link: '#' },
      { name: 'NIFT Entrance Exam Guide by D.P. Singh', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'NIFT/NID Entrance Exam Guide', author: 'Surendra Kavimandan', utility: 'Comprehensive resource for conceptualizing design layouts and visual logic.' },
      { title: 'Perspective Drawing Techniques', author: 'Deisgn Academy', utility: 'Excellent guide to perfect perspective lines and shading constructs.' }
    ],
    mockQuestions: [
      {
        id: 'nift-q1',
        question: 'Which of the following is considered a primary color in painters (subtractive) color mixing theory?',
        options: ['Green', 'Orange', 'Blue', 'Purple'],
        correctIndex: 2,
        explanation: 'In painters color mixing (RYB subtractive model), the primary colors are Red, Yellow, and Blue. Green and Orange are secondary colors.'
      },
      {
        id: 'nift-q2',
        question: 'If you combine a primary color with an adjacent secondary color on the color wheel, you create a:',
        options: ['Complementary color', 'Monochromatic color', 'Tertiary color', 'Analogous shade'],
        correctIndex: 2,
        explanation: 'Combining equal parts of a primary color and an adjacent secondary color yields a Tertiary color (e.g., Red-Orange, Blue-Green).'
      }
    ],
    examPattern: {
      sections: 'Creative Ability Test (CAT - 50%), General Ability Test (GAT - 30%), Situation Test (20%)',
      duration: 'CAT: 3 Hours, GAT: 2 Hours',
      totalMarks: 100,
      markingScheme: 'Qualitative assessment score for CAT; MCQ scoring for GAT.',
      format: 'Offline paper-and-pencil sketching test (CAT) + Computer Based Test (GAT).'
    },
    detailedSyllabus: [
      { subject: 'Creative Ability (CAT)', chapters: ['Composition & Perspective', 'Color Harmony & Concept', 'Visual Narratives & Posters', 'Product Design & Ergonomics'] },
      { subject: 'General Ability (GAT)', chapters: ['Quantitative Ability', 'Analytical & Logical Skills', 'English Comprehension', 'General Knowledge & Fashion GK'] }
    ],
    timeline: [
      { phase: 'Phase 1: Basic Drawing & Proportions', monthsLeft: '12-6 Months', focusArea: 'Mastering sketching lines, anatomy, perspective grids, and light-shading.', checklist: ['Daily line drills', 'Learn color wheels', 'Study fashion timeline history'] },
      { phase: 'Phase 2: Theme Composition', monthsLeft: '5-2 Months', focusArea: 'Creating metaphorical posters, designing products, and speed run sketching under 3-hour caps.', checklist: ['Sketch 3 objects daily', 'Take GAT basic math tests', 'Refine poster layout concepts'] },
      { phase: 'Phase 3: Material Crafting (Prep)', monthsLeft: 'Last Month', focusArea: 'Practicing Situation test material crafting, model layout explanations, and final portfolio checks.', checklist: ['Build clay/cardboard models', 'Practice writing concept notes', 'Solve past paper mocks'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'NIFT B.Des Creative Ability Test 2025', downloadLink: '#', questionCount: 4 },
      { year: 2024, paperName: 'NIFT GAT General Consolidated', downloadLink: '#', questionCount: 100 }
    ],
    acceptingColleges: [
      { collegeName: 'NIFT Delhi', cutoffScore: 'Rank < 120 (B.Des)', seatsOffered: '240', ranking: 'Rank #1 Design/Fashion Center' },
      { collegeName: 'NIFT Mumbai', cutoffScore: 'Rank < 250', seatsOffered: '200', ranking: 'Top Fashion School' },
      { collegeName: 'NIFT Bengaluru', cutoffScore: 'Rank < 350', seatsOffered: '180', ranking: 'Excellent Creative Campus' }
    ],
    cutoffs: [
      { category: 'NIFT Delhi (B.Des Fashion) - Gen', score: 'Rank < 118', year: '2025' },
      { category: 'NIFT Mumbai (B.Des Communication) - Gen', score: 'Rank < 220', year: '2025' },
      { category: 'NIFT Generic College Entry', score: 'Rank < 1800', year: '2025' }
    ],
    faqs: [
      { question: 'What happens in the NIFT Situation Test?', answer: 'The Situation Test is a hands-on material crafting challenge where candidates are given various materials (clay, wire, mesh, cardboard, threads) and must build a 3D model representing a specific theme within 2 hours, followed by a written explanation.' },
      { question: 'Are calculators allowed in GAT?', answer: 'No. Calculators are not allowed. The GAT quantitative section only checks basic eighth-grade arithmetic, requiring simple speed and calculations.' }
    ],
    notifications: [
      { id: 'nift-notif-1', title: 'NIFT Admissions Bulletin published', date: '2026-10-15', type: 'info', content: 'Registrations begin on November 1, 2026. The examination is scheduled for February 5, 2027.' },
      { id: 'nift-notif-2', title: 'NIFT Counseling Schedule declared', date: '2026-05-18', type: 'success', content: 'Online seat allotment starts for qualified rank holders.' }
    ]
  },
  {
    id: 'nid',
    name: 'NID DAT',
    fullName: 'Design Aptitude Test',
    streamId: 'any',
    conductedBy: 'National Institute of Design (NID) Admission Committee',
    eligibility: 'Passed Class 12 or equivalent in any stream (Science, Commerce, or Humanities). Maximum age: 20 years.',
    frequency: 'Once a year (Usually December/January)',
    difficulty: 'High',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-11-10',
    examDate: '2026-12-21',
    syllabusOverview: 'Tests creative problem solving, environmental observation, visual perception, drawing skills, lateral thinking, and comic strip composition.',
    subjects: ['DAT Prelims (Written)', 'DAT Mains (Studio Test)'],
    preparationTips: [
      'Master the principles of perspective drawing (1-point, 2-point, and 3-point).',
      'Maintain a daily visual diary of observed object patterns and natural textures.',
      'Solve creative lateral thinking puzzles daily.'
    ],
    resources: [
      { name: 'NID Admissions official site', type: 'Website', link: '#' },
      { name: 'Design Aptitude Practice book by NIDians', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Perspective Drawing Made Easy', author: 'Ernest R. Norling', utility: 'Essential reference to master depth, dimensions, and perspective grids.' },
      { title: 'Basic Rendering', author: 'NID publications', utility: 'Guides on shadows, texture mapping, and pencil rendering.' }
    ],
    mockQuestions: [
      {
        id: 'nid-q1',
        question: 'When mixing equal parts of Red and Green light in additive (RGB) color mixing, the resulting light color is:',
        options: ['Yellow', 'Cyan', 'Magenta', 'Brown'],
        correctIndex: 0,
        explanation: 'In additive color mixing (light, RGB model), Red light + Green light yields Yellow light. This is different from pigment mixing.'
      },
      {
        id: 'nid-q2',
        question: 'Which of the following describes the design term "Ergonomics"?',
        options: ['Study of color harmonies', 'Designing for human physical comfort and safety', 'Aesthetic painting structures', 'Industrial manufacturing speed'],
        correctIndex: 1,
        explanation: 'Ergonomics is the study of people\'s efficiency in their working environment, specifically designing products to optimize human physical safety, fit, and comfort.'
      }
    ],
    examPattern: {
      sections: 'DAT Prelims: Objective (30%) + Subjective Creative Drawing (70%). DAT Mains: Studio Test & Interview.',
      duration: 'Prelims: 3 Hours',
      totalMarks: 100,
      markingScheme: 'Prelims score decides shortlisting for Studio Test (Mains). Final rank matches 40% Prelims + 60% Mains.',
      format: 'Offline paper-and-sketching subjective exam.'
    },
    detailedSyllabus: [
      { subject: 'DAT Prelims', chapters: ['Composition & Object Drawing', 'Visual Storytelling & Storyboards', 'Environmental Observation & Memory', 'Spatial Aptitude & Folding', 'Analytical Reasoning'] },
      { subject: 'DAT Mains (Studio)', chapters: ['Material manipulation & Modeling', 'Audio-Visual Perception tests', 'Creative Writing and Story explanation', 'Personal Portfolio Interview'] }
    ],
    timeline: [
      { phase: 'Phase 1: Foundation Skills', monthsLeft: '12-7 Months', focusArea: 'Drawing curves, understanding perspective planes, sketching rapid human poses.', checklist: ['Practice perspective lines', 'Daily gesture drawings', 'Read design theory essays'] },
      { phase: 'Phase 2: Lateral Thinking', monthsLeft: '6-2 Months', focusArea: 'Redesigning everyday objects (e.g. coffee cup for blinds), drawing sequential comic strips.', checklist: ['Redesign 2 consumer objects weekly', 'Practice storyboarding', 'Study packaging designs'] },
      { phase: 'Phase 3: Studio Prep', monthsLeft: 'Last Month', focusArea: 'Handling materials (wire, wax, clay) and creating models for studio rounds.', checklist: ['Build clay object scale models', 'Solve previous Prelims papers', 'Refine portfolio design drafts'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'NID DAT Prelims B.Des Question Paper', downloadLink: '#', questionCount: 25 },
      { year: 2024, paperName: 'NID DAT Prelims Consolidated Solutions', downloadLink: '#', questionCount: 25 }
    ],
    acceptingColleges: [
      { collegeName: 'NID Ahmedabad', cutoffScore: 'Prelims Cutoff Score > 65%', seatsOffered: '125', ranking: 'Rank #1 Design Varsity' },
      { collegeName: 'NID Bangalore', cutoffScore: 'Prelims Cutoff Score > 60%', seatsOffered: '95', ranking: 'Top Specialized Design PG/UG' },
      { collegeName: 'NID Kurukshetra', cutoffScore: 'Prelims Cutoff Score > 55%', seatsOffered: '75', ranking: 'Premier Design Center' }
    ],
    cutoffs: [
      { category: 'NID Ahmedabad B.Des (Gen)', score: '65.8 % Marks in Prelims', year: '2025' },
      { category: 'NID Bangalore B.Des (Gen)', score: '61.2 % Marks in Prelims', year: '2025' },
      { category: 'NID Vijayawada B.Des (Gen)', score: '56.4 % Marks in Prelims', year: '2025' }
    ],
    faqs: [
      { question: 'What is the NID Studio Test?', answer: 'The Studio Test is the second stage of NID DAT. Candidates are brought to NID campuses to complete tasks involving material handling, clay model composition, 3D structure layout builds, and a presentation/interview.' },
      { question: 'Do I need an art portfolio for the interview?', answer: 'While not strictly mandatory for B.Des, bringing a well-maintained portfolio showcasing your sketches, models, or photography gives a massive positive impression during the personal interview.' }
    ],
    notifications: [
      { id: 'nid-notif-1', title: 'Prelims 2026 Admissions Portal Live', date: '2026-09-10', type: 'success', content: 'Registrations begin today on the official portal. Apply before the November 10 deadline.' },
      { id: 'nid-notif-2', title: 'Studio test schedule updated', date: '2026-03-05', type: 'info', content: 'Prelims qualifiers can download their Studio test admit cards now.' }
    ]
  },
  {
    id: 'uceed',
    name: 'UCEED',
    fullName: 'Undergraduate Common Entrance Exam for Design',
    streamId: 'any',
    conductedBy: 'IIT Bombay under the guidance of UCI Committee',
    eligibility: 'Passed Class 12 or equivalent in any stream (Science, Commerce, or Humanities) in the year of exam or previous year. Maximum of 2 attempts allowed.',
    frequency: 'Once a year (Usually January)',
    difficulty: 'High',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-11-05',
    examDate: '2026-01-18',
    syllabusOverview: 'Tests visualization and spatial ability, design sensitivity, observational capacity, logical thinking, analytical skills, and offline perspective drawing skills.',
    subjects: ['Part-A (Computer-Based Aptitude)', 'Part-B (Offline Sketching Test)'],
    preparationTips: [
      'Practice solving non-verbal logic problems, paper folds, and projection views.',
      'Develop strong speed under tight MCQ/NAT countdowns in Part-A.',
      'Master object scale sketching with clean light shadow renderings for Part-B.'
    ],
    resources: [
      { name: 'IIT UCEED official site', type: 'Website', link: '#' },
      { name: 'UCEED Prep Guide by IIT Alumni', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'UCEED Mock Test Series & Solution Guide', author: 'IIT Alumni Collective', utility: 'Perfect compilation of actual CBT patterns and design logic explanations.' },
      { title: 'Geometrical Drawing and Spatial Ability', author: 'Design Experts', utility: 'Ideal for building spatial reasoning and shape transformations.' }
    ],
    mockQuestions: [
      {
        id: 'uceed-q1',
        question: 'If a solid cylinder is cut by an inclined plane passing completely through its side walls (not intersecting the flat circular top or bottom), the shape of the resulting cross-section is a/an:',
        options: ['Circle', 'Ellipse', 'Parabola', 'Hyperbola'],
        correctIndex: 1,
        explanation: 'Cutting a cylinder with an inclined plane that cuts through all of its generator side walls creates an Ellipse.'
      },
      {
        id: 'uceed-q2',
        question: 'Which of the following font types is considered "Sans-Serif"?',
        options: ['Times New Roman', 'Georgia', 'Arial', 'Courier New'],
        correctIndex: 2,
        explanation: 'Arial does not have the small decorative structural lines (serifs) at the ends of its characters, classifying it as a Sans-Serif font.'
      }
    ],
    examPattern: {
      sections: 'Part-A: Computer based questions (NAT, MSQ, MCQ - 240 Marks). Part-B: Sketching subjective (60 Marks).',
      duration: '3 Hours total (Part-A: 2 Hours, Part-B: 1 Hour)',
      totalMarks: 300,
      markingScheme: 'Part-A has differential marking (negative marks exist for MCQs). Part-B has descriptive drawing marks.',
      format: 'CBT (Part-A) + Sketching on answer booklet (Part-B).'
    },
    detailedSyllabus: [
      { subject: 'Part-A (CBT)', chapters: ['Visualization, Projections & Views', 'Observation & Environmental Awareness', 'Analytical & Verbal Reasoning', 'Design Sensitivity & Font styling', 'Computer graphics fundamentals'] },
      { subject: 'Part-B (Drawing)', chapters: ['Perspective & Perspective grids', 'Object & Human Proportion scale', 'Composition Layout & Light Shadowing'] }
    ],
    timeline: [
      { phase: 'Phase 1: Spatial Aptitude Master', monthsLeft: '12-7 Months', focusArea: 'Practicing solid geometry projection puzzles, rotational folds, and design histories.', checklist: ['Solve 3D mental rotation blocks', 'Study typography types', 'Complete basic drawing exercises'] },
      { phase: 'Phase 2: Speed Drills for Part-A', monthsLeft: '6-2 Months', focusArea: 'Taking timed CBT tests, focusing heavily on zero negative error counts in MSQs and NAT.', checklist: ['Solve 20 past paper mock tests', 'Build design logic flashcards', 'Practice perspective drawing once a week'] },
      { phase: 'Phase 3: Part-B Sketching', monthsLeft: 'Last Month', focusArea: 'Mastering clean sketching structures, drawing perspective grids under 45-minute limits.', checklist: ['Complete 10 model sketches', 'Revise typography sheets', 'Review exam day materials'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'UCEED 2025 Paper A & B', downloadLink: '#', questionCount: 68 },
      { year: 2024, paperName: 'UCEED 2024 Question Booklet', downloadLink: '#', questionCount: 68 }
    ],
    acceptingColleges: [
      { collegeName: 'Industrial Design Centre (IDC), IIT Bombay', cutoffScore: 'Rank < 40', seatsOffered: '37', ranking: 'Rank #1 Design Program' },
      { collegeName: 'Department of Design, IIT Guwahati', cutoffScore: 'Rank < 65', seatsOffered: '56', ranking: 'Premier IIT Design School' },
      { collegeName: 'IIITDM Jabalpur', cutoffScore: 'Rank < 120', seatsOffered: '66', ranking: 'Design & Manufacturing Center' }
    ],
    cutoffs: [
      { category: 'IIT Bombay B.Des (Gen)', score: 'Rank < 38', year: '2025' },
      { category: 'IIT Guwahati B.Des (Gen)', score: 'Rank < 62', year: '2025' },
      { category: 'Part-A Mean Score (Qualifying)', score: '57.85 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'Is Part-B evaluated for all candidates?', answer: 'No. Part-B is evaluated only if the candidate secures a score equal to or higher than the qualifying cutoff mark in Part-A.' },
      { question: 'Can Arts and Commerce students get into IITs through UCEED?', answer: 'Yes. UCEED is open to all streams. Qualified candidates from any stream can join B.Des at IIT Bombay, IIT Guwahati, IIT Hyderabad, and IIITDM Jabalpur.' }
    ],
    notifications: [
      { id: 'uceed-notif-1', title: 'UCEED 2026 Registration Opened', date: '2026-10-01', type: 'success', content: 'IIT Bombay has released application forms on the official portal. Late fees apply after November 5.' },
      { id: 'uceed-notif-2', title: 'Part-A Qualifying Criteria update', date: '2025-11-15', type: 'info', content: 'Slight modification in the deviation formula for calculating Part-A qualifying thresholds.' }
    ]
  },
  {
    id: 'ceed',
    name: 'CEED',
    fullName: 'Common Entrance Examination for Design',
    streamId: 'any',
    conductedBy: 'IIT Bombay on behalf of Ministry of Education',
    eligibility: 'Completed a Bachelor\'s degree in Engineering, Architecture, Design, or Art (minimum 3 years post-10+2), or passed GD Art diploma (10+5 level). No age limit.',
    frequency: 'Once a year (January)',
    difficulty: 'High',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-11-12',
    examDate: '2026-01-18',
    syllabusOverview: 'Evaluates design aptitude, visual perception, aesthetic sensitivity, spatial ability, creative problem solving, and product sketching capability for Master\'s level studies.',
    subjects: ['Part-A (Objective CBT)', 'Part-B (Design & Sketching Paper)'],
    preparationTips: [
      'Build a strong professional design portfolio to complement your CEED score.',
      'Practice drawing product designs, ergonomics breakdowns, and exploded product views.',
      'Solve previous 10 years papers to understand qualitative design expectations.'
    ],
    resources: [
      { name: 'CEED official portal', type: 'Website', link: '#' },
      { name: 'Mastering CEED by Industrial Designers', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Product Design & Development', author: 'Karl T. Ulrich', utility: 'Unmatched book to understand design ergonomics and structural systems.' },
      { title: 'CEED Solved Papers with Creative feedback', author: 'Design Specialists', utility: 'Ideal for parsing what elements fetch high scores in Part-B.' }
    ],
    mockQuestions: [
      {
        id: 'ceed-q1',
        question: 'Which of the following manufacturing processes is most commonly used to produce hollow plastic bottles?',
        options: ['Injection Molding', 'Blow Molding', 'Extrusion', 'Thermoforming'],
        correctIndex: 1,
        explanation: 'Blow Molding is the standard industrial process used to manufacture hollow thin-walled thermoplastic containers like bottles.'
      },
      {
        id: 'ceed-q2',
        question: 'In UX design, the concept "Affordance" refers to:',
        options: ['The manufacturing price of a product', 'Visual clues that indicate how an object or interface should be used', 'The speed of transition animations', 'Color contrasting level'],
        correctIndex: 1,
        explanation: 'Affordance is a design concept representing property clues that show how users interact with an object (e.g. a physical button invites pushing).'
      }
    ],
    examPattern: {
      sections: 'Part-A: Computer based aptitude (150 Marks). Part-B: Sketching, product concept, user flow drawing (200 Marks).',
      duration: '3 Hours total (Part-A: 1 Hour, Part-B: 2 Hours)',
      totalMarks: 350,
      markingScheme: 'Part-A score is only qualifying; final CEED rank is based 25% on Part-A and 75% on Part-B.',
      format: 'CBT (Part-A) + Creative Subjective Sheet (Part-B).'
    },
    detailedSyllabus: [
      { subject: 'Part-A (Theory)', chapters: ['Visual perception & Form transformations', 'Ergonomics & Product safety standards', 'History of Art, Design, & Architecture', 'General Knowledge & creative trends'] },
      { subject: 'Part-B (Design Sheets)', chapters: ['Creative thinking & Lateral solutions', 'Product Sketching & Exploded parts', 'User Interface flow & App mockups', 'Human anatomy sketching in context'] }
    ],
    timeline: [
      { phase: 'Phase 1: Art and Industrial Theory', monthsLeft: '12-7 Months', focusArea: 'Mastering design history, manufacturing materials, and product assembly concepts.', checklist: ['Study injection molding details', 'Learn ergonomic measurements', 'Daily shading practice'] },
      { phase: 'Phase 2: Exploded view sketching', monthsLeft: '6-2 Months', focusArea: 'Mastering perspective drafting of hand tools, machinery parts, and daily products.', checklist: ['Draw exploded view of 20 machines', 'Practice UI user flows', 'Solve Part-A model tests'] },
      { phase: 'Phase 3: Portfolio & Speed Sheet', monthsLeft: 'Last Month', focusArea: 'Completing full 2-hour Part-B design sheet mocks. Perfecting presentation details.', checklist: ['Do 10 complete Part-B mock sheets', 'Collect final portfolio drawings', 'Review timing strategies'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'CEED 2025 Consolidated Solutions', downloadLink: '#', questionCount: 50 },
      { year: 2024, paperName: 'CEED 2024 Parts A & B Question Booklet', downloadLink: '#', questionCount: 50 }
    ],
    acceptingColleges: [
      { collegeName: 'IDC School of Design, IIT Bombay', cutoffScore: 'CEED Score > 450 (M.Des)', seatsOffered: '80', ranking: 'Rank #1 Master of Design' },
      { collegeName: 'Centre for Product Design & Mfg, IISc Bangalore', cutoffScore: 'CEED Score > 480', seatsOffered: '25', ranking: 'Advanced Product Design' },
      { collegeName: 'IIT Delhi Design Department', cutoffScore: 'CEED Score > 420', seatsOffered: '35', ranking: 'Top Creative Tech Masters' }
    ],
    cutoffs: [
      { category: 'IIT Bombay M.Des Admission - Gen', score: 'CEED Score > 462', year: '2025' },
      { category: 'Part-A Qualifying Cutoff - Gen', score: '44.52 Marks', year: '2025' },
      { category: 'IISc Bangalore (M.Des) Cutoff', score: 'CEED Score > 495', year: '2025' }
    ],
    faqs: [
      { question: 'Is the CEED scorecard useful for PhD admissions?', answer: 'Yes. Many premier research universities including IISc and IITs accept valid CEED scores for direct shortlisting of doctoral scholars in Design.' },
      { question: 'Does CEED offer direct job placements?', answer: 'No. CEED is purely an academic entrance examination. However, M.Des graduates from IITs are heavily recruited by elite global firms like Microsoft, Google, Samsung, and Tata Motors.' }
    ],
    notifications: [
      { id: 'ceed-notif-1', title: 'CEED 2026 Schedule Out', date: '2026-09-15', type: 'info', content: 'Online registrations start on September 25, 2026. The test will occur on January 18, 2027.' },
      { id: 'ceed-notif-2', title: 'Part-B evaluation norms updated', date: '2026-11-20', type: 'warning', content: 'The weighting for User Interface design elements in product questions has been slightly increased.' }
    ]
  },
  {
    id: 'ssc',
    name: 'SSC CGL',
    fullName: 'Staff Selection Commission Combined Graduate Level',
    streamId: 'any',
    conductedBy: 'Staff Selection Commission (Govt of India)',
    eligibility: 'Bachelor\'s Degree from a recognized university. Age limits vary by post (usually 18 to 32 years).',
    frequency: 'Once a year',
    difficulty: 'High',
    registrationStatus: 'Closed',
    registrationDeadline: '2026-07-24',
    examDate: '2026-10-12',
    syllabusOverview: 'Massive competitive curriculum covering detailed arithmetic, English grammar and composition, analytical reasoning, and extensive general studies (History, Science, Civics).',
    subjects: ['Quantitative Aptitude', 'Reasoning & Intelligence', 'English Comprehension', 'General Awareness (GK)'],
    preparationTips: [
      'Learn high-speed calculation hacks (Vedic maths) to finish quantitative puzzles fast.',
      'Syllabus is huge; create compact tables for historical dynasties, constitutional articles, and chemistry formulas.',
      'Accuracy is crucial: negative marks can easily break your final rank.'
    ],
    resources: [
      { name: 'SSC Official Recruitment Page', type: 'Website', link: '#' },
      { name: 'Kiran SSC CGL Chapterwise Solved papers', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'SSC Mathematics (Chapterwise)', author: 'Kiran Publications', utility: 'Comprehensive resource with 12000+ past year questions sorted by difficulty.' },
      { title: 'Objective General English', author: 'S.P. Bakshi', utility: 'Excellent guide to master error detection, voice change and narrations.' }
    ],
    mockQuestions: [
      {
        id: 'ssc-q1',
        question: 'A shopkeeper sells an article at a loss of 12.5%. If he had sold it for ₹52.50 more, he would have gained 25%. What is the cost price of the article?',
        options: ['₹120', '₹140', '₹160', '₹180'],
        correctIndex: 1,
        explanation: 'Difference in percentage = 25% - (-12.5%) = 37.5%. Given that 37.5% of CP = ₹52.50. Therefore, CP = 52.50 / 0.375 = ₹140.'
      },
      {
        id: 'ssc-q2',
        question: 'Which of the following articles of the Indian Constitution empowers the President to impose President\'s Rule in a state?',
        options: ['Article 352', 'Article 356', 'Article 360', 'Article 368'],
        correctIndex: 1,
        explanation: 'Article 356 deals with the imposition of President\'s Rule in a state in case of failure of constitutional machinery.'
      }
    ],
    examPattern: {
      sections: 'Tier 1: 4 sections (100 MCQs, 200 Marks). Tier 2: Mathematical, English, Reasoning & Computer Data entry modules.',
      duration: 'Tier 1: 1 Hour | Tier 2: 2.5 Hours',
      totalMarks: 390,
      markingScheme: 'Tier 1: -0.50 for incorrect. Tier 2: -1.0 for incorrect in Paper-1 modules.',
      format: 'Computer Based Test (CBT) multiple-tier format.'
    },
    detailedSyllabus: [
      { subject: 'Quantitative Aptitude', chapters: ['Percentages, Profit & Loss, Interest', 'Algebra, Geometry, & Mensuration', 'Trigonometry & Height-Distances', 'Data Interpretation charts'] },
      { subject: 'Reasoning & GK', chapters: ['Analogy, Classification, Coding-Decoding', 'Syllogisms & Blood Relations', 'History, Geography, Polity, Science', 'Current Affairs monthly logs'] },
      { subject: 'English', chapters: ['Spot the error, Fill in blanks', 'Synonyms, Antonyms, Idioms', 'Active-Passive voice, Narrations', 'Cloze test & Reading Comprehension'] }
    ],
    timeline: [
      { phase: 'Phase 1: Concept Drilling', monthsLeft: '9-5 Months', focusArea: 'Mastering basic shortcuts in math, reading all NCERT social science books (class 6-10).', checklist: ['Memorize tables up to 30', 'Complete basic grammar concepts', 'Cover Indian constitution highlights'] },
      { phase: 'Phase 2: Speed runs', monthsLeft: '4-2 Months', focusArea: 'Solve topic-wise previous year questions on SSC portals under tight sectional timers.', checklist: ['Solve 120 Kiran math pages', 'Take weekly GK capsules', 'Improve logical puzzle speed'] },
      { phase: 'Phase 3: Deep Mocking', monthsLeft: 'Last Month', focusArea: 'Taking complete Tier-1 mocks daily, identifying speed-traps to bypass in exam.', checklist: ['Write 22 full Tier-1 mocks', 'Refine computer typing skills', 'Revise GK lists'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'SSC CGL Tier-1 2025 Consolidated Shift 1', downloadLink: '#', questionCount: 100 },
      { year: 2024, paperName: 'SSC CGL Tier-2 2024 Paper 1', downloadLink: '#', questionCount: 150 }
    ],
    acceptingColleges: [
      { collegeName: 'Assistant Section Officer (CSS)', cutoffScore: 'Tier 2 Score > 315 / 390', seatsOffered: '1,200', ranking: 'Top Bureaucratic Desk Job' },
      { collegeName: 'Income Tax Inspector (CBDT)', cutoffScore: 'Tier 2 Score > 322', seatsOffered: '450', ranking: 'Highly Prestigious Field Job' },
      { collegeName: 'Excise Inspector (CBIC)', cutoffScore: 'Tier 2 Score > 308', seatsOffered: '2,200', ranking: 'Excellent Administrative Profile' }
    ],
    cutoffs: [
      { category: 'Tier-1 General Cutoff', score: '143.52 / 200 Marks', year: '2025' },
      { category: 'Tier-1 OBC Cutoff', score: '138.22 / 200 Marks', year: '2025' },
      { category: 'Tier-2 Inspector Post General', score: '312 / 390 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'What are the different tiers in SSC CGL?', answer: 'SSC CGL currently consists of Tier-1 (Qualifying CBT) and Tier-2 (Final score decider covering math, English, reasoning, computer knowledge, and a mandatory fast data entry typing test).' },
      { question: 'Is there a typing speed test required?', answer: 'Yes. In Tier-2, all posts require a qualifying data entry speed test of 2000 key depressions in 15 minutes (approx 27 words per minute).' }
    ],
    notifications: [
      { id: 'ssc-notif-1', title: 'CGL 2026 Notification Delay Advisory', date: '2026-06-15', type: 'warning', content: 'The official recruitment bulletin has been postponed by 2 weeks due to administrative re-allocations.' },
      { id: 'ssc-notif-2', title: 'Final Vacancy Matrix declared', date: '2026-08-01', type: 'success', content: 'Over 12,400 vacancies have been confirmed for the CGL 2026 cycle.' }
    ]
  },
  {
    id: 'banking',
    name: 'SBI PO & IBPS PO',
    fullName: 'Probationary Officers Bank Entrance Exam',
    streamId: 'any',
    conductedBy: 'State Bank of India (SBI) & Institute of Banking Personnel Selection',
    eligibility: 'Graduation degree in any discipline from a recognized university. Age between 21 to 30 years (relaxations apply).',
    frequency: 'Once a year (Usually Oct-Dec cycle)',
    difficulty: 'High',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-09-10',
    examDate: '2026-11-15',
    syllabusOverview: 'Intense speed and logic based examination centered around advanced reasoning puzzles, quick data analysis, and banking/financial awareness.',
    subjects: ['Quantitative Aptitude & DI', 'Reasoning & Computer Aptitude', 'English Language', 'General & Banking Awareness'],
    preparationTips: [
      'Data Interpretation is critical; learn mental calculations, percentages, and fractions speed hacks.',
      'Master high-speed logic puzzles like circular arrangements and building floors.',
      'Study financial awareness booklets, RBI policy mandates, and daily commercial news.'
    ],
    resources: [
      { name: 'IBPS Official Portal', type: 'Website', link: '#' },
      { name: 'SBI Careers Page', type: 'Website', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Quantitative Aptitude for Competitive Examinations', author: 'R.S. Aggarwal', utility: 'The base book to build strong arithmetic concepts.' },
      { title: 'A Complete Book on Data Interpretation & Analysis', author: 'Adda247', utility: 'Specifically mapped to cover bank mains high level charts.' }
    ],
    mockQuestions: [
      {
        id: 'bank-q1',
        question: 'What is the compound interest on a sum of ₹12,000 for 2 years at 10% per annum, compounded annually?',
        options: ['₹2,400', '₹2,520', '₹2,640', '₹2,760'],
        correctIndex: 1,
        explanation: 'Amount = P(1 + R/100)^t = 12000(1.1)^2 = 12000 * 1.21 = ₹14,520. Interest = Amount - Principal = 14520 - 12000 = ₹2,520.'
      },
      {
        id: 'bank-q2',
        question: 'Which of the following rates is the rate at which the Reserve Bank of India (RBI) lends money to commercial banks for short-term periods without collateral?',
        options: ['Repo Rate', 'Reverse Repo Rate', 'Bank Rate', 'Marginal Standing Facility (MSF) Rate'],
        correctIndex: 3,
        explanation: 'MSF rate is the emergency rate at which banks can borrow overnight from RBI without collateral, though up to a certain limit of their deposits.'
      }
    ],
    examPattern: {
      sections: 'Prelims: English (30q), Quant (35q), Reasoning (35q). Mains: Objective Core + Descriptive Writing.',
      duration: 'Prelims: 1 Hour (sectional timers) | Mains: 3.5 Hours',
      totalMarks: 250,
      markingScheme: '-0.25 negative marking for incorrect answers in both Prelims and Mains.',
      format: 'Computer Based Test (CBT) multi-phase format with subsequent Group Exercises & Interview.'
    },
    detailedSyllabus: [
      { subject: 'Quant & DI', chapters: ['Data Interpretation (Tables, Radar, Caselets)', 'Number Series & Quadratic Equations', 'Averages, Ratios, Partnerships', 'Probability & Mensuration rules'] },
      { subject: 'Reasoning Logic', chapters: ['Seating Arrangements (Circle, Linear, Floor)', 'Syllogisms & Inequality equations', 'Input-Output machines', 'Critical statement arguments', 'Coding-decoding patterns'] },
      { subject: 'Banking & GA', chapters: ['Banking History & RBI regulations', 'Monetary Policies & Currency systems', 'Economic Survey & Budget points', 'Financial current updates'] }
    ],
    timeline: [
      { phase: 'Phase 1: Calculation Velocity', monthsLeft: '8-5 Months', focusArea: 'Mastering math speed techniques, fraction conversions, and solving basic logic puzzles.', checklist: ['Do 50 simplified equations daily', 'Learn circular seating logics', 'Read daily financial news summary'] },
      { phase: 'Phase 2: Banking Awareness & Mains DI', monthsLeft: '4-2 Months', focusArea: 'Tackle highly complex Caselets and multi-variable logic arrangements. Note down core banking definitions.', checklist: ['Write 15 mains level sectionals', 'Memorize RBI guidelines', 'Build typing speed for description phase'] },
      { phase: 'Phase 3: Speed runs', monthsLeft: 'Last Month', focusArea: 'Taking daily Prelims mocks to optimize questions cleared per minute (target >75 questions).', checklist: ['Take 25 prelims mock tests', 'Review weak arithmetic areas', 'Stay calm and manage time rules'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'SBI PO Prelims Question Paper Code 1', downloadLink: '#', questionCount: 100 },
      { year: 2024, paperName: 'IBPS PO Mains consolidated', downloadLink: '#', questionCount: 155 }
    ],
    acceptingColleges: [
      { collegeName: 'State Bank of India (SBI)', cutoffScore: 'Mains Score > 88.5 / 250', seatsOffered: '2,000 (SBI PO)', ranking: 'Rank #1 Public Bank' },
      { collegeName: 'Punjab National Bank (PNB)', cutoffScore: 'Mains Score > 72.5 / 225', seatsOffered: '1,500', ranking: 'Top Commercial Bank' },
      { collegeName: 'Bank of Baroda (BoB)', cutoffScore: 'Mains Score > 75.0 / 225', seatsOffered: '1,200', ranking: 'Highly Progressive Bank' }
    ],
    cutoffs: [
      { category: 'SBI PO Prelims Gen', score: '58.5 / 100 Marks', year: '2025' },
      { category: 'IBPS PO Prelims Gen', score: '54.25 / 100 Marks', year: '2025' },
      { category: 'SBI PO Mains Gen (Obj + Desc)', score: '82.50 / 250 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'Is there a sectional cutoff in SBI PO?', answer: 'No. SBI PO has removed sectional cutoffs for both Prelims and Mains. Selection is based purely on the overall aggregate score.' },
      { question: 'What does descriptive writing contain in bank exams?', answer: 'Mains exams have a 30-minute online descriptive test containing 1 Letter writing and 1 Essay writing question, evaluated by a computer scoring system to check grammar and structural coherence.' }
    ],
    notifications: [
      { id: 'bank-notif-1', title: 'SBI PO 2026 Notification release delayed', date: '2026-08-20', type: 'info', content: 'SBI expected to release recruitment forms on September 4, 2026.' },
      { id: 'bank-notif-2', title: 'IBPS Calendar 2026 Published', date: '2026-01-10', type: 'success', content: 'Tentative schedules for PO, Clerk, and Specialist Officers are active on the portal.' }
    ]
  },
  {
    id: 'railways',
    name: 'RRB NTPC',
    fullName: 'Railway Recruitment Board Non-Technical Popular Categories',
    streamId: 'any',
    conductedBy: 'Railway Recruitment Boards (Ministry of Railways)',
    eligibility: 'Class 12 pass (undergraduate posts) or Bachelor\'s Degree (graduate posts) from a recognized university. Age between 18 to 33 years.',
    frequency: 'As advertised (Highly massive recruitment drives)',
    difficulty: 'Moderate',
    registrationStatus: 'Closed',
    registrationDeadline: '2026-05-10',
    examDate: '2026-09-18',
    syllabusOverview: 'General arithmetic, verbal/non-verbal reasoning logic, and a major focus on General Science and Indian Railway History.',
    subjects: ['Mathematics', 'General Intelligence & Reasoning', 'General Awareness (GK & Science)'],
    preparationTips: [
      'Focus heavily on general science (Physics, Chemistry, Life Sciences) up to class 10 level.',
      'Syllabus is math-centric; practice fast arithmetic tables and calculation shortcuts.',
      'Speed is your weapon - clear 100 questions in 90 minutes in CBT-1.'
    ],
    resources: [
      { name: 'RRB Official Recruitment Site', type: 'Website', link: '#' },
      { name: 'Speedy Railway General Science booklet', type: 'Book', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Railway General Science (Objective)', author: 'Speedy Publications', utility: 'Extremely popular booklet compiling 5000+ railway specific science facts.' },
      { title: 'Fast Track Objective Arithmetic', author: 'Rajesh Verma', utility: 'Ideal compilation of rapid math shortcuts for railway tests.' }
    ],
    mockQuestions: [
      {
        id: 'rrb-q1',
        question: 'Which of the following is the longest railway tunnel in India?',
        options: ['Pir Panjal Tunnel', 'T-80 Tunnel', 'Sangaldan Tunnel', 'Karbude Tunnel'],
        correctIndex: 0,
        explanation: 'The Pir Panjal Railway Tunnel is India\'s longest transportation railway tunnel, measuring 11.215 km long in Jammu & Kashmir.'
      },
      {
        id: 'rrb-q2',
        question: 'A train 150m long is running at a speed of 54 km/h. How much time will it take to cross a platform of length 250m?',
        options: ['20.5 seconds', '24.2 seconds', '26.6 seconds', '28.0 seconds'],
        correctIndex: 2,
        explanation: 'Total distance = Train length + Platform length = 150m + 250m = 400m. Speed = 54 km/h = 54 * (5/18) = 15 m/s. Time = Distance / Speed = 400 / 15 = 26.67 seconds.'
      }
    ],
    examPattern: {
      sections: 'CBT-1: Math (30q), Reasoning (30q), GA (40q - Total 100). CBT-2: Math (35), Reasoning (35), GA (50 - Total 120).',
      duration: '90 Minutes per CBT exam',
      totalMarks: 120,
      markingScheme: '-1/3 negative marking applies for incorrect answers in both CBT-1 and CBT-2 phases.',
      format: 'Computer Based Test (CBT) multi-phase format with subsequent typing/aptitude skills evaluations.'
    },
    detailedSyllabus: [
      { subject: 'Mathematics', chapters: ['Number Systems, Decimals, Fractions', 'LCM & HCF, Ratio & Proportions', 'Simple & Compound Interest, Mensuration', 'Time-Work, Speed-Distance, Algebra'] },
      { subject: 'General Intelligence', chapters: ['Analogies & Coding patterns', 'Syallogisms & Venn Diagram matrices', 'Data Sufficiency charts', 'Decision Making scenarios'] },
      { subject: 'General Awareness', chapters: ['Indian Railway History & Zones', 'General Science (Biology, Chemistry, Physics)', 'Indian Polity, History, & Geography', 'Current events & sports records'] }
    ],
    timeline: [
      { phase: 'Phase 1: Science & Math Basics', monthsLeft: '6-4 Months', focusArea: 'Mastering secondary school level NCERT Science textbooks. Building fast mental math.', checklist: ['Finish NCERT Science Class 9 & 10', 'Practice 30 arithmetic drills daily', 'Note down Indian railway zone maps'] },
      { phase: 'Phase 2: Question Database', monthsLeft: '3-1 Months', focusArea: 'Solve previous years railway recruitment board papers categorized by shifts.', checklist: ['Solve 2000 GK questions', 'Improve verbal deduction speed', 'Take bi-weekly speed tests'] },
      { phase: 'Phase 3: Speed runs', monthsLeft: 'Last Month', focusArea: 'Finetuning CBT timing. Solving 100 questions fast in 90 minutes with zero guesses.', checklist: ['Complete 15 online platform mocks', 'Review mistake logs', 'Avoid complex new puzzles'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'RRB NTPC CBT-1 2025 Shift A', downloadLink: '#', questionCount: 100 },
      { year: 2024, paperName: 'RRB Group D Consolidated Science Shift 1', downloadLink: '#', questionCount: 100 }
    ],
    acceptingColleges: [
      { collegeName: 'Station Master (Pay Level 6)', cutoffScore: 'CBT-2 Score > 88.5 + Aptitude', seatsOffered: '2,500', ranking: 'Top Executive Railway Post' },
      { collegeName: 'Commercial Apprentice (Level 6)', cutoffScore: 'CBT-2 Score > 91.2', seatsOffered: '400', ranking: 'Prestigious Administrative Post' },
      { collegeName: 'Goods Guard (Level 5)', cutoffScore: 'CBT-2 Score > 84.5', seatsOffered: '4,500', ranking: 'High Salary Field Career' }
    ],
    cutoffs: [
      { category: 'CBT-1 Gen Cutoff (Mumbai Zone)', score: '72.45 / 100 Marks', year: '2025' },
      { category: 'CBT-1 OBC Cutoff (Mumbai Zone)', score: '68.10 / 100 Marks', year: '2025' },
      { category: 'CBT-2 Station Master General', score: '84.20 / 120 Marks', year: '2025' }
    ],
    faqs: [
      { question: 'Is there any typing test for RRB NTPC?', answer: 'Yes, posts like Senior Clerk cum Typist and Junior Accounts Assistant require a qualifying typing speed of 30 wpm in English or 25 wpm in Hindi on computer systems.' },
      { question: 'How many railway zones are there in India?', answer: 'There are officially 19 Railway Zones (including Metro Railway Kolkata) under Indian Railways, each governed by its own recruitment sub-board.' }
    ],
    notifications: [
      { id: 'rrb-notif-1', title: 'CBT-1 Admit Cards Out', date: '2026-09-10', type: 'success', content: 'Railway recruitment board has activated download link portals for region wise admit card printouts.' },
      { id: 'rrb-notif-2', title: 'NTPC Vacancy Revision confirmed', date: '2026-04-12', type: 'info', content: 'Total vacancies for graduate and non-graduate tracks have been increased to 11,558.' }
    ]
  },
  {
    id: 'upsc',
    name: 'UPSC Civil Services',
    fullName: 'Union Public Service Commission Civil Services Examination',
    streamId: 'any',
    conductedBy: 'Union Public Service Commission (UPSC)',
    eligibility: 'Bachelor\'s Degree in any discipline from a recognized university. Age between 21 to 32 years (relaxations apply). Number of attempts: 6 (Gen), 9 (OBC), Unlimited (SC/ST).',
    frequency: 'Once a year (Usually June Prelims)',
    difficulty: 'Extreme',
    registrationStatus: 'Coming Soon',
    registrationDeadline: '2026-03-05',
    examDate: '2026-05-31',
    syllabusOverview: 'Deepest competitive curriculum checking extensive global history, national constitution and polity, geography, international diplomacy, macroeconomics, ethics, and essay writing.',
    subjects: ['General Studies (GS Paper 1)', 'Civil Services Aptitude Test (CSAT)', 'Mains Descriptive & Optional', 'Personality Interview'],
    preparationTips: [
      'Read and analyze editorial pages of leading newspapers daily to formulate objective arguments.',
      'Syllabus is massive; make self-notes on current schemes, dynamic environmental laws, and international issues.',
      'Practice writing descriptive essays (3 hours long) early during preparation.'
    ],
    resources: [
      { name: 'UPSC Official site', type: 'Website', link: '#' },
      { name: 'Mrunal Economy Lectures', type: 'Website', link: '#' }
    ],
    recommendedBooks: [
      { title: 'Indian Polity', author: 'M. Laxmikanth', utility: 'Mandatory handbook. Known as the Bible of Indian Polity.' },
      { title: 'A Brief History of Modern India', author: 'Rajiv Ahir (Spectrum)', utility: 'Excellent consolidation of Indian history and the freedom struggle.' },
      { title: 'Certificate Physical and Human Geography', author: 'G.C. Leong', utility: 'Best reference for physical geography maps and patterns.' }
    ],
    mockQuestions: [
      {
        id: 'upsc-q1',
        question: 'Under the Constitution of India, which of the following is NOT a fundamental duty?',
        options: [
          'To safeguard public property',
          'To protect and improve the natural environment',
          'To vote in public elections',
          'To develop scientific temper'
        ],
        correctIndex: 2,
        explanation: 'Voting in public elections is a constitutional/legal right, but it is NOT listed as one of the Eleven Fundamental Duties under Article 51A of the Constitution.'
      },
      {
        id: 'upsc-q2',
        question: 'The term "Capital Adequacy Ratio (CAR)", often seen in news regarding banking reforms, represents:',
        options: [
          'The maximum cash a bank can hold',
          'The ratio of a bank\'s capital to its risk-weighted assets',
          'The profit ratio of commercial lending',
          'The security deposit submitted to RBI'
        ],
        correctIndex: 1,
        explanation: 'Capital Adequacy Ratio (CAR) is the measure of a bank\'s capital expressed as a percentage of its risk-weighted credit exposure. It ensures banks can absorb a reasonable amount of loss.'
      }
    ],
    examPattern: {
      sections: 'Prelims: GS 1 (100q - 200m) & CSAT (80q - 200m). Mains: 9 Descriptive papers (1750m). Interview (275m).',
      duration: 'Prelims: 4 Hours (2 Hours per paper) | Mains: 27 Hours total over 5 days',
      totalMarks: 2025,
      markingScheme: 'Prelims GS: -0.66 per incorrect. CSAT: -0.83 per incorrect (CSAT is qualifying, requires 33%).',
      format: 'Prelims offline OMR multiple choice + Mains descriptive pen-paper offline.'
    },
    detailedSyllabus: [
      { subject: 'GS Paper 1 (Prelims)', chapters: ['Indian Polity, Constitution & Governance', 'Indian History, Heritage & Culture', 'Physical, Social & Economic Geography', 'Macroeconomics & Fiscal policies', 'Environment, Biodiversity & Science tech'] },
      { subject: 'CSAT (Prelims)', chapters: ['Comprehension & Interpersonal Skills', 'Logical Reasoning & Analytical blocks', 'Basic Numeracy (Class 10 level)', 'Data Sufficiency charts'] },
      { subject: 'Mains Descriptive (Core)', chapters: ['GS I: History, Society, Geography', 'GS II: Constitution, Polity, International Relations', 'GS III: Economy, Tech, Security, Environment', 'GS IV: Ethics, Integrity, & Aptitude cases'] }
    ],
    timeline: [
      { phase: 'Phase 1: Basic Foundation & Optional', monthsLeft: '18-12 Months', focusArea: 'Detailed reading of NCERTs (Class 6-12), choosing and completing the optional subject syllabus.', checklist: ['Complete standard NCERTs', 'Identify optional subject', 'Make daily newspaper notes'] },
      { phase: 'Phase 2: Mains Answer Writing', monthsLeft: '11-4 Months', focusArea: 'Daily practice writing concise answers to previous UPSC questions, integrating ethics and economy charts.', checklist: ['Write 2 answers daily', 'Study Laxmikanth completely', 'Finish Optional study files'] },
      { phase: 'Phase 3: Prelims Mode', monthsLeft: '3-0 Months', focusArea: 'Strict transition to objective testing: solving 50 full test GS papers, revising CSAT math puzzles.', checklist: ['Solve 45 GS full mocks', 'Perfect CSAT qualifying speed', 'Revise environmental treaties'] }
    ],
    pastPapers: [
      { year: 2025, paperName: 'UPSC Civil Services Prelims GS Paper 1', downloadLink: '#', questionCount: 100 },
      { year: 2024, paperName: 'UPSC GS Mains Paper II (Polity)', downloadLink: '#', questionCount: 20 }
    ],
    acceptingColleges: [
      { collegeName: 'Indian Administrative Service (IAS)', cutoffScore: 'Mains Rank < 100 (Gen)', seatsOffered: '180', ranking: 'Highest Elite Bureaucratic Post' },
      { collegeName: 'Indian Foreign Service (IFS)', cutoffScore: 'Mains Rank < 150', seatsOffered: '35', ranking: 'Elite Global Diplomatic Career' },
      { collegeName: 'Indian Police Service (IPS)', cutoffScore: 'Mains Rank < 250', seatsOffered: '200', ranking: 'Premier National Security Executive' }
    ],
    cutoffs: [
      { category: 'Prelims GS 1 (Gen) Cutoff', score: '75.30 / 200 Marks (37.6%)', year: '2024' },
      { category: 'Mains Written Cutoff (Gen)', score: '741 / 1750 Marks', year: '2024' },
      { category: 'Final Merit Cutoff (Gen)', score: '953 / 2025 Marks', year: '2024' }
    ],
    faqs: [
      { question: 'What is the CSAT exam and is it evaluated?', answer: 'CSAT (Paper 2) checks basic logical aptitude and math. It is strictly qualifying. You only need to secure a minimum of 33% (66 Marks) to pass. If you fail CSAT, your GS Paper 1 is not evaluated, regardless of your score.' },
      { question: 'What are optional subjects in UPSC Mains?', answer: 'Candidates must choose 1 Optional Subject (e.g. History, Sociology, Physics, Literature) from a list of 48, which comprises two papers worth a total of 500 marks, acting as a massive rank decider.' }
    ],
    notifications: [
      { id: 'upsc-notif-1', title: 'Civil Services Prelims 2026 Notification Out', date: '2026-02-12', type: 'success', content: 'Registrations are live on the UPSC online portal. Deadline for application submission is March 5, 2026.' },
      { id: 'upsc-notif-2', title: 'Admit Card downloads activated', date: '2026-05-10', type: 'info', content: 'Prelims call letters can be downloaded by entering registration IDs on the official UPSC site.' }
    ]
  }
];
