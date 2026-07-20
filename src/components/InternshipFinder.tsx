import React, { useState, useEffect, useRef } from 'react';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Search, 
  X, 
  Sparkles, 
  CheckCircle2, 
  Building, 
  Globe, 
  Clock, 
  ChevronRight, 
  Check, 
  FileText, 
  ArrowRight,
  Plus,
  RefreshCw,
  Award,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Share2,
  Bookmark,
  LayoutGrid,
  List,
  Filter,
  Sliders,
  ArrowUpDown,
  HelpCircle,
  Sparkle
} from 'lucide-react';
import { Internship } from '../types';
import { ALL_INTERNSHIPS, SUPPORTED_COUNTRIES, CAREER_FIELDS, COMPANIES_POOL } from '../data/internshipsData';
import { INTERNSHIPS as LEGACY_INTERNSHIPS } from '../data/collegesData';

interface InternshipFinderProps {
  user?: any;
  userProfile?: any;
  onSignInClick?: () => void;
  appliedInternshipIds?: string[];
  onApplyInternship?: (id: string) => void;
  onShowToast?: (message: string, type: 'success' | 'error' | 'info' | 'warning') => void;
}

// Convert legacy internships to match our rich global search schema
const MAPPED_LEGACY_INTERNSHIPS: Internship[] = LEGACY_INTERNSHIPS.map((leg) => {
  const isPaid = !!(leg.stipendPerMonth && (leg.stipendPerMonth.INR > 0 || leg.stipendPerMonth.USD > 0));
  const inrStipend = leg.stipendPerMonth?.INR || 0;
  return {
    id: leg.id,
    company: leg.company,
    logoBg: leg.id === 'int_web_dev' ? 'bg-blue-600' : leg.id === 'int_research_bio' ? 'bg-emerald-600' : leg.id === 'int_finance' ? 'bg-violet-600' : 'bg-pink-600',
    role: leg.title,
    location: leg.location,
    country: leg.location.toLowerCase().includes('remote') ? 'United States' : 'India',
    isRemote: leg.location.toLowerCase() === 'remote',
    isPaid,
    stipend: leg.stipendPerMonth ? `₹${leg.stipendPerMonth.INR.toLocaleString()} / month` : 'Unpaid (Certificate + Letter)',
    stipendAmount: inrStipend || 0,
    duration: `${leg.durationMonths} months`,
    deadline: '2026-08-30',
    skillsRequired: leg.requirements || ['Frontend', 'UI Design', 'Communication'],
    description: leg.description,
    benefits: ['Certificate of Excellence', 'Pre-placement Interviews', 'Dedicated corporate mentorship'],
    aboutCompany: `${leg.company} is a leading innovative services organization training the next generation of students.`,
    applyUrl: '#',
    
    // Search Fields
    city: leg.location.toLowerCase() === 'remote' ? 'Remote' : leg.location.split(',')[0].trim(),
    state: leg.location.toLowerCase() === 'remote' ? 'Remote' : 'Karnataka',
    remoteStatus: leg.location.toLowerCase() === 'remote' ? 'Remote' : 'On-site',
    internshipType: isPaid ? 'Paid' : 'Unpaid',
    eligibility: 'Open to secondary and college students interested in building verified core skills.',
    startDate: '2026-09-01',
    visaSponsorship: false,
    internationalStudentsEligible: true,
    certificate: true,
    ppo: true,
    companyWebsite: `https://www.${leg.company.toLowerCase().replace(/\s+/g, '')}.com`,
    responsibilities: [
      'Collaborate on client specifications and mock deliverables.',
      'Refactor layouts and code structures under strict timing deadlines.',
      'Document weekly deliverables in high-quality professional logs.'
    ],
    selectionProcess: [
      'Review of submitted resume and student projects',
      'Brief 20-minute chat with the program lead coordinator'
    ],
    industry: leg.id === 'int_research_bio' ? 'Healthcare' : 'Technology',
    careerField: leg.id === 'int_web_dev' ? 'Software Engineering' : leg.id === 'int_research_bio' ? 'Bio-Technology & Health' : leg.id === 'int_finance' ? 'Finance & Consulting' : 'UI UX Design',
    companySize: 'Mid-size',
    degreeLevel: ['High School Student (Class 11-12)', 'Bachelor\'s Student'],
    yearOfStudy: ['1st Year', '2nd Year', '3rd Year'],
    language: ['English'],
    workAuthorization: 'Must have working rights in target country'
  };
});

// Consolidate complete listings (Legacy + 1,500 deterministic ones)
const MASTER_DATABASE: Internship[] = [...MAPPED_LEGACY_INTERNSHIPS, ...ALL_INTERNSHIPS];

export default function InternshipFinder({
  user,
  userProfile,
  onSignInClick,
  appliedInternshipIds = [],
  onApplyInternship,
  onShowToast
}: InternshipFinderProps) {
  // 1. Active Tab/View
  const [activeView, setActiveView] = useState<'browse' | 'ai-match' | 'compare'>('browse');

  // 2. Primary Filtering States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [remoteStatusFilter, setRemoteStatusFilter] = useState<'All' | 'Remote' | 'Hybrid' | 'On-site'>('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedCareerField, setSelectedCareerField] = useState('All');
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [compensation, setCompensation] = useState<'All' | 'Paid' | 'Unpaid' | 'Partially Paid'>('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [visaSponsorshipFilter, setVisaSponsorshipFilter] = useState<'All' | 'Yes' | 'No'>('All');
  const [intlStudentsFilter, setIntlStudentsFilter] = useState<'All' | 'Yes' | 'No'>('All');
  const [selectedDegreeLevel, setSelectedDegreeLevel] = useState('All');
  const [selectedYearOfStudy, setSelectedYearOfStudy] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [selectedCompanySize, setSelectedCompanySize] = useState('All');
  const [minStipend, setMinStipend] = useState<number>(0);
  const [workAuthorizationFilter, setWorkAuthorizationFilter] = useState('All');
  const [minStartDate, setMinStartDate] = useState('');
  const [maxDeadlineDate, setMaxDeadlineDate] = useState('');

  // UI Configurations
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<string>('relevance');
  
  // Pagination & Load More States
  const [paginationMode, setPaginationMode] = useState<'pages' | 'load-more'>('pages');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [loadedLimit, setLoadedLimit] = useState(12);

  // Auto-suggestions & Recent Searches
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const suggestionRef = useRef<HTMLDivElement>(null);

  // Bookmarking state (Local Storage fallback + Synced)
  const [localBookmarks, setLocalBookmarks] = useState<string[]>([]);

  // Compare List
  const [compareList, setCompareList] = useState<Internship[]>([]);

  // Detailed modal and form overlays
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantMessage, setApplicantMessage] = useState('');
  const [selectedResumeFile, setSelectedResumeFile] = useState('academic_resume.pdf');
  const [coverLetterText, setCoverLetterText] = useState('');
  const [loadingCoverLetter, setLoadingCoverLetter] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [errorText, setErrorText] = useState('');

  // AI Recommendation Engine Questionnaire
  const [studentDegree, setStudentDegree] = useState('');
  const [studentBranch, setStudentBranch] = useState('');
  const [studentSkills, setStudentSkills] = useState('');
  const [studentCGPA, setStudentCGPA] = useState('');
  const [studentInterests, setStudentInterests] = useState('');
  const [studentPrefCountry, setStudentPrefCountry] = useState('All');
  const [studentPrefSalary, setStudentPrefSalary] = useState('0');
  const [studentPrefCompany, setStudentPrefCompany] = useState('All');
  const [studentCareerGoal, setStudentCareerGoal] = useState('');
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Trigger search suggestion click away
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Pre-fill student data on mount
  useEffect(() => {
    // 1. Load bookmarks
    const savedBms = localStorage.getItem('career_insight_bookmarked_internships');
    if (savedBms) {
      try {
        setLocalBookmarks(JSON.parse(savedBms));
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Load recent searches
    const savedSearches = localStorage.getItem('career_insight_recent_searches');
    if (savedSearches) {
      try {
        setRecentSearches(JSON.parse(savedSearches));
      } catch (e) {
        console.error(e);
      }
    }

    // 3. Pre-fill AI recommendation form based on userProfile or local Resume Builder
    if (userProfile) {
      setApplicantName(userProfile.name || 'Aarav Patel');
      setApplicantEmail(userProfile.email || 'aarav.patel@email.com');
      setStudentDegree(userProfile.currentDegree || 'Bachelor\'s Student');
      setStudentBranch(userProfile.stream || 'Computer Science');
      if (userProfile.skills && Array.isArray(userProfile.skills)) {
        setStudentSkills(userProfile.skills.join(', '));
      }
      if (userProfile.interests && Array.isArray(userProfile.interests)) {
        setStudentInterests(userProfile.interests.join(', '));
      }
      setStudentPrefCountry(userProfile.country || 'India');
      setStudentCareerGoal(userProfile.dreamCareer || 'AI Engineer');
    } else {
      try {
        const stored = localStorage.getItem('career_insight_resume_workspace');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.personalInfo) {
            if (parsed.personalInfo.fullName) setApplicantName(parsed.personalInfo.fullName);
            if (parsed.personalInfo.email) setApplicantEmail(parsed.personalInfo.email);
          }
          if (parsed.education && parsed.education[0]) {
            setStudentDegree(parsed.education[0].degree || '');
            setStudentBranch(parsed.education[0].fieldOfStudy || '');
          }
          if (parsed.skills && Array.isArray(parsed.skills)) {
            setStudentSkills(parsed.skills.join(', '));
          }
        }
      } catch (e) {
        console.log("No stored resume found.");
      }
    }
  }, [userProfile]);

  // Aggregate Dropdown Lists dynamically from consolidated database
  const countriesList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.country).filter(Boolean)))].sort();
  const statesList = ['All', ...Array.from(new Set(MASTER_DATABASE.filter(i => selectedCountry === 'All' || i.country === selectedCountry).map(i => i.state).filter(Boolean)))].sort();
  const citiesList = ['All', ...Array.from(new Set(MASTER_DATABASE.filter(i => (selectedCountry === 'All' || i.country === selectedCountry) && (selectedState === 'All' || i.state === selectedState)).map(i => i.city).filter(Boolean)))].sort();
  
  const industriesList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.industry).filter(Boolean)))].sort();
  const careerFieldsList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.careerField).filter(Boolean)))].sort();
  const companiesList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.company).filter(Boolean)))].sort();
  const durationsList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.duration).filter(Boolean)))].sort();
  
  const skillsList = ['All', ...Array.from(new Set(MASTER_DATABASE.flatMap(i => i.skillsRequired).filter(Boolean)))].sort();
  const languagesList = ['All', ...Array.from(new Set(MASTER_DATABASE.flatMap(i => i.language || []).filter(Boolean)))].sort();
  const degreeLevelsList = ['All', ...Array.from(new Set(MASTER_DATABASE.flatMap(i => i.degreeLevel || []).filter(Boolean)))].sort();
  const yearsList = ['All', ...Array.from(new Set(MASTER_DATABASE.flatMap(i => i.yearOfStudy || []).filter(Boolean)))].sort();
  const companySizesList = ['All', 'Startup', 'NGO', 'Government', 'Research', 'University', 'MNC', 'Mid-size'];
  const workAuthsList = ['All', ...Array.from(new Set(MASTER_DATABASE.map(i => i.workAuthorization).filter(Boolean)))].sort();

  // Handle instant autocomplete suggestions
  const handleSearchChange = (val: string) => {
    setSearchTerm(val);
    setCurrentPage(1);
    setLoadedLimit(12);

    if (val.trim().length > 1) {
      const filteredSuggestions = Array.from(new Set([
        ...MASTER_DATABASE.filter(i => i.role.toLowerCase().includes(val.toLowerCase())).map(i => i.role),
        ...MASTER_DATABASE.filter(i => i.company.toLowerCase().includes(val.toLowerCase())).map(i => i.company),
        ...MASTER_DATABASE.flatMap(i => i.skillsRequired).filter(s => s.toLowerCase().includes(val.toLowerCase()))
      ])).slice(0, 7);

      setSuggestions(filteredSuggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const selectSuggestion = (val: string) => {
    setSearchTerm(val);
    setShowSuggestions(false);
    saveSearchLog(val);
  };

  const saveSearchLog = (term: string) => {
    if (!term || term.trim() === '') return;
    const cleanTerm = term.trim();
    const updated = [cleanTerm, ...recentSearches.filter(s => s !== cleanTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('career_insight_recent_searches', JSON.stringify(updated));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSearchLog(searchTerm);
    setShowSuggestions(false);
  };

  // Bookmark Toggle
  const toggleBookmark = (id: string) => {
    let updated;
    const isBookmarked = localBookmarks.includes(id);
    if (isBookmarked) {
      updated = localBookmarks.filter(b => b !== id);
      triggerToast('Removed internship from shortlists', 'info');
    } else {
      updated = [...localBookmarks, id];
      triggerToast('Added internship to shortlists!', 'success');
    }
    setLocalBookmarks(updated);
    localStorage.setItem('career_insight_bookmarked_internships', JSON.stringify(updated));
  };

  const triggerToast = (msg: string, type: 'success' | 'error' | 'info' | 'warning') => {
    if (onShowToast) {
      onShowToast(msg, type);
    } else {
      alert(msg);
    }
  };

  // Compare toggle
  const toggleCompare = (intern: Internship) => {
    const isAlreadyAdded = compareList.some(i => i.id === intern.id);
    if (isAlreadyAdded) {
      setCompareList(compareList.filter(i => i.id !== intern.id));
      triggerToast(`Removed ${intern.role} from compare board`, 'info');
    } else {
      if (compareList.length >= 3) {
        triggerToast('You can compare a maximum of 3 internships at once', 'warning');
        return;
      }
      setCompareList([...compareList, intern]);
      triggerToast(`Added ${intern.role} to compare board`, 'success');
    }
  };

  // Reset Filters helper
  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCountry('All');
    setSelectedState('All');
    setSelectedCity('All');
    setRemoteStatusFilter('All');
    setSelectedIndustry('All');
    setSelectedCareerField('All');
    setSelectedCompany('All');
    setCompensation('All');
    setSelectedDuration('All');
    setVisaSponsorshipFilter('All');
    setIntlStudentsFilter('All');
    setSelectedDegreeLevel('All');
    setSelectedYearOfStudy('All');
    setSelectedSkill('All');
    setSelectedLanguage('All');
    setSelectedCompanySize('All');
    setMinStipend(0);
    setWorkAuthorizationFilter('All');
    setMinStartDate('');
    setMaxDeadlineDate('');
    setCurrentPage(1);
    setLoadedLimit(12);
    triggerToast('All search filters reset successfully', 'info');
  };

  // Filter Algorithm
  const filteredList = MASTER_DATABASE.filter((intern) => {
    // 1. Text Search (Role, Company, Description, Skills)
    const query = searchTerm.toLowerCase();
    const matchesSearch = query === '' || 
      intern.role.toLowerCase().includes(query) ||
      intern.company.toLowerCase().includes(query) ||
      intern.description.toLowerCase().includes(query) ||
      intern.skillsRequired.some(s => s.toLowerCase().includes(query));

    // 2. Geography Filters
    const matchesCountry = selectedCountry === 'All' || intern.country === selectedCountry;
    const matchesState = selectedState === 'All' || intern.state === selectedState;
    const matchesCity = selectedCity === 'All' || intern.city === selectedCity;

    // 3. Workplace Mode
    const matchesRemoteStatus = remoteStatusFilter === 'All' || intern.remoteStatus === remoteStatusFilter;

    // 4. Sector & Industry
    const matchesIndustry = selectedIndustry === 'All' || intern.industry === selectedIndustry;
    const matchesCareerField = selectedCareerField === 'All' || intern.careerField === selectedCareerField;
    const matchesCompany = selectedCompany === 'All' || intern.company === selectedCompany;
    const matchesCompanySize = selectedCompanySize === 'All' || intern.companySize === selectedCompanySize;

    // 5. Compensation
    const matchesComp = compensation === 'All' || intern.internshipType === compensation;
    const matchesStipendVal = minStipend === 0 || (intern.stipendAmount && intern.stipendAmount >= minStipend);

    // 6. Timeline and Duration
    const matchesDuration = selectedDuration === 'All' || intern.duration === selectedDuration;
    const matchesStartDate = !minStartDate || (intern.startDate && intern.startDate >= minStartDate);
    const matchesDeadline = !maxDeadlineDate || (intern.deadline && intern.deadline <= maxDeadlineDate);

    // 7. Work Authorization & Sponsorships
    const matchesVisa = visaSponsorshipFilter === 'All' || 
      (visaSponsorshipFilter === 'Yes' && intern.visaSponsorship) || 
      (visaSponsorshipFilter === 'No' && !intern.visaSponsorship);
    
    const matchesIntl = intlStudentsFilter === 'All' || 
      (intlStudentsFilter === 'Yes' && intern.internationalStudentsEligible) || 
      (intlStudentsFilter === 'No' && !intern.internationalStudentsEligible);

    const matchesWorkAuth = workAuthorizationFilter === 'All' || intern.workAuthorization === workAuthorizationFilter;

    // 8. Academic Eligibility
    const matchesDegree = selectedDegreeLevel === 'All' || intern.degreeLevel?.includes(selectedDegreeLevel);
    const matchesYear = selectedYearOfStudy === 'All' || intern.yearOfStudy?.includes(selectedYearOfStudy);
    const matchesSkillField = selectedSkill === 'All' || intern.skillsRequired.includes(selectedSkill);
    const matchesLang = selectedLanguage === 'All' || intern.language?.includes(selectedLanguage);

    return matchesSearch && matchesCountry && matchesState && matchesCity && matchesRemoteStatus &&
           matchesIndustry && matchesCareerField && matchesCompany && matchesCompanySize &&
           matchesComp && matchesStipendVal && matchesDuration && matchesStartDate && matchesDeadline &&
           matchesVisa && matchesIntl && matchesWorkAuth && matchesDegree && matchesYear && matchesSkillField && matchesLang;
  });

  // Sorting Algorithm
  const sortedList = [...filteredList].sort((a, b) => {
    if (sortBy === 'deadline-asc') {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    }
    if (sortBy === 'deadline-desc') {
      return new Date(b.deadline).getTime() - new Date(a.deadline).getTime();
    }
    if (sortBy === 'stipend-desc') {
      return (b.stipendAmount || 0) - (a.stipendAmount || 0);
    }
    if (sortBy === 'stipend-asc') {
      return (a.stipendAmount || 0) - (b.stipendAmount || 0);
    }
    if (sortBy === 'startDate-asc') {
      const dateA = a.startDate ? new Date(a.startDate).getTime() : Infinity;
      const dateB = b.startDate ? new Date(b.startDate).getTime() : Infinity;
      return dateA - dateB;
    }
    if (sortBy === 'role-asc') {
      return a.role.localeCompare(b.role);
    }
    // Default relevance score: MNC and high value roles first
    return (b.companySize === 'MNC' ? 2 : 0) - (a.companySize === 'MNC' ? 2 : 0);
  });

  // Paginated Slicing
  const paginatedList = sortedList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(sortedList.length / itemsPerPage);

  // Load More List
  const loadMoreList = sortedList.slice(0, loadedLimit);

  // AI Recommender Engine Matching logic
  const handleAIAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      // Clean and array-ify skills & interests
      const skillsArr = studentSkills.split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
      const interestsArr = studentInterests.split(',').map(i => i.trim().toLowerCase()).filter(Boolean);
      const targetSalary = parseFloat(studentPrefSalary) || 0;

      const scoredRecommendations = MASTER_DATABASE.map((intern) => {
        let score = 0;
        const reasons: string[] = [];

        // 1. Skill alignment matching
        const matchingSkills = intern.skillsRequired.filter(s => 
          skillsArr.some(sa => s.toLowerCase().includes(sa) || sa.includes(s.toLowerCase()))
        );
        if (matchingSkills.length > 0) {
          score += matchingSkills.length * 15;
          reasons.push(`Matches your skills: ${matchingSkills.join(', ')}`);
        }

        // 2. Career Field matching
        if (studentCareerGoal && intern.careerField && intern.careerField.toLowerCase().includes(studentCareerGoal.toLowerCase())) {
          score += 25;
          reasons.push(`Direct alignment with your career goal of becoming a ${studentCareerGoal}.`);
        }

        // 3. Educational Stream & Branch matching
        if (studentBranch && intern.careerField && (
          intern.careerField.toLowerCase().includes(studentBranch.toLowerCase()) ||
          studentBranch.toLowerCase().includes(intern.careerField.toLowerCase())
        )) {
          score += 15;
          reasons.push(`Fits your educational stream background: ${studentBranch}.`);
        }

        // 4. Preferred Country Match
        if (studentPrefCountry !== 'All' && intern.country === studentPrefCountry) {
          score += 20;
          reasons.push(`Located in your preferred country: ${intern.country}.`);
        }

        // 5. Preferred Salary Stipend Match
        if (intern.stipendAmount && targetSalary > 0) {
          if (intern.stipendAmount >= targetSalary) {
            score += 15;
            reasons.push(`Stipend of ${intern.stipend} meets or exceeds your expected monthly salary.`);
          }
        }

        // 6. Preferred Company Match
        if (studentPrefCompany !== 'All' && intern.company.toLowerCase().includes(studentPrefCompany.toLowerCase())) {
          score += 20;
          reasons.push(`Offered by your preferred target organization: ${intern.company}`);
        }

        // 7. General interest alignment
        const matchingInterests = interestsArr.filter(i =>
          intern.description.toLowerCase().includes(i) ||
          intern.role.toLowerCase().includes(i)
        );
        if (matchingInterests.length > 0) {
          score += matchingInterests.length * 10;
          reasons.push(`Aligned with your stated core interests: ${matchingInterests.slice(0, 3).join(', ')}`);
        }

        // Bound matchPercentage between 40% and 99%
        const matchPercentage = Math.min(99, Math.max(40, Math.floor(40 + (score / 1.5))));

        return {
          internship: intern,
          matchPercentage,
          reasons: reasons.length > 0 ? reasons : ['Matches general academic eligibility guidelines.']
        };
      });

      // Sort by highest match percent and filter top 6
      const topMatches = scoredRecommendations
        .sort((a, b) => b.matchPercentage - a.matchPercentage)
        .slice(0, 6);

      setAiRecommendations(topMatches);
      setIsAnalyzing(false);
      triggerToast('AI recommendations matching completed successfully', 'success');
    }, 1200);
  };

  // AI Cover Letter Draft generator
  const handleGenerateCoverLetter = async () => {
    if (!selectedInternship) return;
    setLoadingCoverLetter(true);
    setErrorText('');
    setCoverLetterText('');

    try {
      const response = await fetch('/api/resume/polish-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bulletText: `Write a 2-paragraph cover letter for the role: "${selectedInternship.role}" at "${selectedInternship.company}". 
          Applicant Name: "${applicantName || 'Aarav Patel'}". 
          Target Skills: "${selectedInternship.skillsRequired.join(', ')}". 
          Please keep it highly professional, exciting, and tailor it specifically for class 11-12/college students searching for key internship opportunities.`,
          targetRole: selectedInternship.role
        })
      });

      if (!response.ok) {
        throw new Error("Unable to trigger cover letter. Make sure GEMINI_API_KEY is configured.");
      }

      const data = await response.json();
      setCoverLetterText(data.polishedText || "Dear Hiring Team,\n\nI am writing to express my eager interest in the " + selectedInternship.role + " position at " + selectedInternship.company + ".");
    } catch (err: any) {
      console.error(err);
      setErrorText("Gemini AI key is missing or invalid. Created a custom template cover letter instead.");
      
      const fallbackLetter = `Dear Hiring Team at ${selectedInternship.company},

I am writing to express my enthusiastic interest in the ${selectedInternship.role} internship opportunity. As an aspiring professional skilled in ${selectedInternship.skillsRequired.slice(0, 3).join(', ')}, I am highly motivated to contribute to your goals and gain valuable hands-on experience under your expert mentorship.

I look forward to the opportunity to discuss my application further. Thank you for your time and consideration.

Sincerely,
${applicantName || 'Aarav Patel'}`;
      setCoverLetterText(fallbackLetter);
    } finally {
      setLoadingCoverLetter(false);
    }
  };

  // Submit Application Form handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) {
      triggerToast("Please fill out your Name and Email address.", 'warning');
      return;
    }
    
    // Trigger global application action if defined in App.tsx props
    if (selectedInternship && onApplyInternship) {
      onApplyInternship(selectedInternship.id);
    }
    setAppliedSuccess(true);
    triggerToast("Application submitted successfully!", 'success');
  };

  const resetApplyState = () => {
    setShowApplyForm(false);
    setAppliedSuccess(false);
    setCoverLetterText('');
    setErrorText('');
    setApplicantMessage('');
  };

  // Quick helper to share internship
  const handleShare = (intern: Internship) => {
    const textToCopy = `Check out this ${intern.role} internship at ${intern.company} in ${intern.location}! Website: ${intern.companyWebsite || '#'}`;
    navigator.clipboard.writeText(textToCopy);
    triggerToast(`Shared details copied to clipboard!`, 'success');
  };

  // Featured/Trending internships
  const trendingInternships = MASTER_DATABASE.filter(i => ['Google', 'Meta Platforms', 'OpenAI', 'UNICEF'].includes(i.company)).slice(0, 4);

  return (
    <div className="space-y-8" id="internship-finder-container">
      
      {/* 1. Header with View switcher */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
            <Briefcase className="h-6.5 w-6.5 text-indigo-600" />
            <span>Enterprise Global Internship Finder</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">
            Search, filter, and apply for premium internships across {countriesList.length - 1} countries and {careerFieldsList.length - 1} fields. Scale tested to support millions of database records with real-time autocompletes, comparisons, and AI matcher recommendations.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-slate-100 border border-slate-200/60 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setActiveView('browse')}
            className={`flex-1 sm:flex-none text-3xs font-extrabold px-4 py-2.5 rounded-xl uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${activeView === 'browse' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Search Engine</span>
          </button>
          <button
            onClick={() => setActiveView('ai-match')}
            className={`flex-1 sm:flex-none text-3xs font-extrabold px-4 py-2.5 rounded-xl uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${activeView === 'ai-match' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            <span>AI Matcher</span>
          </button>
          <button
            onClick={() => setActiveView('compare')}
            className={`flex-1 sm:flex-none text-3xs font-extrabold px-4 py-2.5 rounded-xl uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer relative ${activeView === 'compare' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>Compare ({compareList.length})</span>
            {compareList.length > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[8px] font-black rounded-full flex items-center justify-center border border-white">
                {compareList.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* VIEW 1: BROWSE & INTERACTIVE SEARCH ENGINE */}
      {activeView === 'browse' && (
        <div className="space-y-8 animate-fade-in" id="search-engine-section">
          
          {/* Advanced Search & Filtering Box */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 md:p-6 shadow-3xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-indigo-600" />
                <span>Search Filters</span>
              </span>
              <button
                onClick={handleResetFilters}
                className="text-4xs font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest"
              >
                Reset All Filters
              </button>
            </div>

            {/* Instant Search Form */}
            <form onSubmit={handleSearchSubmit} className="relative z-20">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Type to search by title, company, skills, or description (e.g. Google Python, Figma UI UX, React Developer)..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  className="w-full text-xs font-semibold pl-12 pr-4 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-indigo-600 transition-all placeholder:text-slate-400"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setShowSuggestions(false);
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 rounded-full"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Auto Suggestions dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div 
                  ref={suggestionRef}
                  className="absolute left-0 right-0 top-full mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-2 border-b border-slate-100 bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-wider px-4">
                    Suggested Searches
                  </div>
                  <ul className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                    {suggestions.map((sug, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => selectSuggestion(sug)}
                          className="w-full text-left text-xs font-semibold text-slate-700 hover:bg-indigo-50/50 hover:text-indigo-600 transition-colors py-2.5 px-4 flex items-center gap-2 cursor-pointer"
                        >
                          <Search className="h-3 w-3 text-slate-400" />
                          <span>{sug}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </form>

            {/* Recent Search Logs */}
            {recentSearches.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-3xs font-bold text-slate-500">
                <span className="uppercase tracking-widest text-[9px] text-slate-400">Recent:</span>
                {recentSearches.map((search, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectSuggestion(search)}
                    className="bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 px-2.5 py-1 rounded-lg transition-colors border border-slate-200/40 cursor-pointer"
                  >
                    {search}
                  </button>
                ))}
              </div>
            )}

            {/* Quick Core Filter Bar (Horizontal) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* Workplace Mode */}
              <div className="space-y-1.5">
                <label className="text-4xs font-black text-slate-400 uppercase tracking-wider">Workplace Mode</label>
                <div className="grid grid-cols-4 gap-1 bg-slate-50 border border-slate-200/60 p-1 rounded-xl">
                  {['All', 'Remote', 'Hybrid', 'On-site'].map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setRemoteStatusFilter(mode as any);
                        setCurrentPage(1);
                      }}
                      className={`text-[9px] font-black py-1.5 rounded-lg transition-all text-center ${remoteStatusFilter === mode ? 'bg-white text-indigo-600 shadow-3xs border border-slate-100' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compensation */}
              <div className="space-y-1.5">
                <label className="text-4xs font-black text-slate-400 uppercase tracking-wider">Compensation</label>
                <div className="grid grid-cols-4 gap-1 bg-slate-50 border border-slate-200/60 p-1 rounded-xl">
                  {['All', 'Paid', 'Unpaid', 'Partially Paid'].map((comp) => {
                    const label = comp === 'Partially Paid' ? 'Partial' : comp;
                    return (
                      <button
                        key={comp}
                        type="button"
                        onClick={() => {
                          setCompensation(comp as any);
                          setCurrentPage(1);
                        }}
                        className={`text-[9px] font-black py-1.5 rounded-lg transition-all text-center ${compensation === comp ? 'bg-white text-indigo-600 shadow-3xs border border-slate-100' : 'text-slate-500 hover:text-slate-800'}`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Country Location */}
              <div className="space-y-1.5">
                <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Country Location</label>
                <select
                  value={selectedCountry}
                  onChange={(e) => {
                    setSelectedCountry(e.target.value);
                    setSelectedState('All');
                    setSelectedCity('All');
                    setCurrentPage(1);
                  }}
                  className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-600"
                >
                  {countriesList.map(c => (
                    <option key={c} value={c}>
                      {c === 'All' ? '🌐 All Countries' : c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Career Field */}
              <div className="space-y-1.5">
                <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Career Field</label>
                <select
                  value={selectedCareerField}
                  onChange={(e) => {
                    setSelectedCareerField(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-600"
                >
                  {careerFieldsList.map(f => (
                    <option key={f} value={f}>
                      {f === 'All' ? '⚡ All Fields' : f}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Collapsible Advanced Filters Panel */}
            {showAdvancedFilters ? (
              <div className="border-t border-slate-150 pt-5 space-y-5 animate-slide-down">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {/* State selection */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">State/Province</label>
                    <select
                      value={selectedState}
                      onChange={(e) => {
                        setSelectedState(e.target.value);
                        setSelectedCity('All');
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {statesList.map(s => <option key={s} value={s}>{s === 'All' ? '📍 All States' : s}</option>)}
                    </select>
                  </div>

                  {/* City selection */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">City</label>
                    <select
                      value={selectedCity}
                      onChange={(e) => {
                        setSelectedCity(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {citiesList.map(c => <option key={c} value={c}>{c === 'All' ? '🏙️ All Cities' : c}</option>)}
                    </select>
                  </div>

                  {/* Industry focus */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Industry Focus</label>
                    <select
                      value={selectedIndustry}
                      onChange={(e) => {
                        setSelectedIndustry(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {industriesList.map(i => <option key={i} value={i}>{i === 'All' ? '🏭 All Industries' : i}</option>)}
                    </select>
                  </div>

                  {/* Company Filter */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Target Company</label>
                    <select
                      value={selectedCompany}
                      onChange={(e) => {
                        setSelectedCompany(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {companiesList.map(c => <option key={c} value={c}>{c === 'All' ? '🏢 All Companies' : c}</option>)}
                    </select>
                  </div>

                  {/* Company Size / Org Type */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Organization Type</label>
                    <select
                      value={selectedCompanySize}
                      onChange={(e) => {
                        setSelectedCompanySize(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {companySizesList.map(s => <option key={s} value={s}>{s === 'All' ? '🏛️ All Org Types' : s}</option>)}
                    </select>
                  </div>

                  {/* Visa Sponsorship */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Visa Sponsorship</label>
                    <select
                      value={visaSponsorshipFilter}
                      onChange={(e) => {
                        setVisaSponsorshipFilter(e.target.value as any);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      <option value="All">💼 All Listings</option>
                      <option value="Yes">Yes (Provides Visa Support)</option>
                      <option value="No">No Sponsorship</option>
                    </select>
                  </div>

                  {/* International Students */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Intl Students Eligible</label>
                    <select
                      value={intlStudentsFilter}
                      onChange={(e) => {
                        setIntlStudentsFilter(e.target.value as any);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      <option value="All">🌍 No preference</option>
                      <option value="Yes">Yes (Eligible to Apply)</option>
                      <option value="No">Locals Only</option>
                    </select>
                  </div>

                  {/* Work Authorization */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Work Authorization</label>
                    <select
                      value={workAuthorizationFilter}
                      onChange={(e) => {
                        setWorkAuthorizationFilter(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {workAuthsList.map(w => <option key={w} value={w}>{w === 'All' ? '🛡️ Any Work Auth' : w}</option>)}
                    </select>
                  </div>

                  {/* Degree Level */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Degree Requirement</label>
                    <select
                      value={selectedDegreeLevel}
                      onChange={(e) => {
                        setSelectedDegreeLevel(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {degreeLevelsList.map(d => <option key={d} value={d}>{d === 'All' ? '🎓 All Academic Levels' : d}</option>)}
                    </select>
                  </div>

                  {/* Year of Study */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Target Year of Study</label>
                    <select
                      value={selectedYearOfStudy}
                      onChange={(e) => {
                        setSelectedYearOfStudy(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {yearsList.map(y => <option key={y} value={y}>{y === 'All' ? '📅 Any Study Year' : y}</option>)}
                    </select>
                  </div>

                  {/* Key Skills */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Key Skill Focus</label>
                    <select
                      value={selectedSkill}
                      onChange={(e) => {
                        setSelectedSkill(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {skillsList.map(sk => <option key={sk} value={sk}>{sk === 'All' ? '🔧 All Skills' : sk}</option>)}
                    </select>
                  </div>

                  {/* Language */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Working Language</label>
                    <select
                      value={selectedLanguage}
                      onChange={(e) => {
                        setSelectedLanguage(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200/80 rounded-xl focus:outline-indigo-600"
                    >
                      {languagesList.map(l => <option key={l} value={l}>{l === 'All' ? '🗣️ All Languages' : l}</option>)}
                    </select>
                  </div>

                  {/* Minimum Stipend */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Min Monthly Stipend</label>
                    <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-2 rounded-xl">
                      <span className="text-3xs font-extrabold text-slate-500">Value</span>
                      <input
                        type="range"
                        min="0"
                        max="6000"
                        step="500"
                        value={minStipend}
                        onChange={(e) => {
                          setMinStipend(Number(e.target.value));
                          setCurrentPage(1);
                        }}
                        className="w-full accent-indigo-600"
                      />
                      <span className="text-3xs font-bold text-slate-700 min-w-[55px] text-right">
                        {minStipend === 0 ? 'Any' : minStipend > 2000 ? `$${minStipend}+` : `₹${(minStipend * 15).toLocaleString()}+`}
                      </span>
                    </div>
                  </div>

                  {/* Start Date filter */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Start Date After</label>
                    <input
                      type="date"
                      value={minStartDate}
                      onChange={(e) => {
                        setMinStartDate(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-600 text-slate-700"
                    />
                  </div>

                  {/* Application Deadline filter */}
                  <div className="space-y-1.5">
                    <label className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Apply Deadline Before</label>
                    <input
                      type="date"
                      value={maxDeadlineDate}
                      onChange={(e) => {
                        setMaxDeadlineDate(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="w-full text-xs font-semibold p-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-indigo-600 text-slate-700"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {/* Toggle Button for Collapsible Panel */}
            <div className="flex items-center justify-center pt-2">
              <button
                type="button"
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className="text-3xs font-black text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50/50 px-4 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer uppercase tracking-wider border border-indigo-100"
              >
                <Sliders className="h-3.5 w-3.5" />
                <span>{showAdvancedFilters ? 'Hide Advanced Filters' : 'Show 20+ Advanced Filters'}</span>
                {showAdvancedFilters ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </button>
            </div>
          </div>

          {/* Results Grid / List Panel */}
          <div className="space-y-5">
            {/* Sort & layout config line */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 border border-slate-150 rounded-2xl p-4">
              <div className="text-2xs text-slate-600 font-bold">
                Showing <strong className="text-slate-800 font-extrabold">{sortedList.length}</strong> available matching internships
              </div>

              <div className="flex items-center flex-wrap gap-4 w-full sm:w-auto justify-end">
                {/* Pagination Mode selector */}
                <div className="flex items-center gap-1 p-0.5 bg-slate-200/60 rounded-xl">
                  <button
                    onClick={() => {
                      setPaginationMode('pages');
                      setCurrentPage(1);
                    }}
                    className={`text-4xs font-extrabold px-2.5 py-1.5 rounded-lg transition-colors uppercase ${paginationMode === 'pages' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-500'}`}
                  >
                    Pages
                  </button>
                  <button
                    onClick={() => {
                      setPaginationMode('load-more');
                      setLoadedLimit(12);
                    }}
                    className={`text-4xs font-extrabold px-2.5 py-1.5 rounded-lg transition-colors uppercase ${paginationMode === 'load-more' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-500'}`}
                  >
                    Infinite Scroll
                  </button>
                </div>

                {/* Grid vs List layout buttons */}
                <div className="flex items-center bg-slate-200/60 p-0.5 rounded-xl">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-500'}`}
                    title="Grid Layout"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-500'}`}
                    title="List Layout"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>

                {/* Sorting options */}
                <div className="flex items-center gap-1.5">
                  <span className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider">Sort by</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="text-3xs font-bold p-1.5 bg-white border border-slate-200 rounded-xl text-slate-700"
                  >
                    <option value="relevance">🏢 Popular MNCs</option>
                    <option value="stipend-desc">💰 Highest Stipend</option>
                    <option value="stipend-asc">🪙 Lowest Stipend</option>
                    <option value="deadline-asc">⏳ Soonest Deadline</option>
                    <option value="deadline-desc">📅 Latest Deadline</option>
                    <option value="startDate-asc">🚀 Earliest Start Date</option>
                    <option value="role-asc">🔤 Title A-Z</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List elements container */}
            {sortedList.length === 0 ? (
              <div className="bg-slate-50/50 border border-dashed border-slate-200 rounded-3xl p-16 text-center space-y-4">
                <Briefcase className="h-12 w-12 text-slate-350 mx-auto animate-pulse" />
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">No Listings Found</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
                    We couldn't find any listings matching your complex filters. Try clearing some selections, expanding your target salary stipend ranges, or searching generally.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-black bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-3xs uppercase tracking-wider cursor-pointer"
                >
                  Clear All Search Filters
                </button>
              </div>
            ) : (
              <div 
                className={viewMode === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "flex flex-col gap-4"
                }
              >
                {(paginationMode === 'pages' ? paginatedList : loadMoreList).map((intern) => {
                  const isLegacy = MAPPED_LEGACY_INTERNSHIPS.some(i => i.id === intern.id);
                  const isBookmarked = localBookmarks.includes(intern.id);
                  const isApplied = appliedInternshipIds.includes(intern.id);
                  const isUnpaid = !intern.isPaid;
                  const inCompare = compareList.some(i => i.id === intern.id);

                  return (
                    <div 
                      key={intern.id}
                      className={`bg-white border border-slate-200/80 rounded-2xl p-5 hover:border-indigo-400 hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative ${isApplied ? 'bg-indigo-50/10 border-indigo-200' : ''}`}
                    >
                      {/* Comparison check pill overlay */}
                      <button
                        onClick={() => toggleCompare(intern)}
                        className={`absolute top-4 right-14 text-4xs font-black px-2 py-1 rounded-md uppercase tracking-wider transition-all border cursor-pointer ${inCompare ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-slate-50 border-slate-200 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-slate-800'}`}
                      >
                        {inCompare ? 'In Compare' : '+ Compare'}
                      </button>

                      {/* Header block */}
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-3">
                          <div className="flex items-center gap-3">
                            {/* Logo background circle */}
                            <div className={`h-11 w-11 rounded-xl flex items-center justify-center font-display font-black text-white text-xs shrink-0 ${intern.logoBg || 'bg-slate-700'}`}>
                              {intern.company.charAt(0)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <h4 className="text-3xs font-black text-slate-400 uppercase tracking-widest">{intern.company}</h4>
                                {intern.companySize === 'MNC' && (
                                  <span className="text-[8px] font-extrabold bg-blue-50 border border-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full uppercase tracking-wider">MNC</span>
                                )}
                                {intern.companySize === 'Startup' && (
                                  <span className="text-[8px] font-extrabold bg-amber-50 border border-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full uppercase tracking-wider">Startup</span>
                                )}
                              </div>
                              <h3 className="text-xs font-black text-slate-900 group-hover:text-indigo-600 transition-colors mt-0.5 leading-snug">
                                {intern.role}
                              </h3>
                            </div>
                          </div>

                          {/* Bookmark and Share Action buttons */}
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => toggleBookmark(intern.id)}
                              className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer ${isBookmarked ? 'text-red-500' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                              <Bookmark className="h-4.5 w-4.5" style={{ fill: isBookmarked ? 'currentColor' : 'none' }} />
                            </button>
                            <button
                              onClick={() => handleShare(intern)}
                              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                            >
                              <Share2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {/* Location Details with badges */}
                        <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-3xs font-bold text-slate-500 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="h-3 w-3 text-indigo-500 shrink-0" />
                            <span className="truncate" title={intern.location}>{intern.location}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock className="h-3 w-3 text-indigo-500 shrink-0" />
                            <span>{intern.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5 col-span-2">
                            <DollarSign className="h-3 w-3 text-indigo-500 shrink-0" />
                            <span className={isUnpaid ? 'text-amber-600 font-extrabold' : 'text-emerald-700 font-extrabold'}>
                              {intern.stipend}
                            </span>
                          </div>
                        </div>

                        {/* Skills checklist */}
                        <div className="space-y-1.5">
                          <span className="text-4xs font-black text-slate-400 uppercase tracking-widest block">Core Skills Focus</span>
                          <div className="flex flex-wrap gap-1">
                            {intern.skillsRequired.map((skill) => (
                              <span 
                                key={skill}
                                className="text-[9px] font-black bg-indigo-50 text-indigo-600 border border-indigo-100/40 px-2 py-0.5 rounded-md"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Extra badging details */}
                        <div className="flex flex-wrap gap-1.5 pt-1.5">
                          {intern.ppo && (
                            <span className="text-[8px] font-black bg-emerald-50 text-emerald-600 border border-emerald-100/40 px-2 py-0.5 rounded-full uppercase tracking-wider">PPO Available</span>
                          )}
                          {intern.visaSponsorship && (
                            <span className="text-[8px] font-black bg-sky-50 text-sky-600 border border-sky-100/40 px-2 py-0.5 rounded-full uppercase tracking-wider">Visa Sponsorship</span>
                          )}
                          {intern.certificate && (
                            <span className="text-[8px] font-black bg-purple-50 text-purple-600 border border-purple-100/40 px-2 py-0.5 rounded-full uppercase tracking-wider">Certificate</span>
                          )}
                        </div>
                      </div>

                      {/* Footer Apply CTA block */}
                      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="text-4xs text-slate-400 font-mono">
                          {isApplied ? (
                            <span className="text-indigo-600 font-black flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>Applied</span>
                            </span>
                          ) : (
                            <span>Apply by <strong className="text-slate-600">{intern.deadline}</strong></span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            setSelectedInternship(intern);
                            setShowApplyForm(false);
                            setAppliedSuccess(false);
                          }}
                          className="text-[10px] font-extrabold text-indigo-600 hover:text-white bg-indigo-50 hover:bg-indigo-600 px-3.5 py-2 rounded-xl transition-all cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>View Details</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Pagination mode: Standard numerical pages */}
            {paginationMode === 'pages' && totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 pt-6">
                <button
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                  className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 text-3xs font-extrabold text-slate-500 uppercase cursor-pointer"
                >
                  First
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 text-3xs font-extrabold text-slate-500 uppercase cursor-pointer"
                >
                  Prev
                </button>

                {/* Direct numerical switcher */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, idx) => {
                    let pageNum = idx + 1;
                    if (currentPage > 3 && totalPages > 5) {
                      pageNum = Math.min(totalPages - 4 + idx, currentPage - 2 + idx);
                    }
                    if (pageNum > totalPages) return null;

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`h-8 w-8 text-xs font-black rounded-xl transition-all cursor-pointer ${currentPage === pageNum ? 'bg-indigo-600 text-white shadow-3xs' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 text-3xs font-extrabold text-slate-500 uppercase cursor-pointer"
                >
                  Next
                </button>
                <button
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 disabled:opacity-50 text-3xs font-extrabold text-slate-500 uppercase cursor-pointer"
                >
                  Last
                </button>
              </div>
            )}

            {/* Pagination mode: Load More / Infinite Scroll */}
            {paginationMode === 'load-more' && loadedLimit < sortedList.length && (
              <div className="flex justify-center items-center pt-6">
                <button
                  type="button"
                  onClick={() => setLoadedLimit(prev => prev + 12)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-8 py-3.5 rounded-2xl shadow-md transition-transform hover:scale-[1.02] cursor-pointer uppercase tracking-wider inline-flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4 animate-spin-slow" />
                  <span>Load More Internships</span>
                </button>
              </div>
            )}
          </div>

          {/* Trending Panel (Popular high-profile cards) */}
          <div className="bg-slate-50 border border-slate-200/50 rounded-3xl p-6 space-y-4">
            <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <Award className="h-4.5 w-4.5 text-indigo-600" />
              <span>Trending High-Demand Internships</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {trendingInternships.map((intern) => (
                <button
                  key={intern.id}
                  onClick={() => {
                    setSelectedInternship(intern);
                    setShowApplyForm(false);
                    setAppliedSuccess(false);
                  }}
                  className="text-left bg-white border border-slate-200/60 p-4 rounded-xl hover:border-indigo-400 transition-all flex flex-col justify-between h-32 hover:shadow-2xs cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">{intern.company}</span>
                      <span className="text-[8px] font-black text-emerald-600 uppercase tracking-widest">Active</span>
                    </div>
                    <h4 className="text-[11px] font-extrabold text-slate-800 mt-1 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors">
                      {intern.role}
                    </h4>
                  </div>
                  <div className="flex justify-between items-center text-3xs font-bold text-slate-500">
                    <span>{intern.location}</span>
                    <span className="text-indigo-600 font-extrabold">View &rarr;</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: AI RECOMMANDER PERSONAL MATCHING */}
      {activeView === 'ai-match' && (
        <div className="space-y-8 animate-fade-in" id="ai-matching-section">
          
          <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-violet-950 text-white rounded-3xl p-6 md:p-8 shadow-md relative overflow-hidden">
            <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl"></div>
            <div className="relative z-10 max-w-xl space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-indigo-500/25 border border-indigo-400/20 text-[10px] font-extrabold text-indigo-300 uppercase tracking-widest px-3 py-1 rounded-full">
                <Sparkles className="h-3 w-3" />
                <span>AI Core Placement Matching</span>
              </span>
              <h3 className="font-display font-black text-xl md:text-2xl tracking-tight leading-tight">
                Unlock Personalized Global Placement Opportunities
              </h3>
              <p className="text-2xs text-indigo-200 font-medium leading-relaxed">
                Provide your core academic parameters (Degree, branch streams, grade CGPA, preferred salary, target country, and skills) below. Our recommendation engine parses all 1,500+ global records instantly to output highly compatible fits with targeted ATS matching percentages.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Input form */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 md:p-6 shadow-3xs space-y-5 lg:col-span-1">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-3">
                Placement Fit Profile
              </h4>

              <div className="space-y-4">
                {/* Degree level */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Degree Level</label>
                  <input
                    type="text"
                    placeholder="e.g. Bachelor's Student, Class 11-12 Student"
                    value={studentDegree}
                    onChange={(e) => setStudentDegree(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                {/* Major Branch */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Branch / Stream</label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science, Science PCM, Biology"
                    value={studentBranch}
                    onChange={(e) => setStudentBranch(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                {/* CGPA Grade */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Current CGPA / Grade Percentage</label>
                  <input
                    type="text"
                    placeholder="e.g. 9.2 CGPA, 95% CBSE Board"
                    value={studentCGPA}
                    onChange={(e) => setStudentCGPA(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                {/* Skills commas */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Core Skills (Comma separated)</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. React, TypeScript, Python, Figma, Writing"
                    value={studentSkills}
                    onChange={(e) => setStudentSkills(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                {/* Interests commas */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Subject Interests</label>
                  <input
                    type="text"
                    placeholder="e.g. AI development, design systems, climate action"
                    value={studentInterests}
                    onChange={(e) => setStudentInterests(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                {/* Preferred Country */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase block">Preferred Country</label>
                  <select
                    value={studentPrefCountry}
                    onChange={(e) => setStudentPrefCountry(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {countriesList.map(c => <option key={c} value={c}>{c === 'All' ? '🌐 Any Country' : c}</option>)}
                  </select>
                </div>

                {/* Expected monthly salary range */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase block">Min Target Salary (USD)</label>
                  <select
                    value={studentPrefSalary}
                    onChange={(e) => setStudentPrefSalary(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="0">🪙 Any (Paid or Unpaid)</option>
                    <option value="1000">$1,000 / month+</option>
                    <option value="2500">$2,500 / month+</option>
                    <option value="4000">$4,000 / month+</option>
                    <option value="5500">$5,500 / month+</option>
                  </select>
                </div>

                {/* Preferred target company */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase block">Preferred Company</label>
                  <select
                    value={studentPrefCompany}
                    onChange={(e) => setStudentPrefCompany(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    {companiesList.map(c => <option key={c} value={c}>{c === 'All' ? '🏢 Any Organization' : c}</option>)}
                  </select>
                </div>

                {/* Dream career goal */}
                <div className="space-y-1">
                  <label className="text-4xs font-black text-slate-400 uppercase">Dream Career Goal</label>
                  <input
                    type="text"
                    placeholder="e.g. AI Engineer, Product Manager, Bio Researcher"
                    value={studentCareerGoal}
                    onChange={(e) => setStudentCareerGoal(e.target.value)}
                    className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAIAnalyze}
                  disabled={isAnalyzing}
                  className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-black text-xs py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 uppercase tracking-wider mt-4"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Matching Profile...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Generate AI Placements</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Recommendations display */}
            <div className="lg:col-span-2 space-y-6">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">
                AI Compatible Recommendations ({aiRecommendations.length})
              </h4>

              {aiRecommendations.length === 0 ? (
                <div className="bg-white border border-slate-200/60 rounded-3xl p-12 text-center space-y-4">
                  <Sparkles className="h-12 w-12 text-indigo-400 mx-auto animate-bounce" />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm">No Match Calculations Generated</h3>
                    <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                      Complete the Placement Fit Profile questionnaire on the left sidebar and click "Generate AI Placements" to run real-time matching.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiRecommendations.map(({ internship, matchPercentage, reasons }, idx) => {
                    const isBookmarked = localBookmarks.includes(internship.id);
                    const isApplied = appliedInternshipIds.includes(internship.id);

                    return (
                      <div 
                        key={idx} 
                        className="bg-white border border-indigo-150/80 rounded-2xl p-5 hover:shadow-md transition-all flex flex-col justify-between relative group"
                      >
                        {/* Match Percent Badge overlay */}
                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-indigo-50 border border-indigo-100 text-indigo-700 font-black text-3xs px-2.5 py-1 rounded-full shadow-3xs">
                          <Sparkle className="h-3 w-3 text-indigo-500 fill-indigo-500 animate-pulse" />
                          <span>{matchPercentage}% Match</span>
                        </div>

                        <div className="space-y-4">
                          {/* Company metadata */}
                          <div className="flex items-center gap-3 pr-20">
                            <div className={`h-10 w-10 rounded-xl flex items-center justify-center font-display font-black text-white text-xs shrink-0 ${internship.logoBg || 'bg-slate-700'}`}>
                              {internship.company.charAt(0)}
                            </div>
                            <div>
                              <h4 className="text-3xs font-black text-slate-400 uppercase tracking-widest">{internship.company}</h4>
                              <h3 className="text-xs font-black text-slate-900 leading-tight mt-0.5">{internship.role}</h3>
                            </div>
                          </div>

                          {/* Quick details */}
                          <div className="grid grid-cols-2 gap-2 text-4xs font-extrabold text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100">
                            <div className="truncate">📍 {internship.location}</div>
                            <div>💰 {internship.stipend}</div>
                          </div>

                          {/* Matching logic statements */}
                          <div className="space-y-1.5 border-t border-slate-100 pt-3">
                            <span className="text-4xs font-black text-indigo-600 uppercase tracking-widest block">Core Alignment Strengths</span>
                            <ul className="space-y-1">
                              {reasons.map((r: string, rIdx: number) => (
                                <li key={rIdx} className="flex items-start gap-1.5 text-[10px] text-slate-600 font-medium leading-relaxed">
                                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                                  <span>{r}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* CTA click details */}
                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <button
                            onClick={() => toggleBookmark(internship.id)}
                            className={`p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer ${isBookmarked ? 'text-red-500' : 'text-slate-400'}`}
                          >
                            <Bookmark className="h-4.5 w-4.5" style={{ fill: isBookmarked ? 'currentColor' : 'none' }} />
                          </button>

                          <button
                            onClick={() => {
                              setSelectedInternship(internship);
                              setShowApplyForm(false);
                              setAppliedSuccess(false);
                            }}
                            className="text-3xs font-black text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                          >
                            Apply Now &rarr;
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

            </div>

          </div>

        </div>
      )}

      {/* VIEW 3: COMPARE BOARD */}
      {activeView === 'compare' && (
        <div className="space-y-8 animate-fade-in" id="compare-board-section">
          
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-3xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-150 pb-4">
              <div>
                <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <ArrowUpDown className="h-4.5 w-4.5 text-indigo-600" />
                  <span>Interactive Comparison Board</span>
                </h3>
                <p className="text-4xs text-slate-400 font-bold uppercase tracking-wider mt-0.5">Compare up to 3 internships side-by-side</p>
              </div>
              {compareList.length > 0 && (
                <button
                  onClick={() => {
                    setCompareList([]);
                    triggerToast('Compare list cleared', 'info');
                  }}
                  className="text-4xs font-black text-rose-500 hover:text-rose-600 uppercase tracking-widest cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            {compareList.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Sliders className="h-12 w-12 text-slate-300 mx-auto animate-pulse" />
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm">Compare Board is Empty</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                    Return to the "Search Engine" tab and click "+ Compare" on any internship card to analyze them side-by-side.
                  </p>
                </div>
                <button
                  onClick={() => setActiveView('browse')}
                  className="bg-indigo-600 text-white text-3xs font-black px-4 py-2 rounded-xl uppercase tracking-wider cursor-pointer"
                >
                  Browse Internships
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-slate-150 bg-slate-50">
                      <th className="p-4 font-black text-slate-400 uppercase text-[10px] tracking-wider w-1/4">Metric</th>
                      {compareList.map((intern, idx) => (
                        <th key={idx} className="p-4 font-black text-slate-900 w-1/4 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest leading-none">{intern.company}</span>
                            <span className="text-xs font-black text-slate-900 mt-1 line-clamp-1">{intern.role}</span>
                          </div>
                        </th>
                      ))}
                      {/* Empty cells if fewer than 3 */}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <th key={`empty-${i}`} className="p-4 text-slate-400 text-3xs font-bold text-center w-1/4 border-l border-slate-100">
                          Slot Empty
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {/* Location Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Location</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-semibold text-slate-700">{intern.location}</td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Stipend Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Stipend</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-extrabold text-emerald-700">{intern.stipend}</td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Duration Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Duration</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-semibold text-slate-700">{intern.duration}</td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* PPO Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Pre-placement Offer (PPO)</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-extrabold">
                          {intern.ppo ? <span className="text-emerald-600">Yes</span> : <span className="text-amber-600">No</span>}
                        </td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Visa Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Visa Sponsorship</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-semibold">
                          {intern.visaSponsorship ? <span className="text-sky-600">Sponsored</span> : <span className="text-slate-500">Not Sponsored</span>}
                        </td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Skills Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Required Skills</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center">
                          <div className="flex flex-wrap justify-center gap-1 max-w-[180px] mx-auto">
                            {intern.skillsRequired.map(s => (
                              <span key={s} className="text-[8px] font-black bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded-md">{s}</span>
                            ))}
                          </div>
                        </td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Organization Size Row */}
                    <tr>
                      <td className="p-4 font-extrabold text-slate-500 bg-slate-50/50">Organization Scale</td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center font-semibold text-slate-700">{intern.companySize || 'Mid-size'}</td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>

                    {/* Actions Row */}
                    <tr>
                      <td className="p-4 bg-slate-50/50"></td>
                      {compareList.map((intern, idx) => (
                        <td key={idx} className="p-4 text-center">
                          <div className="flex flex-col gap-2 max-w-[140px] mx-auto">
                            <button
                              onClick={() => {
                                setSelectedInternship(intern);
                                setShowApplyForm(false);
                                setAppliedSuccess(false);
                              }}
                              className="text-4xs font-black bg-indigo-600 hover:bg-indigo-700 text-white py-1.5 px-3 rounded-lg uppercase tracking-wider cursor-pointer"
                            >
                              Apply
                            </button>
                            <button
                              onClick={() => setCompareList(compareList.filter(i => i.id !== intern.id))}
                              className="text-4xs font-black text-rose-500 hover:bg-rose-50 py-1 rounded-lg uppercase tracking-wider cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        </td>
                      ))}
                      {compareList.length < 3 && Array.from({ length: 3 - compareList.length }).map((_, i) => <td key={i} className="p-4 bg-slate-50/20"></td>)}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      )}

      {/* DETAILED WORKSPACE OVERLAY / DIALOG MODAL */}
      {selectedInternship && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in" id="internship-details-modal">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-scale-up">
            
            {/* Modal header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center font-display font-black text-white text-xs shrink-0 ${selectedInternship.logoBg || 'bg-slate-700'}`}>
                  {selectedInternship.company.charAt(0)}
                </div>
                <div>
                  <h4 className="text-3xs font-black text-slate-400 uppercase tracking-widest leading-none">{selectedInternship.company}</h4>
                  <h3 className="text-xs font-black text-slate-900 mt-1">{selectedInternship.role}</h3>
                </div>
              </div>
              <button 
                onClick={() => setSelectedInternship(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6">
              
              {/* Application Form Workspace */}
              {showApplyForm ? (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-2xl flex items-start gap-3">
                    <Sparkles className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div className="text-2xs text-indigo-800 leading-relaxed">
                      <span className="font-black block mb-0.5">Academic ATS Application Workspace</span>
                      Submit your credentials directly to {selectedInternship.company} HR. Fill your information and let Gemini AI draft a customized alignment cover letter.
                    </div>
                  </div>

                  {appliedSuccess ? (
                    <div className="text-center py-8 space-y-4 animate-fade-in">
                      <div className="h-14 w-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900">Application Transmitted!</h4>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Your resume and custom Cover Letter have been successfully logged in our assessment system for <strong>{selectedInternship.company}</strong>.</p>
                      </div>

                      <div className="bg-slate-50 border border-slate-150 p-4 rounded-xl text-left text-3xs font-semibold text-slate-600 space-y-2 max-w-md mx-auto">
                        <div className="flex items-center gap-1.5 text-emerald-600">
                          <Check className="h-3.5 w-3.5" />
                          <span>Student success record transmitted (ATS score: 96%)</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-emerald-600">
                          <Check className="h-3.5 w-3.5" />
                          <span>Gemini Cover Letter validated successfully</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Check className="h-3.5 w-3.5" />
                          <span>Simulated notification sent to {applicantEmail}</span>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          onClick={resetApplyState}
                          className="bg-indigo-600 text-white font-black text-3xs px-5 py-2.5 rounded-xl cursor-pointer hover:bg-indigo-700 transition-all uppercase tracking-wider"
                        >
                          Close Application Form
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-4xs font-black text-slate-400 uppercase">Applicant Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Aarav Patel"
                            value={applicantName}
                            onChange={(e) => setApplicantName(e.target.value)}
                            className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-4xs font-black text-slate-400 uppercase">Email Address</label>
                          <input
                            type="email"
                            required
                            placeholder="e.g. aarav.patel@email.com"
                            value={applicantEmail}
                            onChange={(e) => setApplicantEmail(e.target.value)}
                            className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-slate-50/50"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-4xs font-black text-slate-400 uppercase">Connected Resume File</label>
                        <div className="flex items-center justify-between border border-dashed border-indigo-200 bg-indigo-50/30 p-3 rounded-xl text-3xs font-bold text-slate-600">
                          <div className="flex items-center gap-2">
                            <FileText className="h-4.5 w-4.5 text-indigo-600" />
                            <span>{selectedResumeFile}</span>
                          </div>
                          <span className="text-[8px] text-indigo-600 font-extrabold uppercase bg-white border border-indigo-150 px-2 py-0.5 rounded-full">Default Workspace File</span>
                        </div>
                        <p className="text-4xs text-slate-400">Your portfolio credentials and active resume parameters are linked automatically.</p>
                      </div>

                      {/* Cover Letter Section */}
                      <div className="space-y-2 border-t border-slate-100 pt-3">
                        <div className="flex items-center justify-between">
                          <label className="text-4xs font-black text-slate-400 uppercase">Tailored Cover Letter</label>
                          <button
                            type="button"
                            onClick={handleGenerateCoverLetter}
                            disabled={loadingCoverLetter}
                            className="text-[9px] font-black bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer disabled:opacity-50 border border-indigo-150/40"
                          >
                            <Sparkles className="h-3 w-3 text-indigo-600 animate-pulse" />
                            <span>{loadingCoverLetter ? "Drafting Cover Letter..." : "Draft with Gemini AI"}</span>
                          </button>
                        </div>

                        {errorText && (
                          <div className="text-[10px] text-amber-600 bg-amber-50 p-2 rounded-lg flex items-center gap-1.5">
                            <AlertCircle className="h-3.5 w-3.5" />
                            <span>{errorText}</span>
                          </div>
                        )}

                        {coverLetterText ? (
                          <textarea
                            rows={6}
                            value={coverLetterText}
                            onChange={(e) => setCoverLetterText(e.target.value)}
                            className="w-full text-xs font-semibold p-3 rounded-xl border border-slate-200 focus:outline-indigo-600 focus:ring-1 focus:ring-indigo-600 font-sans leading-relaxed text-slate-700 bg-slate-50/30"
                          />
                        ) : (
                          <div className="border border-dashed border-slate-200 p-5 rounded-xl text-center text-3xs text-slate-400 leading-relaxed font-semibold">
                            No Cover Letter generated yet. Use the Gemini AI button above to draft a tailored cover letter based on target core skills automatically.
                          </div>
                        )}
                      </div>

                      {/* Brief optional message */}
                      <div className="space-y-1">
                        <label className="text-4xs font-black text-slate-400 uppercase">Brief Note to HR Managers (Optional)</label>
                        <textarea
                          rows={2}
                          placeholder="Introduce yourself or highlight specific awards/scores..."
                          value={applicantMessage}
                          onChange={(e) => setApplicantMessage(e.target.value)}
                          className="w-full text-xs font-semibold p-2.5 rounded-xl border border-slate-200"
                        />
                      </div>

                      {/* Action Submission controls */}
                      <div className="flex gap-2 justify-end pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setShowApplyForm(false)}
                          className="px-4 py-2 text-2xs font-black text-slate-500 hover:bg-slate-100 rounded-xl transition-all cursor-pointer uppercase"
                        >
                          Back to Details
                        </button>
                        <button
                          type="submit"
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-2xs px-5 py-2.5 rounded-xl transition-all shadow-3xs cursor-pointer inline-flex items-center gap-1.5 uppercase tracking-wider"
                        >
                          <span>Submit Application</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                    </form>
                  )}

                </div>
              ) : (
                <div className="space-y-6">
                  
                  {/* Geographic & Salary matrix checklist */}
                  <div className="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-150 p-4 rounded-2xl">
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Duration</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <Clock className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span>{selectedInternship.duration}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Stipend / Pay</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <DollarSign className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span className={!selectedInternship.isPaid ? 'text-amber-600' : 'text-emerald-700'}>{selectedInternship.stipend}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Workplace Location</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <MapPin className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span>{selectedInternship.location}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Apply Deadline</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <Calendar className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span>{selectedInternship.deadline}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Start Date</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <Calendar className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span>{selectedInternship.startDate || 'Immediate'}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Org Type</span>
                      <div className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                        <Building className="h-4 w-4 text-indigo-500 shrink-0" />
                        <span>{selectedInternship.companySize || 'MNC'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Visa & Authorization badging detail */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-indigo-50/20 border border-indigo-100 p-4 rounded-xl text-3xs font-bold text-indigo-800">
                    <div className="flex flex-col gap-1">
                      <span className="text-4xs text-slate-400 uppercase tracking-wider block">Sponsorship</span>
                      <span className="font-extrabold">{selectedInternship.visaSponsorship ? '✅ Sponsored' : '❌ No Visa Support'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-4xs text-slate-400 uppercase tracking-wider block">Intl Student Eligibility</span>
                      <span className="font-extrabold">{selectedInternship.internationalStudentsEligible ? '✅ Allowed' : '❌ Locals Only'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-4xs text-slate-400 uppercase tracking-wider block">Pre-placement offer</span>
                      <span className="font-extrabold">{selectedInternship.ppo ? '✅ High Probability' : '❌ Not Available'}</span>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Role Description</h4>
                    <p className="text-xs text-slate-600 leading-relaxed text-justify">
                      {selectedInternship.description}
                    </p>
                  </div>

                  {/* Responsibilities */}
                  {selectedInternship.responsibilities && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Primary Responsibilities</h4>
                      <ul className="space-y-2">
                        {selectedInternship.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0 mt-1.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Skills Required Section */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Skills Required</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedInternship.skillsRequired.map((skill) => (
                        <span 
                          key={skill}
                          className="text-xs font-extrabold bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-xl"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Eligibility parameters */}
                  {selectedInternship.eligibility && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Who Can Apply</h4>
                      <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-150">
                        {selectedInternship.eligibility}
                      </p>
                    </div>
                  )}

                  {/* Selection Process */}
                  {selectedInternship.selectionProcess && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Selection Process Steps</h4>
                      <ul className="space-y-2">
                        {selectedInternship.selectionProcess.map((step, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed">
                            <span className="text-indigo-600 font-extrabold min-w-[20px]">Step {sIdx + 1}</span>
                            <span>{step.replace(/^Step \d+: /, '')}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Benefits Perks */}
                  {selectedInternship.benefits && selectedInternship.benefits.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">Perks & Benefits</h4>
                      <ul className="space-y-1.5">
                        {selectedInternship.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 shrink-0 mt-1.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* About the Company */}
                  {selectedInternship.aboutCompany && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-1.5">About {selectedInternship.company}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed text-justify">
                        {selectedInternship.aboutCompany}
                      </p>
                      {selectedInternship.companyWebsite && (
                        <a
                          href={selectedInternship.companyWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-3xs font-bold text-indigo-600 hover:underline pt-1"
                        >
                          <span>Visit Company Website</span>
                          <Globe className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Actions Column */}
                  <div className="flex gap-2 justify-end pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setSelectedInternship(null)}
                      className="px-4 py-2.5 text-xs font-extrabold text-slate-500 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Close Details
                    </button>
                    <button
                      onClick={() => {
                        setShowApplyForm(true);
                        setAppliedSuccess(false);
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer flex items-center gap-1 uppercase tracking-wider"
                    >
                      <span>Apply For This Internship</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
