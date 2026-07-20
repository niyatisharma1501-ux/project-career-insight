export interface ScholarshipDetailed {
  id: string;
  name: string;
  fullName: string;
  provider: string;
  country: string; // e.g., "India", "USA", "UK", "Canada", "Global"
  degree: 'Undergraduate' | 'Postgraduate' | 'Diploma' | 'PhD' | 'High School';
  meritBased: boolean;
  needBased: boolean;
  isGovernment: boolean;
  privateBased: boolean;
  gender: 'All' | 'Female-only' | 'Male-only';
  category: 'All' | 'General' | 'Minority' | 'SC/ST/OBC' | 'Low Income' | 'Physically Challenged';
  streamId: 'science_pcm' | 'science_pcb' | 'commerce' | 'humanities' | 'vocational' | 'any';
  awardAmount: { INR: number; USD: number }; // Per Year
  awardAmountPeriod: string; // e.g. "Per Annum", "One-time Grant", "Full Tuition Waiver"
  eligibility: string[];
  requiredDocuments: string[];
  deadline: string;
  website: string;
  applicationSteps: string[];
  successRate: number; // e.g., 12 for 12%
  faqs: { question: string; answer: string }[];
  description: string;
}

export const SCHOLARSHIPS_DETAILED_POOL: ScholarshipDetailed[] = [
  {
    id: 'inspire_she_detailed',
    name: 'INSPIRE SHE',
    fullName: 'INSPIRE Scholarship for Higher Education',
    provider: 'Department of Science and Technology (DST), Govt. of India',
    country: 'India',
    degree: 'Undergraduate',
    meritBased: true,
    needBased: false,
    isGovernment: true,
    privateBased: false,
    gender: 'All',
    category: 'All',
    streamId: 'any',
    awardAmount: { INR: 80000, USD: 1000 },
    awardAmountPeriod: 'Per Annum',
    eligibility: [
      'Top 1% of CBSE or State Board exam scorers in Class 12.',
      'Must be pursuing regular Bachelor of Science (B.Sc.) or Integrated M.Sc. in natural or basic sciences.',
      'Age group must be between 17 to 22 years.'
    ],
    requiredDocuments: [
      'Class 12 Marksheet & Board Rank Certificate',
      'Class 10 Marksheet (for age proof)',
      'Admission Letter from college/university',
      'Endorsement Certificate signed by the College Principal/Director',
      'Aadhaar Card'
    ],
    deadline: '2026-12-31',
    website: 'https://online-inspire.gov.in',
    applicationSteps: [
      'Register on the official DST INSPIRE online portal.',
      'Fill out the basic personal, academic, and college enrollment details.',
      'Upload high-resolution scanned copies of required documents (Class 12 rank certificate, Principal endorsement).',
      'Submit the application online and download the generated PDF preview.',
      'Wait for the official cut-off list release and check application status on the dashboard.'
    ],
    successRate: 15,
    faqs: [
      {
        question: 'Are engineering or medicine students eligible for INSPIRE SHE?',
        answer: 'No, this scholarship is strictly for basic and natural sciences (e.g., Physics, Chemistry, Mathematics, Biology, Geology). Professional courses like B.Tech, MBBS, or B.Arch are not covered.'
      },
      {
        question: 'Is there a minimum marks condition in college to maintain this scholarship?',
        answer: 'Yes, scholars must maintain an aggregate of at least 60% marks or an equivalent CGPA in their semester exams every year to continue receiving the grant.'
      }
    ],
    description: 'A national flagship scheme to attract talented youngsters to basic science research, providing generous annual stipends and summer mentorship grants.'
  },
  {
    id: 'loreal_women_detailed',
    name: "L'Oréal India Women in Science",
    fullName: "L'Oréal India For Young Women in Science Scholarship",
    provider: "L'Oréal India CSR Initiative",
    country: 'India',
    degree: 'Undergraduate',
    meritBased: true,
    needBased: true,
    isGovernment: false,
    privateBased: true,
    gender: 'Female-only',
    category: 'Low Income',
    streamId: 'any',
    awardAmount: { INR: 250000, USD: 3000 },
    awardAmountPeriod: 'Total Course Grant',
    eligibility: [
      'Passed Class 12 Board Exams with minimum 85% aggregate in PCM or PCB.',
      'Maximum age of 19 years at the time of application.',
      'Annual family household income must be less than INR 6 Lakhs.'
    ],
    requiredDocuments: [
      'Class 10 & 12 Marksheets certified by Gazetted officer',
      'Valid Income Certificate issued by local government authority',
      'Aadhaar card or Government ID proof',
      'Parent/Guardian PAN Card',
      'Admission verification or Fee Receipt of active Undergraduate course'
    ],
    deadline: '2026-10-15',
    website: 'http://www.foryoungwomeninscience.co.in',
    applicationSteps: [
      'Submit the preliminary application on the L\'Oreal buddy4study web portal.',
      'Answer short essay questions outlining your career aspiration in science.',
      'Upload proof of parental income and academic scorecards.',
      'Shortlisted candidates will undergo a telephonic interview round with program managers.',
      'Finalists attend a jury presentation round (simulated or offline) for final selection.'
    ],
    successRate: 8,
    faqs: [
      {
        question: 'Is the award disbursed all at once or in installments?',
        answer: 'The award is disbursed in equal annual installments over the standard duration of the chosen undergraduate degree program, subject to passing certificates.'
      },
      {
        question: 'What happens if I change my major during college?',
        answer: 'The change of major must be officially reported. If the new major is still within the Science, Technology, Engineering, or Mathematics (STEM) domain, the scholarship is preserved upon approval.'
      }
    ],
    description: 'Empowers deserving young women who face economic hardships to pursue their academic dreams in medical, engineering, or pure scientific domains.'
  },
  {
    id: 'chevening_detailed',
    name: 'Chevening Scholarship',
    fullName: 'UK Chevening Master Fellowship Program',
    provider: 'Foreign, Commonwealth & Development Office, UK Government',
    country: 'UK',
    degree: 'Postgraduate',
    meritBased: true,
    needBased: false,
    isGovernment: true,
    privateBased: false,
    gender: 'All',
    category: 'All',
    streamId: 'any',
    awardAmount: { INR: 3200000, USD: 38000 },
    awardAmountPeriod: 'Full Tuition & Living stipend',
    eligibility: [
      'Must have an undergraduate degree equivalent to an upper second-class 2:1 honors degree in the UK.',
      'Minimum of two years (2,800 hours) of formal work or leadership experience.',
      'Must apply to three different eligible UK university courses and receive an unconditional offer by the deadline.'
    ],
    requiredDocuments: [
      'Four extensive leadership & networking essay responses',
      'Two professional/academic reference letters',
      'Undergraduate academic transcripts & Degree Certificate',
      'Passport (valid international travel documentation)',
      'Unconditional admission offer letter from at least one UK university'
    ],
    deadline: '2026-11-05',
    website: 'https://www.chevening.org',
    applicationSteps: [
      'Fill out the extensive online profile application on the Chevening portal.',
      'Draft and refine the four mandatory essays on Leadership, Networking, Study Plans, and Career Trajectory.',
      'List three UK Master course choices in order of preference.',
      'Shortlisted applicants undergo an in-person panel interview at the British Embassy or High Commission.',
      'Submit university unconditional offer letters by June for final fellowship confirmation.'
    ],
    successRate: 3,
    faqs: [
      {
        question: 'Is there a requirement to return to my home country after the course?',
        answer: 'Yes, Chevening is a leadership fellowship that requires all recipients to return to their country of citizenship for a minimum of two years after completing their degree.'
      },
      {
        question: 'Does Chevening cover English language proficiency tests like IELTS?',
        answer: 'While Chevening no longer enforces its own English test requirement, you must meet the individual UK universities requirements, which you must fund independently.'
      }
    ],
    description: 'The UK Government’s global scholarship program offering future leaders the unique opportunity to study a one-year Master’s degree with full financial coverage.'
  },
  {
    id: 'tata_endowment_detailed',
    name: 'J.N. Tata Endowment Loan',
    fullName: 'J.N. Tata Endowment for the Higher Education of Indians',
    provider: 'Tata Trusts',
    country: 'Global',
    degree: 'Postgraduate',
    meritBased: true,
    needBased: true,
    isGovernment: false,
    privateBased: true,
    gender: 'All',
    category: 'General',
    streamId: 'any',
    awardAmount: { INR: 1000000, USD: 12000 },
    awardAmountPeriod: 'One-time Loan Grant with Interest waiver',
    eligibility: [
      'Indian citizenship with age not exceeding 45 years.',
      'Graduates from a recognized Indian university with a consistent top academic track record.',
      'Must be planning to study specialized Masters, PG Diploma, or PhD programs abroad.'
    ],
    requiredDocuments: [
      'Scanned copy of official Statement of Purpose (SOP)',
      'Letter of Recommendation (LOR) from two senior university professors',
      'Detailed course curriculum and fee structure estimate',
      'Academic transcripts of Bachelor degree',
      'Co-applicant/Guarantor income tax returns'
    ],
    deadline: '2026-04-15',
    website: 'https://www.tatatrusts.org',
    applicationSteps: [
      'Create an account on the Tata Trusts portal during active cycles.',
      'Fill the personal credentials and detailed academic history grids.',
      'Take an online thinking-skills/reasoning assessment test on the platform.',
      'Attend a technical and personal interview with subject matter experts in Mumbai.',
      'Secure the loan agreement with co-applicant signature once selected.'
    ],
    successRate: 18,
    faqs: [
      {
        question: 'Is this scholarship a pure grant or does it have to be repaid?',
        answer: 'It is a loan scholarship. The amount is completely interest-free during the study period. Repayment begins in equal annual installments starting from the second year post-graduation.'
      },
      {
        question: 'Can I get a travel grant in addition to this loan?',
        answer: 'Yes! JN Tata Endowment selectees are also automatically screened for supplementary travel grants and gift scholarships worth up to INR 7.5 Lakhs based on performance.'
      }
    ],
    description: 'A historic loan scholarship program assisting outstanding Indian graduates in securing premium postgraduate training at top universities worldwide.'
  },
  {
    id: 'reliance_undergrad_detailed',
    name: 'Reliance Foundation Scholarship',
    fullName: 'Reliance Foundation Undergraduate Scholarship',
    provider: 'Reliance Foundation',
    country: 'India',
    degree: 'Undergraduate',
    meritBased: true,
    needBased: true,
    isGovernment: false,
    privateBased: true,
    gender: 'All',
    category: 'Low Income',
    streamId: 'any',
    awardAmount: { INR: 200000, USD: 2400 },
    awardAmountPeriod: 'Total Course Support',
    eligibility: [
      'Must be an Indian citizen currently enrolled in first-year regular undergraduate studies.',
      'Passed Class 12 Board Exams with minimum 60% aggregate score.',
      'Annual household income must be less than INR 15 Lakhs (Preference given to below 2.5 Lakhs).'
    ],
    requiredDocuments: [
      'Class 12 Marks Sheet copy',
      'Valid Family Income Certificate (issued by competent authority like Tehsildar/SDM)',
      'Domicile or Residence Certificate',
      'Current college admission proof (Bonafide Student Certificate)',
      'Aadhaar card'
    ],
    deadline: '2026-10-31',
    website: 'https://www.reliancefoundation.org',
    applicationSteps: [
      'Apply online through the Reliance Foundation scholarship portal.',
      'Complete a mandatory online diagnostic aptitude assessment (duration: 60 mins).',
      'Upload the family income slips and academic documents.',
      'Applications undergo rigorous multi-stage screening.',
      'Final lists are announced, and scholarship amounts are credited directly to student bank accounts via DBT.'
    ],
    successRate: 10,
    faqs: [
      {
        question: 'What topics are covered in the online aptitude test?',
        answer: 'The test covers basic quantitative reasoning, verbal ability, analytical thinking, and mental awareness. There is no negative marking.'
      },
      {
        question: 'Does this cover vocational diploma programs?',
        answer: 'No, this specific scheme is only for full-time regular degree courses like BA, B.Sc, B.Com, BBA, BCA, B.Tech, etc.'
      }
    ],
    description: 'Supports bright undergraduate students from diverse backgrounds, providing financial security and access to a vibrant alumni peer-mentorship network.'
  },
  {
    id: 'fulbright_foreign_detailed',
    name: 'Fulbright Foreign Student Program',
    fullName: 'Fulbright-Nehru Master Fellowships',
    provider: 'United States-India Educational Foundation (USIEF)',
    country: 'USA',
    degree: 'Postgraduate',
    meritBased: true,
    needBased: false,
    isGovernment: true,
    privateBased: false,
    gender: 'All',
    category: 'All',
    streamId: 'any',
    awardAmount: { INR: 4500000, USD: 54000 },
    awardAmountPeriod: 'Per Annum (Tuition + J-1 Visa Support)',
    eligibility: [
      'Must be an Indian citizen residing in India with a bachelor’s degree from a recognized institution (min 55% aggregate).',
      'Must have at least three years of professional full-time work experience in the chosen field.',
      'Must demonstrate strong leadership qualities and dedication to community service.'
    ],
    requiredDocuments: [
      'Three detailed letters of reference uploaded on USIEF portal',
      'Official TOEFL or IELTS score card',
      'Undergraduate transcripts and degree certificate translation',
      'Extensive study/research objectives statement (SOP)',
      'Writing sample (critical for humanities & research disciplines)'
    ],
    deadline: '2026-05-15',
    website: 'https://www.usief.org.in',
    applicationSteps: [
      'Submit the Fulbright-Nehru fellowship application online before May.',
      'Provide valid TOEFL/IELTS and GRE score details (if applicable).',
      'Shortlisted applicants are invited for an intensive panel interview with American and Indian experts.',
      'Selected candidates are nominated to various top-tier US universities by the IIE network.',
      'Obtain J-1 visa clearance and attend pre-departure orientation sessions.'
    ],
    successRate: 2,
    faqs: [
      {
        question: 'Can I stay back in the US to work after my Fulbright Master degree?',
        answer: 'Fulbright fellows travel on a J-1 Exchange Visitor Visa. This visa is subject to the two-year home residency rule, requiring you to return to India to share your knowledge for at least 2 years before moving.'
      },
      {
        question: 'Is medical insurance included in this fellowship?',
        answer: 'Yes! All Fulbright scholars are covered under the accident and sickness program for exchanges (ASPE) guidelines sponsored by the US Department of State.'
      }
    ],
    description: 'One of the most competitive international academic exchange initiatives in the world, enabling Indian scholars to pursue master’s study in leading US universities.'
  },
  {
    id: 'post_matric_scst_detailed',
    name: 'Post Matric Scholarship SC/ST/OBC',
    fullName: 'Government Post Matric Scholarship Scheme for SC/ST/OBC Students',
    provider: 'Ministry of Social Justice & Empowerment, Govt of India',
    country: 'India',
    degree: 'Undergraduate',
    meritBased: false,
    needBased: true,
    isGovernment: true,
    privateBased: false,
    gender: 'All',
    category: 'SC/ST/OBC',
    streamId: 'any',
    awardAmount: { INR: 65000, USD: 780 },
    awardAmountPeriod: 'Per Annum (Course fee + maintenance allowance)',
    eligibility: [
      'Must belong to Scheduled Caste (SC), Scheduled Tribe (ST) or Other Backward Classes (OBC) category.',
      'Enrolled in recognized post-matriculation courses (Class 11, 12, Diploma, UG, or PG levels).',
      'Annual parental income must not exceed INR 2.5 Lakhs (SC/ST) or INR 1.5 Lakhs (OBC).'
    ],
    requiredDocuments: [
      'Caste/Community Certificate issued by authorized Revenue officer',
      'Official Parental Income Certificate',
      'Class 10 & 12 passing certificates and marksheets',
      'Active Student Fee Receipt and College ID Card',
      'Aadhaar-linked Bank Account details for Direct Benefit Transfer (DBT)'
    ],
    deadline: '2026-11-30',
    website: 'https://scholarships.gov.in',
    applicationSteps: [
      'Register on the National Scholarship Portal (NSP).',
      'Verify Aadhaar details and generate student login credentials.',
      'Fill up the state-specific scheme details (Post Matric Scholarship).',
      'Upload caste, income, and previous marks cards.',
      'Submit the application for verification by institute nodal officers followed by district welfare screening.'
    ],
    successRate: 65,
    faqs: [
      {
        question: 'What is the role of Aadhaar-linked bank accounts?',
        answer: 'Since the funds are disbursed using Direct Benefit Transfer (DBT), the scholarship amount will only credit to the specific bank account linked to your Aadhaar number at the NPCI mapper.'
      },
      {
        question: 'Can I apply for another state scholarship simultaneously?',
        answer: 'No, students are strictly prohibited from receiving benefits from multiple scholarship schemes for the same course. Doing so will result in immediate cancellation and recovery penalties.'
      }
    ],
    description: 'A major social welfare scheme that covers up to 100% of study tuition and provides monthly maintenance stipends to historically disadvantaged students.'
  },
  {
    id: 'pragati_scholarship_detailed',
    name: 'AICTE Pragati Scholarship',
    fullName: 'AICTE Pragati Scholarship Scheme for Girl Students',
    provider: 'All India Council for Technical Education (AICTE)',
    country: 'India',
    degree: 'Diploma',
    meritBased: true,
    needBased: true,
    isGovernment: true,
    privateBased: false,
    gender: 'Female-only',
    category: 'All',
    streamId: 'vocational',
    awardAmount: { INR: 50000, USD: 600 },
    awardAmountPeriod: 'Per Annum for max 3-4 years',
    eligibility: [
      'Limited to maximum two female children per family.',
      'Admitted in the first year of regular Degree/Diploma technical course in AICTE-approved institutions.',
      'Annual household income must not exceed INR 8 Lakhs.'
    ],
    requiredDocuments: [
      'Class 10 & 12 Marksheets copy',
      'Annual Family Income Certificate copy in prescribed format',
      'AICTE college admission receipt showing state counseling entry',
      'Declaration form confirming maximum 2 girl child limit',
      'Aadhaar card and cancelled bank cheque'
    ],
    deadline: '2026-12-15',
    website: 'https://www.aicte-india.org',
    applicationSteps: [
      'Register as a new candidate on the National Scholarship Portal (NSP).',
      'Fill in personal details, select "AICTE Pragati" under the Central Schemes tab.',
      'Enter specific high-school roll numbers and college counsel IDs.',
      'Submit physical verification copies directly to your college administrator.',
      'Monitor state/national level merit rank charts published on AICTE web domain.'
    ],
    successRate: 30,
    faqs: [
      {
        question: 'Does this cover tuition fee or other expenses too?',
        answer: 'The award is a consolidated amount of INR 50,000 per year, which can be utilized for payment of college tuition fees, purchase of books, computers, equipment, or hostel boarding charges.'
      },
      {
        question: 'What is the selection criteria if multiple applicants have the same marks?',
        answer: 'Selection is based on merit in the qualifying board exam. In case of ties, candidates with lower family income are prioritized, followed by age seniority.'
      }
    ],
    description: 'A specialized central scheme promoting technical and vocational education for young girls, minimizing high dropout rates in engineering and polytechnic diplomas.'
  },
  {
    id: 'viterbi_miter_detailed',
    name: 'Viterbi Masters Fellowship',
    fullName: 'USC Viterbi Dean’s Graduate Fellowship in Engineering',
    provider: 'USC Viterbi School of Engineering',
    country: 'USA',
    degree: 'Postgraduate',
    meritBased: true,
    needBased: false,
    isGovernment: false,
    privateBased: true,
    gender: 'All',
    category: 'All',
    streamId: 'science_pcm',
    awardAmount: { INR: 3800000, USD: 45000 },
    awardAmountPeriod: 'First Year Merit Award',
    eligibility: [
      'Must have applied for full-time Master of Science (M.S.) program in USC Viterbi School.',
      'Exemplary undergraduate GPA (typically equivalent to top 5% of class) in Physics, Math, or Computer Engineering.',
      'Outstanding GRE quantitative scores and strong coding portfolio.'
    ],
    requiredDocuments: [
      'USC Graduate Application (with transcripts of Bachelor degree)',
      'Formal GRE general test results',
      'Curriculum Vitae (CV) and github portfolio links',
      'Two highly detailed recommendation letters'
    ],
    deadline: '2026-01-15',
    website: 'https://viterbischool.usc.edu',
    applicationSteps: [
      'Submit the regular USC MS Engineering application online by January 15.',
      'No separate fellowship application is required; all applicants are screened automatically.',
      'Prepare high-impact essays detailing technical research and engineering contributions.',
      'Wait for the formal admission package containing fellowship award notifications.',
      'Accept or reject the offer by April 15 along with deposit confirmation.'
    ],
    successRate: 5,
    faqs: [
      {
        question: 'Can I combine this with a Graduate Assistantship (TA/RA)?',
        answer: 'Yes! Recipients of the Dean’s Graduate Fellowship frequently apply for or secure hourly Research Assistant or Teaching Assistant positions in their second semester to cover remaining expenses.'
      },
      {
        question: 'Does this apply to part-time or online students?',
        answer: 'No, this fellowship is reserved strictly for full-time, on-campus students enrolled in standard master degree programs.'
      }
    ],
    description: 'Recognizes outstanding graduate engineers worldwide and provides substantial tuition coverage at the prestigious USC Viterbi campus in Los Angeles.'
  },
  {
    id: 'vanier_canada_detailed',
    name: 'Vanier Canada Graduate',
    fullName: 'Vanier Canada Graduate Scholarship (Vanier CGS)',
    provider: 'Government of Canada',
    country: 'Canada',
    degree: 'PhD',
    meritBased: true,
    needBased: false,
    isGovernment: true,
    privateBased: false,
    gender: 'All',
    category: 'All',
    streamId: 'any',
    awardAmount: { INR: 3000000, USD: 36000 },
    awardAmountPeriod: 'Per Annum for 3 Years',
    eligibility: [
      'Must be nominated by only one Canadian institution that has a Vanier CGS allocation quota.',
      'Must be pursuing a full-time doctoral (PhD) program (or joint graduate degree like MD/PhD).',
      'Exceptional research potential, outstanding academic record, and proven leadership qualities.'
    ],
    requiredDocuments: [
      'Canadian Common CV (CCV)',
      'Two major research essays (Research Proposal & Project Bibliography)',
      'Three referee assessment letters',
      'Two leadership contribution letters',
      'Complete undergraduate and postgraduate academic transcripts'
    ],
    deadline: '2026-11-01',
    website: 'https://vanier.gc.ca',
    applicationSteps: [
      'Contact a supervisor or admissions director at an eligible Canadian university to secure nomination.',
      'Complete the full Vanier CGS research proposal application on ResearchNet.',
      'Acquire two letters of support highlighting leadership achievements.',
      'Submit the finalized dossier for internal university committee evaluation before October.',
      'Selected nominee files are forwarded to the federal Canadian government secretariat for final scholarship award.'
    ],
    successRate: 6,
    faqs: [
      {
        question: 'Is this scholarship open to international students?',
        answer: 'Yes! The Vanier Canada Graduate Scholarship is open to Canadian citizens, permanent residents of Canada, and international students.'
      },
      {
        question: 'What are the main assessment criteria?',
        answer: 'Applications are graded based on three equally weighted pillars: Academic Excellence (33.3%), Research Potential (33.3%), and Leadership ability (33.3%).'
      }
    ],
    description: 'Attracts and retains world-class doctoral students by supporting those who demonstrate both leadership skills and a high standard of scholarly achievement in graduate studies.'
  }
];
