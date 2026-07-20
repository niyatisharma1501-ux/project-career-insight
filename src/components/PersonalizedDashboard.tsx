import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Award, 
  TrendingUp, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  BookOpen, 
  FileText, 
  Briefcase, 
  Sparkles, 
  Bookmark, 
  User, 
  Target, 
  AlertTriangle, 
  MapPin, 
  DollarSign, 
  ChevronRight, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Flame, 
  RefreshCw, 
  Heart,
  ExternalLink,
  ClipboardList
} from 'lucide-react';
import { Career, Internship } from '../types';
import { EntranceExam } from '../data/examsData';
import { College, Scholarship } from '../data/collegesData';
import { careers as CAREERS_POOL } from '../data/careersData';
import { ENTRANCE_EXAMS } from '../data/examsData';
import { COLLEGES, SCHOLARSHIPS } from '../data/collegesData';

interface PersonalizedDashboardProps {
  userName: string;
  userGrade: string;
  userBoard: string;
  bookmarkedCareers: Career[];
  bookmarkedColleges: College[];
  bookmarkedScholarships: any[];
  bookmarkedExams: EntranceExam[];
  appliedInternships: any[];
  appliedScholarships: any[];
  onViewCareer?: (id: string) => void;
  setActiveTab: (tabId: string) => void;
  user?: any;
  userProfile?: any;
  onSignInClick?: () => void;
}

interface CompletedCourse {
  id: string;
  title: string;
  platform: string;
  dateCompleted: string;
  hours: number;
  grade: string;
}

export default function PersonalizedDashboard({
  userName = "Aarav Patel",
  userGrade = "10",
  userBoard = "CBSE",
  bookmarkedCareers = [],
  bookmarkedColleges = [],
  bookmarkedScholarships = [],
  bookmarkedExams = [],
  appliedInternships = [],
  appliedScholarships = [],
  onViewCareer,
  setActiveTab,
  user,
  userProfile,
  onSignInClick
}: PersonalizedDashboardProps) {
  
  // XP/Level Gamification
  const [dashboardXp, setDashboardXp] = useState<number>(340);
  const [streakDays, setStreakDays] = useState<number>(5);

  // Focus Category for career recommendations
  const [recommendationCategory, setRecommendationCategory] = useState<'tech' | 'medical' | 'management' | 'creative'>('tech');

  // Career Goals State (Persisted in localStorage)
  const [shortTermGoal, setShortTermGoal] = useState<string>('');
  const [longTermGoal, setLongTermGoal] = useState<string>('');
  const [isGoalsEditing, setIsGoalsEditing] = useState<boolean>(false);

  // Skill Progress States with level-up simulation
  const [skills, setSkills] = useState([
    { name: "Frontend Development (React)", progress: 65, level: 3, category: "tech" },
    { name: "Python Scripting", progress: 40, level: 2, category: "tech" },
    { name: "UI/UX Design (Figma)", progress: 80, level: 4, category: "creative" },
    { name: "Statistical Data Analysis", progress: 30, level: 1, category: "tech" },
    { name: "Public Speaking & Debate", progress: 50, level: 2, category: "management" },
    { name: "Academic Scientific Research", progress: 20, level: 1, category: "medical" }
  ]);

  // Completed Courses State with manual log form
  const [completedCourses, setCompletedCourses] = useState<CompletedCourse[]>([
    { id: "c1", title: "Introduction to React and Vite", platform: "Scrimba", dateCompleted: "2026-03-10", hours: 12, grade: "A+" },
    { id: "c2", title: "Data Analysis Foundation with Python", platform: "Coursera", dateCompleted: "2026-05-18", hours: 24, grade: "A" },
    { id: "c3", title: "Human-Computer Interaction Essentials", platform: "Interaction Design Foundation", dateCompleted: "2026-06-02", hours: 8, grade: "Distinction" }
  ]);

  // Course Form States
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCoursePlatform, setNewCoursePlatform] = useState('');
  const [newCourseDate, setNewCourseDate] = useState('');
  const [newCourseHours, setNewCourseHours] = useState<number>(10);
  const [newCourseGrade, setNewCourseGrade] = useState('A');

  // Active Challenge checkoffs
  const [challenges, setChallenges] = useState([
    { id: "ch1", task: "Take Stream Finder Diagnostic Quiz", completed: true, xp: 100 },
    { id: "ch2", task: "Submit mock application for 1 remote internship", completed: false, xp: 150 },
    { id: "ch3", task: "Practice any core industry skill to next Level", completed: false, xp: 80 },
    { id: "ch4", task: "Achieve ATS Resume Score of 85+ in Resume Builder", completed: false, xp: 120 },
    { id: "ch5", task: "Save at least 3 career paths in your custom bookmarked directory", completed: true, xp: 50 }
  ]);

  // Countdown timer dates state
  const [examCountdownDates] = useState([
    { name: "JEE Main (Engineering)", date: "2026-11-15T09:00:00" },
    { name: "NEET UG (Medical Entrance)", date: "2026-12-04T10:00:00" },
    { name: "CLAT (Law Gateway)", date: "2026-12-07T14:00:00" },
    { name: "CBSE Class XII Boards", date: "2027-02-15T08:30:00" },
    { name: "SAT Standardized Test", date: "2026-10-03T09:00:00" }
  ]);

  // Real-time counter logic state (seconds tick)
  const [currentSeconds, setCurrentSeconds] = useState(0);

  // Scholarship dynamic alerts with statuses
  const [scholarshipAlerts, setScholarshipAlerts] = useState([
    { id: "alert-01", name: "KVPY Fellowship Scheme", status: "Reviewing Eligibility", award: "₹5,000 / month", matchRate: "High (PCM Focused)", date: "2026-09-30" },
    { id: "alert-02", name: "Sahu Sahu Educational Support Grant", status: "Not Started", award: "₹45,000 / year", matchRate: "Moderate Match", date: "2026-10-15" },
    { id: "alert-03", name: "Canva Pro Academic Creator Grant", status: "Drafting Cover Letter", award: "$1,500 One-time", matchRate: "Perfect (Design Focused)", date: "2026-08-30" }
  ]);

  // Certificates Viewer Modal
  const [selectedCert, setSelectedCert] = useState<CompletedCourse | null>(null);

  // Resume Score state (Calculated from localStorage or fallback)
  const [resumeScore, setResumeScore] = useState<number>(78);
  const [resumeIssues, setResumeIssues] = useState<string[]>([]);

  // Bookmark navigation sub-tab
  const [bookmarkSubTab, setBookmarkSubTab] = useState<'careers' | 'colleges' | 'scholarships' | 'exams'>('careers');

  // Load and save career goals, challenges, and calculate resume score dynamically
  useEffect(() => {
    // 1. Timer Tick
    const interval = setInterval(() => {
      setCurrentSeconds(prev => prev + 1);
    }, 1000);

    // 2. Load Career Goals
    const storedShort = localStorage.getItem('career_dashboard_short_term_goal');
    const storedLong = localStorage.getItem('career_dashboard_long_term_goal');
    if (storedShort) setShortTermGoal(storedShort);
    else setShortTermGoal("Complete Class XII exams with 95%+ and master React/TypeScript fundamentals.");
    if (storedLong) setLongTermGoal(storedLong);
    else setLongTermGoal("Become an AI Full-Stack Engineer at a premium product company or launch a digital startup.");

    // 3. Load Courses
    const storedCourses = localStorage.getItem('career_dashboard_completed_courses');
    if (storedCourses) {
      try {
        setCompletedCourses(JSON.parse(storedCourses));
      } catch (e) {
        console.error(e);
      }
    }

    // 4. Calculate dynamic resume score based on actual Resume Builder workspace
    const storedResume = localStorage.getItem('career_insight_resume_workspace');
    if (storedResume) {
      try {
        const parsed = JSON.parse(storedResume);
        let score = 50; // base score
        const issues: string[] = [];

        if (parsed.personalInfo?.fullName) score += 10;
        else issues.push("Specify applicant full name");

        if (parsed.personalInfo?.summary && parsed.personalInfo.summary.length > 30) score += 10;
        else issues.push("Expand personal career summary description");

        if (parsed.skills && parsed.skills.length >= 4) score += 15;
        else issues.push("Add at least 4 professional skills to portfolio");

        if (parsed.experience && parsed.experience.length >= 1) score += 10;
        else issues.push("Log your internship or extracurricular work experience");

        if (parsed.projects && parsed.projects.length >= 2) score += 15;
        else issues.push("Create and describe at least 2 hands-on projects");

        setResumeScore(score);
        setResumeIssues(issues);
      } catch (e) {
        setResumeScore(78);
        setResumeIssues(["Add more project logs", "Add professional social links"]);
      }
    } else {
      setResumeScore(65);
      setResumeIssues([
        "Draft career target objective description",
        "Add at least 4 key skills in Resume Builder",
        "Describe your technical projects with code repository links"
      ]);
    }

    return () => clearInterval(interval);
  }, [currentSeconds]);

  // Goals Save Handler
  const handleSaveGoals = () => {
    localStorage.setItem('career_dashboard_short_term_goal', shortTermGoal);
    localStorage.setItem('career_dashboard_long_term_goal', longTermGoal);
    setIsGoalsEditing(false);
    setDashboardXp(prev => prev + 30); // Award XP for planning
  };

  // Toggle Challenge completion
  const handleToggleChallenge = (id: string) => {
    setChallenges(prev => prev.map(ch => {
      if (ch.id === id) {
        const newCompleted = !ch.completed;
        if (newCompleted) {
          setDashboardXp(x => x + ch.xp);
        } else {
          setDashboardXp(x => Math.max(0, x - ch.xp));
        }
        return { ...ch, completed: newCompleted };
      }
      return ch;
    }));
  };

  // Level Up Skill
  const handlePracticeSkill = (skillName: string) => {
    setSkills(prev => prev.map(sk => {
      if (sk.name === skillName) {
        let newProgress = sk.progress + 15;
        let newLevel = sk.level;
        if (newProgress >= 100) {
          newProgress = 0;
          newLevel += 1;
          setDashboardXp(x => x + 100); // Massive XP for level up!
        } else {
          setDashboardXp(x => x + 10); // Standard practice XP
        }
        return { ...sk, progress: newProgress, level: newLevel };
      }
      return sk;
    }));
  };

  // Completed Course Submit
  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle || !newCoursePlatform) {
      alert("Please provide a Course Title and Platform.");
      return;
    }
    const newCourse: CompletedCourse = {
      id: "course-" + Date.now(),
      title: newCourseTitle,
      platform: newCoursePlatform,
      dateCompleted: newCourseDate || new Date().toISOString().split('T')[0],
      hours: Number(newCourseHours),
      grade: newCourseGrade
    };

    const updated = [newCourse, ...completedCourses];
    setCompletedCourses(updated);
    localStorage.setItem('career_dashboard_completed_courses', JSON.stringify(updated));

    // Award XP
    setDashboardXp(prev => prev + 150);

    // Reset Form
    setNewCourseTitle('');
    setNewCoursePlatform('');
    setNewCourseDate('');
    setShowCourseForm(false);
  };

  // Delete course
  const handleDeleteCourse = (id: string) => {
    const updated = completedCourses.filter(c => c.id !== id);
    setCompletedCourses(updated);
    localStorage.setItem('career_dashboard_completed_courses', JSON.stringify(updated));
  };

  // Dynamic Careers Recommendations based on target category
  const getRecommendedCareers = () => {
    const filtered = CAREERS_POOL.filter(car => {
      if (recommendationCategory === 'tech') return car.streamId === 'science_pcm' || car.classification === 'technical';
      if (recommendationCategory === 'medical') return car.streamId === 'science_pcb';
      if (recommendationCategory === 'management') return car.streamId === 'commerce' || car.classification === 'business';
      if (recommendationCategory === 'creative') return car.streamId === 'humanities' || car.classification === 'creative';
      return true;
    });
    return filtered.slice(0, 3);
  };

  // Real-time Countdown Calculator
  const calculateTimeRemaining = (targetDateStr: string) => {
    const total = Date.parse(targetDateStr) - Date.now();
    if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    
    return { days, hours, minutes, seconds };
  };

  // Scholarship status updates
  const handleUpdateScholarshipAlertStatus = (id: string, newStatus: string) => {
    setScholarshipAlerts(prev => prev.map(alert => {
      if (alert.id === id) {
        return { ...alert, status: newStatus };
      }
      return alert;
    }));
  };

  // Math for Overall Career Progress Ring
  const activeChallengesCompleted = challenges.filter(c => c.completed).length;
  const completedCoursesCount = completedCourses.length;
  const milestonesTotal = 5;
  const milestonesCompleted = (activeChallengesCompleted >= 3 ? 1 : 0) + 
                            (completedCoursesCount >= 1 ? 1 : 0) + 
                            (resumeScore >= 80 ? 1 : 0) + 
                            (bookmarkedCareers.length >= 2 ? 1 : 0) + 
                            (shortTermGoal.length > 20 ? 1 : 0);

  const overallProgressPercentage = Math.round((milestonesCompleted / milestonesTotal) * 100);

  return (
    <div className="space-y-8" id="personalized-dashboard-container">
      {/* Dynamic unauthenticated warning banner */}
      {!user && (
        <div className="bg-gradient-to-r from-indigo-50 via-indigo-50/40 to-violet-50 border border-indigo-100 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-3xs animate-fade-in mb-2">
          <div className="flex items-center gap-3 text-center sm:text-left flex-col sm:flex-row">
            <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-900">Cloud Sync is Inactive (Browsing as Guest)</h4>
              <p className="text-3xs text-slate-500 font-semibold mt-0.5">Your dashboard progress and bookmarks will reset when you refresh. Sign in to save your career assessment scores and goals permanently.</p>
            </div>
          </div>
          <button
            onClick={onSignInClick}
            className="shrink-0 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-extrabold text-[10px] px-4 py-2 rounded-xl hover:from-indigo-700 hover:to-violet-700 transition-all active:scale-95 shadow-sm uppercase tracking-wider cursor-pointer"
          >
            Connect Cloud Account
          </button>
        </div>
      )}
      
      {/* 1. Header with Gamified Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <LayoutDashboard className="h-6 w-6 text-indigo-600" />
            <span>My Personalized Career Dashboard</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
            <span>Welcome back, <strong className="text-slate-800">{userName}</strong> (Class {userGrade}, {userBoard} Board).</span>
            {user ? (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-150 text-[8px] font-extrabold text-emerald-700 uppercase tracking-wider">
                <span className="h-1 w-1 rounded-full bg-emerald-500 animate-pulse"></span>
                Cloud Synced
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-50 border border-amber-150 text-[8px] font-extrabold text-amber-700 uppercase tracking-wider">
                Guest Mode
              </span>
            )}
          </p>
        </div>

        {/* Gamified Gamification Panel */}
        <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 p-3 rounded-2xl shadow-3xs shrink-0 w-full md:w-auto justify-around">
          {/* Level Display */}
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 text-white font-display font-black text-xs flex items-center justify-center shadow-sm">
              Lvl {Math.floor(dashboardXp / 250) + 1}
            </div>
            <div>
              <div className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Dashboard XP</div>
              <div className="text-2xs font-extrabold text-slate-800">{dashboardXp % 250} / 250 XP</div>
              <div className="w-24 bg-slate-200 h-1 rounded-full mt-1 overflow-hidden">
                <div 
                  className="bg-indigo-600 h-1 transition-all duration-300"
                  style={{ width: `${((dashboardXp % 250) / 250) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Daily Streak */}
          <div className="border-l border-slate-200 pl-4 flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Flame className="h-6 w-6 fill-amber-500 text-amber-500 animate-pulse" />
            </div>
            <div>
              <div className="text-4xs font-bold text-slate-400 uppercase tracking-widest">Login Streak</div>
              <div className="text-xs font-black text-amber-600">{streakDays} Days Row</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Dashboard Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Column 1 & 2: Primary Content */}
        <div className="lg:col-span-2 space-y-6">

          {/* Widget 1: Career Progress */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs relative overflow-hidden" id="widget-career-progress">
            <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <TrendingUp className="h-4.5 w-4.5 text-indigo-600" />
                  <span>Overall Career Progress Match</span>
                </h3>
                <p className="text-4xs text-slate-400 font-bold uppercase">Milestones & Core Targets Achievement Rate</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-black text-indigo-600">{overallProgressPercentage}% Completed</span>
                <div className="relative h-12 w-12 shrink-0">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="24" cy="24" r="18" strokeWidth="4" stroke="#f1f5f9" fill="transparent" />
                    <circle cx="24" cy="24" r="18" strokeWidth="4" stroke="#4f46e5" fill="transparent" 
                      strokeDasharray={2 * Math.PI * 18}
                      strokeDashoffset={2 * Math.PI * 18 * (1 - overallProgressPercentage / 100)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-bold text-4xs text-indigo-600">
                    {milestonesCompleted}/{milestonesTotal}
                  </div>
                </div>
              </div>
            </div>

            {/* Checklist items representing academic roadmap milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-3xs font-semibold text-slate-600 border border-slate-100">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${activeChallengesCompleted >= 3 ? 'text-emerald-500 fill-emerald-50' : 'text-slate-350'}`} />
                <span>Complete {activeChallengesCompleted >= 3 ? '3' : '3'} Challenges ({activeChallengesCompleted}/3 done)</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-3xs font-semibold text-slate-600 border border-slate-100">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${completedCoursesCount >= 1 ? 'text-emerald-500 fill-emerald-50' : 'text-slate-350'}`} />
                <span>Log & Verify at least 1 course</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-3xs font-semibold text-slate-600 border border-slate-100">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${resumeScore >= 80 ? 'text-emerald-500 fill-emerald-50' : 'text-slate-350'}`} />
                <span>Optimize Resume Score to 80+ ({resumeScore}%)</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-3xs font-semibold text-slate-600 border border-slate-100">
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${bookmarkedCareers.length >= 2 ? 'text-emerald-500 fill-emerald-50' : 'text-slate-350'}`} />
                <span>Bookmark 2+ Careers ({bookmarkedCareers.length} saved)</span>
              </div>
            </div>
          </div>

          {/* Widget 2: Interactive Career Goals (Editable) */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-career-goals">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Target className="h-4.5 w-4.5 text-indigo-600" />
                <span>Personal Career Goals</span>
              </h3>
              {isGoalsEditing ? (
                <button
                  onClick={handleSaveGoals}
                  className="bg-indigo-600 text-white font-extrabold text-4xs px-3 py-1 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Save Goals
                </button>
              ) : (
                <button
                  onClick={() => setIsGoalsEditing(true)}
                  className="text-4xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  Edit Goals
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-indigo-50/50 border border-indigo-100/40 p-4 rounded-2xl space-y-2">
                <span className="text-4xs font-black text-indigo-600 uppercase tracking-widest block">Short-Term Target (12 Months)</span>
                {isGoalsEditing ? (
                  <textarea
                    rows={3}
                    value={shortTermGoal}
                    onChange={(e) => setShortTermGoal(e.target.value)}
                    className="w-full text-2xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-white"
                  />
                ) : (
                  <p className="text-2xs font-semibold text-slate-700 leading-relaxed italic">{shortTermGoal}</p>
                )}
              </div>

              <div className="bg-emerald-50/50 border border-emerald-100/40 p-4 rounded-2xl space-y-2">
                <span className="text-4xs font-black text-emerald-600 uppercase tracking-widest block">Long-Term Aspiration (5 Years)</span>
                {isGoalsEditing ? (
                  <textarea
                    rows={3}
                    value={longTermGoal}
                    onChange={(e) => setLongTermGoal(e.target.value)}
                    className="w-full text-2xs font-semibold p-2.5 rounded-xl border border-slate-200 bg-white"
                  />
                ) : (
                  <p className="text-2xs font-semibold text-slate-700 leading-relaxed italic">{longTermGoal}</p>
                )}
              </div>
            </div>
          </div>

          {/* Widget 3: Recommended & Saved Careers */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-5" id="widget-recommended-careers">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Sparkles className="h-4.5 w-4.5 text-indigo-600 animate-pulse" />
                <span>Recommended Careers</span>
              </h3>
              
              {/* Recommendation Category Pills */}
              <div className="flex gap-1 bg-slate-100 p-0.5 rounded-xl">
                {(['tech', 'medical', 'management', 'creative'] as const).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setRecommendationCategory(cat)}
                    className={`text-[9px] font-black uppercase px-2 py-1.5 rounded-lg transition-all ${recommendationCategory === cat ? 'bg-white text-indigo-600 shadow-3xs' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {getRecommendedCareers().map(car => (
                <div 
                  key={car.id}
                  className="bg-slate-50/60 border border-slate-150 rounded-2xl p-4 flex flex-col justify-between hover:border-indigo-300 transition-all group"
                >
                  <div className="space-y-3">
                    <span className="text-4xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md uppercase">
                      {car.demandLevel} Demand
                    </span>
                    <div>
                      <h4 className="text-2xs font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {car.title}
                      </h4>
                      <p className="text-4xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                        {car.shortDescription}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onViewCareer && onViewCareer(car.id)}
                    className="text-4xs font-black text-indigo-600 mt-4 pt-2 border-t border-slate-100/60 flex items-center justify-between group-hover:text-indigo-800"
                  >
                    <span>View Roadmap</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>

            {/* Saved Careers */}
            <div className="mt-6 pt-5 border-t border-slate-100 space-y-3">
              <h4 className="text-xs font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Bookmark className="h-4 w-4 text-indigo-600" />
                <span>My Saved Careers ({bookmarkedCareers.length})</span>
              </h4>

              {bookmarkedCareers.length === 0 ? (
                <div className="border border-dashed border-slate-200 p-4 rounded-2xl text-center text-3xs text-slate-400">
                  No careers bookmarked yet. Browse the Career Catalog to save paths and align target credentials here.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bookmarkedCareers.map(car => (
                    <div 
                      key={car.id}
                      className="bg-white border border-slate-200 rounded-xl p-3 flex items-center justify-between hover:border-indigo-300 transition-all"
                    >
                      <div>
                        <h5 className="text-2xs font-extrabold text-slate-900">{car.title}</h5>
                        <p className="text-[10px] text-slate-500 mt-0.5">{car.requiredEducation}</p>
                      </div>
                      <button
                        onClick={() => onViewCareer && onViewCareer(car.id)}
                        className="text-4xs font-black text-indigo-600 hover:underline inline-flex items-center gap-0.5"
                      >
                        <span>Analyze</span>
                        <ChevronRight className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Widget 4: Unified Bookmarks Directory Viewer */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-bookmarks-directory">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Bookmark className="h-4.5 w-4.5 text-indigo-600" />
                <span>Unified Bookmarks Directory</span>
              </h3>
              
              {/* Filter tabs */}
              <div className="flex gap-1 bg-slate-50 p-1 border border-slate-150 rounded-xl">
                <button
                  onClick={() => setBookmarkSubTab('careers')}
                  className={`text-[9px] font-bold px-2 py-1 rounded-lg transition-all ${bookmarkSubTab === 'careers' ? 'bg-indigo-600 text-white shadow-3xs' : 'text-slate-500'}`}
                >
                  Careers ({bookmarkedCareers.length})
                </button>
                <button
                  onClick={() => setBookmarkSubTab('colleges')}
                  className={`text-[9px] font-bold px-2 py-1 rounded-lg transition-all ${bookmarkSubTab === 'colleges' ? 'bg-indigo-600 text-white shadow-3xs' : 'text-slate-500'}`}
                >
                  Colleges ({bookmarkedColleges.length})
                </button>
                <button
                  onClick={() => setBookmarkSubTab('scholarships')}
                  className={`text-[9px] font-bold px-2 py-1 rounded-lg transition-all ${bookmarkSubTab === 'scholarships' ? 'bg-indigo-600 text-white shadow-3xs' : 'text-slate-500'}`}
                >
                  Scholarships ({bookmarkedScholarships.length})
                </button>
                <button
                  onClick={() => setBookmarkSubTab('exams')}
                  className={`text-[9px] font-bold px-2 py-1 rounded-lg transition-all ${bookmarkSubTab === 'exams' ? 'bg-indigo-600 text-white shadow-3xs' : 'text-slate-500'}`}
                >
                  Exams ({bookmarkedExams.length})
                </button>
              </div>
            </div>

            {/* Selected Bookmark List */}
            <div className="space-y-2">
              {bookmarkSubTab === 'careers' && (
                bookmarkedCareers.length === 0 ? (
                  <p className="text-3xs text-slate-400 italic text-center py-4">No bookmarked careers.</p>
                ) : (
                  <div className="space-y-2">
                    {bookmarkedCareers.map(car => (
                      <div key={car.id} className="bg-slate-50 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                        <span>{car.title}</span>
                        <button onClick={() => onViewCareer && onViewCareer(car.id)} className="text-indigo-600 font-extrabold hover:underline">View Roadmap &rarr;</button>
                      </div>
                    ))}
                  </div>
                )
              )}

              {bookmarkSubTab === 'colleges' && (
                bookmarkedColleges.length === 0 ? (
                  <p className="text-3xs text-slate-400 italic text-center py-4">No bookmarked colleges.</p>
                ) : (
                  <div className="space-y-2">
                    {bookmarkedColleges.map(coll => (
                      <div key={coll.id} className="bg-slate-50 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                        <div>
                          <span>{coll.name}</span>
                          <span className="text-[10px] text-slate-400 block">{coll.location}</span>
                        </div>
                        <button onClick={() => setActiveTab('colleges')} className="text-indigo-600 font-extrabold hover:underline">Launch Explorer</button>
                      </div>
                    ))}
                  </div>
                )
              )}

              {bookmarkSubTab === 'scholarships' && (
                bookmarkedScholarships.length === 0 ? (
                  <p className="text-3xs text-slate-400 italic text-center py-4">No bookmarked scholarships.</p>
                ) : (
                  <div className="space-y-2">
                    {bookmarkedScholarships.map(sch => (
                      <div key={sch.id} className="bg-slate-50 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                        <div>
                          <span>{sch.name}</span>
                          <span className="text-[10px] text-slate-400 block">{sch.provider}</span>
                        </div>
                        <button onClick={() => setActiveTab('scholarships')} className="text-indigo-600 font-extrabold hover:underline">Launch Explorer</button>
                      </div>
                    ))}
                  </div>
                )
              )}

              {bookmarkSubTab === 'exams' && (
                bookmarkedExams.length === 0 ? (
                  <p className="text-3xs text-slate-400 italic text-center py-4">No bookmarked exams.</p>
                ) : (
                  <div className="space-y-2">
                    {bookmarkedExams.map(ex => (
                      <div key={ex.id} className="bg-slate-50 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                        <div>
                          <span>{ex.name}</span>
                          <span className="text-[10px] text-slate-400 block">Date: {ex.registrationDeadline}</span>
                        </div>
                        <button onClick={() => setActiveTab('exams')} className="text-indigo-600 font-extrabold hover:underline">Launch Hub</button>
                      </div>
                    ))}
                  </div>
                )
              )}
            </div>
          </div>

          {/* Widget 5: Completed Courses & Manual Logs */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-completed-courses">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="space-y-0.5">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <BookOpen className="h-4.5 w-4.5 text-indigo-600" />
                  <span>My Completed Courses</span>
                </h3>
                <p className="text-4xs text-slate-400 font-bold uppercase">Log academic classes, online MOOCs, or code labs</p>
              </div>

              <button
                onClick={() => setShowCourseForm(!showCourseForm)}
                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-black text-4xs px-3 py-1.5 rounded-xl inline-flex items-center gap-1"
              >
                <Plus className="h-3 w-3" />
                <span>Log New Course</span>
              </button>
            </div>

            {/* Optional manual add course form */}
            {showCourseForm && (
              <form onSubmit={handleAddCourse} className="bg-slate-50 p-4 rounded-2xl border border-slate-150 space-y-3 animate-fade-in">
                <h4 className="text-2xs font-extrabold text-slate-800">Add Academic Achievement Logs</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-4xs font-bold text-slate-400 uppercase">Course Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Modern Javascript Mastery"
                      value={newCourseTitle}
                      onChange={(e) => setNewCourseTitle(e.target.value)}
                      className="w-full text-3xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-4xs font-bold text-slate-400 uppercase">Platform / Institution</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Udemy / Coursera"
                      value={newCoursePlatform}
                      onChange={(e) => setNewCoursePlatform(e.target.value)}
                      className="w-full text-3xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-4xs font-bold text-slate-400 uppercase">Completion Date</label>
                    <input
                      type="date"
                      value={newCourseDate}
                      onChange={(e) => setNewCourseDate(e.target.value)}
                      className="w-full text-3xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-4xs font-bold text-slate-400 uppercase">Hours</label>
                      <input
                        type="number"
                        min={1}
                        value={newCourseHours}
                        onChange={(e) => setNewCourseHours(Number(e.target.value))}
                        className="w-full text-3xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-4xs font-bold text-slate-400 uppercase">Grade / Status</label>
                      <input
                        type="text"
                        value={newCourseGrade}
                        onChange={(e) => setNewCourseGrade(e.target.value)}
                        className="w-full text-3xs font-semibold p-2 rounded-lg border border-slate-200 bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCourseForm(false)}
                    className="text-4xs font-bold text-slate-500 py-1.5 px-3 hover:bg-slate-200 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-4xs py-1.5 px-3.5 rounded-lg"
                  >
                    Save Course & Gain +150 XP
                  </button>
                </div>
              </form>
            )}

            {/* Courses Table / List */}
            <div className="overflow-x-auto border border-slate-100 rounded-2xl">
              <table className="w-full text-left text-3xs font-medium text-slate-600 border-collapse">
                <thead className="bg-slate-50 text-slate-400 uppercase font-black tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="p-3">Course / Platform</th>
                    <th className="p-3">Completed Date</th>
                    <th className="p-3 text-center">Duration</th>
                    <th className="p-3 text-center">Grade</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white font-semibold">
                  {completedCourses.map(course => (
                    <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3">
                        <div className="font-extrabold text-slate-800">{course.title}</div>
                        <div className="text-[10px] text-slate-400">{course.platform}</div>
                      </td>
                      <td className="p-3 text-slate-500">{course.dateCompleted}</td>
                      <td className="p-3 text-center text-slate-500">{course.hours} hrs</td>
                      <td className="p-3 text-center">
                        <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-md font-bold text-[10px]">
                          {course.grade}
                        </span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => setSelectedCert(course)}
                          className="text-4xs font-black bg-indigo-50 hover:bg-indigo-100 text-indigo-600 px-2 py-1 rounded-md"
                        >
                          View Cert
                        </button>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="text-slate-400 hover:text-rose-500 p-1"
                        >
                          <Trash2 className="h-3 w-3 inline" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Column 3: Secondary Widget Sidebar */}
        <div className="space-y-6">

          {/* Widget 6: Exam Countdown Timers */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-exam-countdowns">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Clock className="h-4.5 w-4.5 text-indigo-600" />
                <span>Exam Countdown Timers</span>
              </h3>
              <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Months, days & hours to key gatekeepers</p>
            </div>

            <div className="space-y-3">
              {examCountdownDates.map(ex => {
                const time = calculateTimeRemaining(ex.date);
                const isUrgent = time.days < 100;
                return (
                  <div key={ex.name} className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl relative overflow-hidden">
                    {isUrgent && (
                      <span className="absolute top-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-rose-500 w-full" />
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-2xs font-extrabold text-slate-800 leading-tight block max-w-[70%]">
                        {ex.name}
                      </span>
                      {isUrgent ? (
                        <span className="text-[9px] font-black uppercase text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-md flex items-center gap-0.5 shrink-0">
                          <AlertTriangle className="h-2.5 w-2.5" />
                          <span>Approaching</span>
                        </span>
                      ) : (
                        <span className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md shrink-0">
                          On Track
                        </span>
                      )}
                    </div>

                    {/* Clock Readout */}
                    <div className="grid grid-cols-4 gap-1.5 text-center text-slate-800 font-mono">
                      <div className="bg-white border border-slate-200/60 p-1 rounded-lg">
                        <div className="text-xs font-black">{time.days}</div>
                        <div className="text-[8px] text-slate-400 uppercase font-sans font-bold">Days</div>
                      </div>
                      <div className="bg-white border border-slate-200/60 p-1 rounded-lg">
                        <div className="text-xs font-black">{time.hours}</div>
                        <div className="text-[8px] text-slate-400 uppercase font-sans font-bold">Hrs</div>
                      </div>
                      <div className="bg-white border border-slate-200/60 p-1 rounded-lg">
                        <div className="text-xs font-black">{time.minutes}</div>
                        <div className="text-[8px] text-slate-400 uppercase font-sans font-bold">Mins</div>
                      </div>
                      <div className="bg-white border border-slate-200/60 p-1 rounded-lg animate-pulse">
                        <div className="text-xs font-black text-indigo-600">{time.seconds}</div>
                        <div className="text-[8px] text-slate-400 uppercase font-sans font-bold">Secs</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Widget 7: Skill Level Up Core Progress */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-skill-progress">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Award className="h-4.5 w-4.5 text-indigo-600" />
                <span>My Skill Competency</span>
              </h3>
              <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Practicing expands your resume marketability</p>
            </div>

            <div className="space-y-4">
              {skills.map(sk => (
                <div key={sk.name} className="space-y-1.5">
                  <div className="flex justify-between items-center text-3xs">
                    <span className="font-extrabold text-slate-800 truncate max-w-[65%]">{sk.name}</span>
                    <span className="font-mono text-indigo-600 font-black">Level {sk.level} ({sk.progress}%)</span>
                  </div>
                  
                  {/* Progress Bar & Practice Button */}
                  <div className="flex items-center gap-2">
                    <div className="flex-grow bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200/50">
                      <div 
                        className="bg-indigo-600 h-2 transition-all duration-300"
                        style={{ width: `${sk.progress}%` }}
                      />
                    </div>
                    <button
                      onClick={() => handlePracticeSkill(sk.name)}
                      className="text-[9px] font-black bg-indigo-50 hover:bg-indigo-600 hover:text-white text-indigo-600 px-2 py-1 rounded-lg shrink-0 transition-all cursor-pointer"
                    >
                      Practice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Widget 8: Live Resume Score Auditor */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-resume-score">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <FileText className="h-4.5 w-4.5 text-indigo-600" />
                <span>Live ATS Resume Auditor</span>
              </h3>
              <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Calculated directly from AI Resume Builder</p>
            </div>

            {/* Score Ring / Dial */}
            <div className="flex items-center gap-4 bg-slate-50 border border-slate-100 p-4 rounded-2xl">
              <div className="relative h-16 w-16 shrink-0 flex items-center justify-center bg-white rounded-full border border-slate-200">
                <div className="text-center">
                  <div className={`text-sm font-black ${resumeScore >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {resumeScore}
                  </div>
                  <div className="text-[8px] text-slate-400 font-extrabold uppercase">ATS</div>
                </div>
              </div>

              <div>
                <h4 className="text-2xs font-black text-slate-900">
                  {resumeScore >= 80 ? "Highly Optimized!" : "Drafting Progress Needed"}
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed mt-0.5">
                  Your resume has solid foundational structural content. Complete the auditor audits below to hit 95+ score.
                </p>
              </div>
            </div>

            {/* Auditor issues */}
            {resumeIssues.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-4xs font-black text-slate-400 uppercase tracking-widest block">Actionable Checklist</span>
                {resumeIssues.map((issue, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-3xs text-slate-600 font-semibold bg-red-50/40 p-2 border border-red-100/30 rounded-xl">
                    <span className="h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                    <span>{issue}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => setActiveTab('resume_builder')}
              className="w-full text-center text-4xs font-black uppercase text-indigo-600 border border-indigo-200 hover:bg-indigo-50/50 py-2 rounded-xl transition-all cursor-pointer block"
            >
              Launch Resume Optimizer &rarr;
            </button>
          </div>

          {/* Widget 9: Gamified Weekly Challenges */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-weekly-challenges">
            <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
              <div>
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                  <ClipboardList className="h-4.5 w-4.5 text-indigo-600" />
                  <span>Weekly Challenges</span>
                </h3>
                <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Complete Tasks to unlock career achievements</p>
              </div>
              <Flame className="h-5 w-5 text-indigo-600 fill-indigo-50" />
            </div>

            <div className="space-y-2">
              {challenges.map(ch => (
                <button
                  key={ch.id}
                  onClick={() => handleToggleChallenge(ch.id)}
                  className={`w-full text-left p-3 rounded-2xl border text-3xs font-semibold flex items-center justify-between gap-3 transition-all cursor-pointer ${
                    ch.completed 
                      ? 'bg-emerald-50/50 border-emerald-200 text-slate-500' 
                      : 'bg-white border-slate-150 hover:border-indigo-400 text-slate-800 shadow-3xs'
                  }`}
                >
                  <div className="flex items-center gap-2 max-w-[80%]">
                    <CheckCircle2 className={`h-4.5 w-4.5 shrink-0 ${ch.completed ? 'text-emerald-500 fill-emerald-50' : 'text-slate-350'}`} />
                    <span className={ch.completed ? 'line-through text-slate-400 font-medium' : ''}>{ch.task}</span>
                  </div>
                  <span className={`text-[9px] font-black uppercase tracking-wider shrink-0 px-1.5 py-0.5 rounded-md ${ch.completed ? 'bg-slate-100 text-slate-400' : 'bg-indigo-50 text-indigo-600'}`}>
                    +{ch.xp} XP
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Widget 10: Scholarship Alerts Match */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-scholarship-alerts">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <AlertTriangle className="h-4.5 w-4.5 text-indigo-600" />
                <span>Scholarship Match Alerts</span>
              </h3>
              <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Active funding alerts synced to board eligibility</p>
            </div>

            <div className="space-y-3">
              {scholarshipAlerts.map(sch => (
                <div key={sch.id} className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-2xs font-extrabold text-slate-900 leading-tight">{sch.name}</h4>
                      <span className="text-[10px] text-slate-400 font-bold block mt-0.5">Award: {sch.award}</span>
                    </div>
                    <span className="text-[9px] font-black uppercase text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md shrink-0">
                      {sch.matchRate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100/60 text-3xs">
                    <span className="text-slate-400 font-mono">Apply by {sch.date}</span>
                    
                    {/* Interactive Dropdown for application tracking status */}
                    <select
                      value={sch.status}
                      onChange={(e) => handleUpdateScholarshipAlertStatus(sch.id, e.target.value)}
                      className="bg-white border border-slate-200 text-slate-700 p-1.5 rounded-lg focus:outline-indigo-600 text-[10px] font-extrabold"
                    >
                      <option value="Not Started">Not Started</option>
                      <option value="Reviewing Eligibility">Reviewing Eligibility</option>
                      <option value="Drafting Cover Letter">Drafting Cover Letter</option>
                      <option value="Applied">Applied</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Widget 11: Upcoming Deadlines Calendar */}
          <div className="bg-white border border-slate-200 rounded-3xl p-5 md:p-6 shadow-3xs space-y-4" id="widget-deadlines-calendar">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Calendar className="h-4.5 w-4.5 text-indigo-600" />
                <span>Upcoming Deadlines Calendar</span>
              </h3>
              <p className="text-4xs text-slate-400 font-bold uppercase mt-1">Aggregated target dates checklist</p>
            </div>

            <div className="space-y-2">
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
                  <span>IIT Bombay Merit Scholarship Submission</span>
                </div>
                <span className="text-slate-500 text-4xs font-mono">2026-08-15</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-amber-500 shrink-0" />
                  <span>Google India SWE Internship Application</span>
                </div>
                <span className="text-slate-500 text-4xs font-mono">2026-08-31</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
                  <span>JEE Main Standard Mock Test Series</span>
                </div>
                <span className="text-slate-500 text-4xs font-mono">2026-09-10</span>
              </div>
              <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex justify-between items-center text-3xs font-semibold">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>Meta Platform Design Intern Deadline</span>
                </div>
                <span className="text-slate-500 text-4xs font-mono">2026-09-15</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Certificate Viewer Modal Component */}
      {selectedCert && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto animate-fade-in" id="certificate-viewer-modal">
          <div className="bg-white rounded-3xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl relative animate-scale-up space-y-6">
            
            <button 
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-50 transition-colors"
            >
              <Trash2 className="h-4 w-4 text-slate-500" /> Close
            </button>

            <div className="border-8 border-double border-indigo-200 p-6 text-center space-y-6 bg-slate-50/50 rounded-2xl relative overflow-hidden">
              {/* Decorative Seals */}
              <div className="absolute -top-12 -left-12 h-24 w-24 rounded-full bg-indigo-200/20 blur-xl pointer-events-none" />
              <div className="absolute -bottom-12 -right-12 h-24 w-24 rounded-full bg-indigo-200/20 blur-xl pointer-events-none" />
              
              <div className="flex justify-center">
                <ShieldCheck className="h-14 w-14 text-indigo-600" />
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest">Certificate of Achievement</h3>
                <p className="text-4xs text-slate-500 font-bold uppercase tracking-wider">This verifies that student</p>
                <h2 className="text-base font-black text-indigo-900 tracking-tight">{userName}</h2>
                <p className="text-4xs text-slate-500 font-bold uppercase tracking-wider leading-relaxed">
                  has successfully logged, verified, and demonstrated professional competence in course modules
                </p>
                <h4 className="text-xs font-black text-slate-800 mt-2">{selectedCert.title}</h4>
                <p className="text-4xs text-slate-400">Issued via standard platform verification networks on {selectedCert.dateCompleted}</p>
              </div>

              <div className="pt-4 border-t border-slate-200/60 flex justify-between items-center text-4xs font-bold text-slate-400">
                <div className="text-left">
                  <span>PLATFORM</span>
                  <strong className="block text-slate-700 uppercase mt-0.5">{selectedCert.platform}</strong>
                </div>
                <div className="text-center">
                  <span>GRADE</span>
                  <strong className="block text-emerald-600 uppercase mt-0.5 font-black">{selectedCert.grade}</strong>
                </div>
                <div className="text-right">
                  <span>CERT HASH</span>
                  <strong className="block text-slate-700 font-mono mt-0.5">VERIFIED-{selectedCert.id.toUpperCase()}</strong>
                </div>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  alert("Simulating PDF download of achievement certificate...");
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-black text-3xs px-4 py-2 rounded-xl transition-all shadow-3xs cursor-pointer"
              >
                Download PDF Copy
              </button>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-3xs font-extrabold text-slate-600 hover:bg-slate-100 px-4 py-2 rounded-xl transition-all cursor-pointer"
              >
                Close Certificate
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
