export interface Stream {
  id: string;
  name: string;
  fullName: string;
  tagline: string;
  description: string;
  coreSubjects: string[];
  skillsDeveloped: string[];
  suitableFor: string[];
  difficulty: 'High' | 'Medium' | 'Easy';
  pros: string[];
  cons: string[];
  durationText: string;
}

export interface Career {
  id: string;
  streamId: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  requiredEducation: string;
  durationYears: string; // e.g., "4 Years" or "5.5 Years"
  demandLevel: 'Very High' | 'High' | 'Moderate';
  keySkills: string[];
  salaryInsights: {
    entry: number;  // In Lakhs Per Annum (LPA) for Indian standard, easily convertible or toggled
    mid: number;
    senior: number;
  };
  careerPath: string[]; // Step by step path, e.g., ["12th PCM", "B.Tech in CS", "Internship", "Junior Developer"]
  pros: string[];
  topEmployers: string[];
  workLifeBalance: 'Excellent' | 'Good' | 'Average' | 'Challenging';
  classification: 'government' | 'defence' | 'technical' | 'creative' | 'business' | 'social';
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: {
    text: string;
    weights: { [streamId: string]: number }; // points added to stream
  }[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface Specialization {
  name: string;
  description: string;
  skillsRequired: string[];
  demandSalary: string;
}

export interface DefenceExam {
  name: string;
  conductedBy: string;
  eligibility: string;
  frequency: string;
  detailedSyllabus: string;
}

export interface DefenceStructure {
  armyRanks: string[];
  navyRanks: string[];
  airforceRanks: string[];
  engineerCorps: string[];
  description: string;
}

export interface CareerSpecializationInfo {
  careerId: string;
  title: string;
  intro: string;
  subfields: Specialization[];
  defenceExams?: DefenceExam[];
  defenceStructure?: DefenceStructure;
}

// AI Resume Builder Interfaces
export interface WorkExperience {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string; // Multi-line or bullet points
}

export interface Project {
  title: string;
  description: string;
  techStack: string;
  link?: string;
}

export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade?: string;
}

export interface ResumeData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    linkedin: string;
    website: string;
    summary: string;
  };
  experience: WorkExperience[];
  projects: Project[];
  education: Education[];
  skills: string[];
  certifications: string[];
}

export interface BulletPointSuggestion {
  original: string;
  improved: string;
  reason: string;
}

export interface PortfolioSuggestion {
  title: string;
  description: string;
  techStack: string[];
}

export interface LinkedInOptimization {
  headline: string;
  aboutMeSummary: string;
  skillsToAdd: string[];
}

export interface ResumeAnalysisResult {
  atsScore: number;
  formattingScore: number;
  contentScore: number;
  keyFindings: string[];
  missingKeywords: string[];
  bulletPointSuggestions: BulletPointSuggestion[];
  linkedinOptimization: LinkedInOptimization;
  portfolioSuggestions: PortfolioSuggestion[];
  skillSuggestions: string[];
}

export interface Internship {
  id: string;
  company: string;
  logoUrl?: string;
  logoBg?: string; // e.g., "bg-blue-600"
  role: string;
  location: string;
  country: string;
  isRemote: boolean;
  isPaid: boolean;
  stipend: string;
  duration: string; // e.g. "3 months", "6 months"
  deadline: string; // e.g. "2026-08-15"
  skillsRequired: string[];
  description: string;
  benefits?: string[];
  aboutCompany?: string;
  applyUrl?: string;

  // Professional Search Engine Fields
  city?: string;
  state?: string;
  remoteStatus?: 'Remote' | 'Hybrid' | 'On-site';
  internshipType?: 'Paid' | 'Unpaid' | 'Partially Paid';
  stipendAmount?: number; // Numeric value for filtering e.g., 500 or 50000
  eligibility?: string;
  startDate?: string; // e.g. "2026-09-01"
  visaSponsorship?: boolean;
  internationalStudentsEligible?: boolean;
  certificate?: boolean;
  ppo?: boolean; // Pre-placement offer availability
  companyWebsite?: string;
  responsibilities?: string[];
  selectionProcess?: string[];
  industry?: string;
  careerField?: string;
  companySize?: 'Startup' | 'NGO' | 'Government' | 'Research' | 'University' | 'MNC' | 'Mid-size';
  degreeLevel?: string[]; // e.g., ['High School', 'Bachelor', 'Master']
  yearOfStudy?: string[]; // e.g., ['1st Year', '2nd Year', '3rd Year']
  language?: string[]; // e.g., ['English', 'German']
  workAuthorization?: string;
}



