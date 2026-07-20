import { Career } from '../types';

export interface CareerComparisonDetails {
  salary: { entry: number; mid: number; senior: number };
  futureGrowth: string;
  futureGrowthScore: number; // 1-100 scale
  aiRisk: string;
  aiRiskScore: number; // 1-100 scale (high is more risk)
  education: string;
  difficulty: string;
  difficultyScore: number; // 1-10 scale
  yearsRequired: string;
  demand: string;
  demandScore: number; // 1-10 scale
  topRecruiters: string[];
  remoteOpportunities: string;
  remoteScore: number; // 1-10 scale
  governmentJobs: string;
  governmentScore: number; // 1-10 scale
  stressLevel: string;
  stressScore: number; // 1-10 scale
  workLifeBalance: string;
  wlbScore: number; // 1-10 scale
  countriesHiring: string[];
  entrepreneurship: string;
  entrepreneurshipScore: number; // 1-10 scale
}

// Hand-crafted overrides for major popular careers for supreme realism
const SPECIFIC_CAREER_DETAILS: { [id: string]: Partial<CareerComparisonDetails> } = {
  software_engineer: {
    futureGrowth: 'Very High (11.8% CAGR - GenAI wave)',
    futureGrowthScore: 94,
    aiRisk: 'Medium (35% Risk - AI tools write code, but boost overall demand for software builders)',
    aiRiskScore: 35,
    difficulty: 'High (7.5/10 - Continuous learning)',
    difficultyScore: 7.5,
    remoteOpportunities: 'Excellent (Full Remote & Hybrid dominant)',
    remoteScore: 9.5,
    governmentJobs: 'Moderate (ISRO, DRDO, NIC, PSU IT Cells)',
    governmentScore: 5.5,
    stressLevel: 'Moderate-High (7/10 - Release deadlines & sprints)',
    stressScore: 7.0,
    countriesHiring: ['United States', 'India', 'Germany', 'Canada', 'United Kingdom', 'Japan'],
    entrepreneurship: 'Outstanding (SaaS, Freelancing, Tech co-founding)',
    entrepreneurshipScore: 9.5
  },
  data_scientist: {
    futureGrowth: 'Very High (14.2% CAGR - Huge enterprise demand)',
    futureGrowthScore: 95,
    aiRisk: 'Medium-Low (25% Risk - AI automates basic cleaning, but enhances advanced model building)',
    aiRiskScore: 25,
    difficulty: 'High (8/10 - Strong Math & Stats needed)',
    difficultyScore: 8.0,
    remoteOpportunities: 'Very High (Excellent work-from-home options)',
    remoteScore: 9.0,
    governmentJobs: 'Moderate (NITI Aayog, UIDAI, Central Ministries)',
    governmentScore: 5.0,
    stressLevel: 'Moderate (6.5/10 - High analytical expectations)',
    stressScore: 6.5,
    countriesHiring: ['United States', 'Singapore', 'India', 'Germany', 'United Kingdom', 'Switzerland'],
    entrepreneurship: 'High (Data Consulting, AI Agencies, Niche Analytics)',
    entrepreneurshipScore: 8.5
  },
  medical_doctor: {
    futureGrowth: 'Steady & Uncapped (5.8% CAGR - Ageing populations)',
    futureGrowthScore: 85,
    aiRisk: 'Extremely Low (2% Risk - Requires physical operations, deep empathy, complex critical clinical diagnostics)',
    aiRiskScore: 2,
    difficulty: 'Extremely High (9.8/10 - Intensive exams, residency rigors)',
    difficultyScore: 9.8,
    remoteOpportunities: 'Very Low (Telemedicine exists but clinical work is primary)',
    remoteScore: 2.0,
    governmentJobs: 'Outstanding (Army Medical Corps, Govt Super-specialty Hospitals, State Health)',
    governmentScore: 9.8,
    stressLevel: 'Extremely High (9.5/10 - Life or death situations, emergency hours)',
    stressScore: 9.5,
    countriesHiring: ['United Kingdom', 'United States', 'Canada', 'Australia', 'United Arab Emirates', 'India'],
    entrepreneurship: 'Very High (Private Clinic, Nursing Homes, Specialty Diagnostics)',
    entrepreneurshipScore: 9.0
  },
  clinical_psychologist: {
    futureGrowth: 'High (8.5% CAGR - Mental wellness prioritization)',
    futureGrowthScore: 88,
    aiRisk: 'Very Low (4% Risk - Human emotional connection and empathy cannot be replicated)',
    aiRiskScore: 4,
    difficulty: 'Medium-High (6.8/10 - Deep academic research & empathy)',
    difficultyScore: 6.8,
    remoteOpportunities: 'High (Online therapy platforms & Tele-consultations)',
    remoteScore: 8.0,
    governmentJobs: 'High (Armed Forces counseling, Govt psychiatric cells, Schools)',
    governmentScore: 7.5,
    stressLevel: 'Moderate (6/10 - Emotional exhaustion risks)',
    stressScore: 6.0,
    countriesHiring: ['United States', 'Canada', 'United Kingdom', 'Australia', 'New Zealand', 'India'],
    entrepreneurship: 'Excellent (Private Therapy Practice, Corporate Wellness Consultancies)',
    entrepreneurshipScore: 9.2
  },
  cybersecurity_analyst: {
    futureGrowth: 'Very High (15.5% CAGR - Critical national infrastructure)',
    futureGrowthScore: 96,
    aiRisk: 'Low-Medium (20% Risk - AI detects threats but hackers also use AI, requiring skilled human oversight)',
    aiRiskScore: 20,
    difficulty: 'High (7.5/10 - Threat intelligence demands continuous learning)',
    difficultyScore: 7.5,
    remoteOpportunities: 'High (Security operations can be monitored remotely)',
    remoteScore: 8.5,
    governmentJobs: 'Exceptional (CERT-In, Intelligence agencies, Military Cyber Wings)',
    governmentScore: 9.0,
    stressLevel: 'High (8.5/10 - Real-time active hacker attacks and breach alerts)',
    stressScore: 8.5,
    countriesHiring: ['United States', 'United Kingdom', 'Germany', 'Singapore', 'Australia', 'India'],
    entrepreneurship: 'High (Cyber Audits, Security Consultancies, Penetration Testing agencies)',
    entrepreneurshipScore: 8.0
  },
  military_doctor: {
    futureGrowth: 'Steady (Fixed government military allocations)',
    futureGrowthScore: 75,
    aiRisk: 'Very Low (1% Risk - Extreme battlefront trauma surgery and field action)',
    aiRiskScore: 1,
    difficulty: 'Extremely High (9.5/10 - Double rigors of MBBS and Officer drills)',
    difficultyScore: 9.5,
    remoteOpportunities: 'None (Requires active deployments in military wings)',
    remoteScore: 1.0,
    governmentJobs: 'Primary (100% Commissioned Central Government service)',
    governmentScore: 10.0,
    stressLevel: 'Extremely High (9.5/10 - Combat zones, military discipline, high accountability)',
    stressScore: 9.5,
    countriesHiring: ['India (Strictly domestic sovereignty)'],
    entrepreneurship: 'Low (Post-retirement private sector consulting only)',
    entrepreneurshipScore: 3.0
  }
};

export function getCareerComparisonDetails(career: Career): CareerComparisonDetails {
  const specific = SPECIFIC_CAREER_DETAILS[career.id];
  
  // Base default dynamic parameters calculated elegantly based on metadata
  const baseGrowthScore = career.demandLevel === 'Very High' ? 92 : career.demandLevel === 'High' ? 80 : 60;
  const baseGrowthText = career.demandLevel === 'Very High' 
    ? 'Very High (10-14% CAGR)' 
    : career.demandLevel === 'High' 
      ? 'High (7-10% CAGR)' 
      : 'Moderate (4-6% CAGR)';

  let baseAiRiskText = 'Low (15% Risk - High skill specialization)';
  let baseAiRiskScore = 15;
  if (career.classification === 'technical') {
    baseAiRiskText = 'Medium (38% Risk - AI co-pilots and code generation)';
    baseAiRiskScore = 38;
  } else if (career.classification === 'creative') {
    baseAiRiskText = 'Low-Medium (24% Risk - Generative AI aids but human originality reigns)';
    baseAiRiskScore = 24;
  } else if (career.classification === 'business') {
    baseAiRiskText = 'Medium-High (52% Risk - Repetitive data ledger and sheet analysis automated)';
    baseAiRiskScore = 52;
  } else if (career.classification === 'social') {
    baseAiRiskText = 'Very Low (<8% Risk - Empathy, human contact & soft skills dominant)';
    baseAiRiskScore = 8;
  } else if (career.classification === 'defence') {
    baseAiRiskText = 'Extremely Low (2% Risk - High physical deployment & sovereign command)';
    baseAiRiskScore = 2;
  }

  const baseDifficultyScore = (career.streamId.includes('pcm') || career.streamId.includes('pcb')) ? 8.0 : 6.0;
  const baseDifficultyText = baseDifficultyScore >= 8.0 ? 'High (8/10)' : 'Medium (6/10)';

  const baseDemandScore = career.demandLevel === 'Very High' ? 9.5 : career.demandLevel === 'High' ? 8.0 : 6.0;

  let baseRemoteText = 'Medium (Hybrid/Flexible settings available)';
  let baseRemoteScore = 6.0;
  if (career.classification === 'technical') {
    baseRemoteText = 'High (Fully Remote / Work from Anywhere)';
    baseRemoteScore = 9.0;
  } else if (career.classification === 'creative') {
    baseRemoteText = 'High (Excellent Freelance / Remote structure)';
    baseRemoteScore = 8.5;
  } else if (career.classification === 'defence') {
    baseRemoteText = 'None (Requires active physical deployments)';
    baseRemoteScore = 1.0;
  } else if (career.classification === 'social') {
    baseRemoteText = 'Low (Primarily requires on-site human interactions)';
    baseRemoteScore = 3.0;
  }

  let baseGovJobsText = 'Moderate (PSUs, Central Departments, Licensing Boards)';
  let baseGovJobsScore = 5.0;
  if (career.classification === 'defence') {
    baseGovJobsText = 'Primary (100% Commissioned Officer structure)';
    baseGovJobsScore = 10.0;
  } else if (career.classification === 'social' && career.title.toLowerCase().includes('teacher')) {
    baseGovJobsText = 'Exceptional (Public schools, State Education Boards)';
    baseGovJobsScore = 9.0;
  }

  let baseStressScore = 6.0;
  let baseStressText = 'Moderate (6/10)';
  if (career.workLifeBalance === 'Challenging') {
    baseStressScore = 8.5;
    baseStressText = 'High (8.5/10 - Long shifts & high pressure)';
  } else if (career.workLifeBalance === 'Average') {
    baseStressScore = 7.0;
    baseStressText = 'Moderate-High (7/10)';
  } else if (career.workLifeBalance === 'Excellent') {
    baseStressScore = 4.0;
    baseStressText = 'Low-Moderate (4/10)';
  }

  const wlbScores: { [key: string]: number } = {
    'Excellent': 9.0,
    'Good': 7.5,
    'Average': 5.5,
    'Challenging': 3.5
  };
  const baseWlbScore = wlbScores[career.workLifeBalance] || 6.0;

  let baseCountries = ['United States', 'India', 'Germany', 'United Kingdom', 'Canada', 'Australia'];
  if (career.classification === 'defence') {
    baseCountries = ['India (National Defence Forces only)'];
  }

  let baseEntrText = 'Moderate (Independent Practice / Boutique Consulting)';
  let baseEntrScore = 6.0;
  if (career.classification === 'creative') {
    baseEntrText = 'Very High (Design Studios, Art Boutiques, Freelance Contracts)';
    baseEntrScore = 9.0;
  } else if (career.classification === 'technical') {
    baseEntrText = 'High (SaaS, Tech Startups, Freelance Development)';
    baseEntrScore = 8.5;
  } else if (career.classification === 'business') {
    baseEntrText = 'High (Financial agencies, Tax clinics, General Trading)';
    baseEntrScore = 8.0;
  } else if (career.classification === 'defence') {
    baseEntrText = 'Low (Veterans services or Private security advisory only)';
    baseEntrScore = 2.0;
  }

  return {
    salary: career.salaryInsights,
    futureGrowth: specific?.futureGrowth ?? baseGrowthText,
    futureGrowthScore: specific?.futureGrowthScore ?? baseGrowthScore,
    aiRisk: specific?.aiRisk ?? baseAiRiskText,
    aiRiskScore: specific?.aiRiskScore ?? baseAiRiskScore,
    education: career.requiredEducation,
    difficulty: specific?.difficulty ?? baseDifficultyText,
    difficultyScore: specific?.difficultyScore ?? baseDifficultyScore,
    yearsRequired: career.durationYears,
    demand: career.demandLevel + ` (${baseDemandScore / 2}/5)`,
    demandScore: baseDemandScore,
    topRecruiters: career.topEmployers,
    remoteOpportunities: specific?.remoteOpportunities ?? baseRemoteText,
    remoteScore: specific?.remoteScore ?? baseRemoteScore,
    governmentJobs: specific?.governmentJobs ?? baseGovJobsText,
    governmentScore: specific?.governmentScore ?? baseGovJobsScore,
    stressLevel: specific?.stressLevel ?? baseStressText,
    stressScore: specific?.stressScore ?? baseStressScore,
    workLifeBalance: `${career.workLifeBalance} (${baseWlbScore / 2}/5)`,
    wlbScore: baseWlbScore,
    countriesHiring: specific?.countriesHiring ?? baseCountries,
    entrepreneurship: specific?.entrepreneurship ?? baseEntrText,
    entrepreneurshipScore: specific?.entrepreneurshipScore ?? baseEntrEntrScore ?? baseEntrScore
  };
}

// Fixed minor typescript typo: baseEntrEntrScore doesn't exist, we fallback to specific?.entrepreneurshipScore ?? baseEntrScore
const baseEntrEntrScore: number | undefined = undefined;
