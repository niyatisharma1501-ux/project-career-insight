import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { supabase, isSupabaseConfigured } from './lib/supabase';
import AuthModal from './components/AuthModal';
import { ToastContainer, ToastMessage } from './components/Toast';
import Navbar from './components/Navbar';
import StreamExplorer from './components/StreamExplorer';
import CareerExplorer from './components/CareerExplorer';
import Quiz from './components/Quiz';
import CareerComparer from './components/CareerComparer';
import FAQ from './components/FAQ';
import PathwayTree from './components/PathwayTree';
import { streams } from './data/streamsData';
import { careers } from './data/careersData';
import CareerDetailsPage from './components/CareerDetailsPage';

// Import newly created modular components
import UserProfile from './components/UserProfile';
import AdminAnalytics from './components/AdminAnalytics';
import ExamsHub from './components/ExamsHub';
import CollegesExplorer from './components/CollegesExplorer';
import AICounselor from './components/AICounselor';
import ScholarshipExplorer from './components/ScholarshipExplorer';
import ResumeBuilder from './components/ResumeBuilder';
import InternshipFinder from './components/InternshipFinder';
import PersonalizedDashboard from './components/PersonalizedDashboard';
import { SCHOLARSHIPS_DETAILED_POOL } from './data/scholarshipsData';

// Import data sources and types
import { ENTRANCE_EXAMS, EntranceExam } from './data/examsData';
import { COLLEGES, SCHOLARSHIPS, INTERNSHIPS } from './data/collegesData';
import { 
  GraduationCap, 
  MapPin, 
  Info, 
  Compass, 
  HeartHandshake,
  Binary,
  Dna,
  CircleDollarSign,
  Palette,
  Wrench,
  BookOpen,
  Home,
  Briefcase,
  Sparkles,
  Award,
  HelpCircle,
  Network,
  FileText,
  LayoutDashboard,
  Search,
  X
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [selectedStreamId, setSelectedStreamId] = useState<string>('science_pcm');
  const [homeTool, setHomeTool] = useState<'dashboard' | 'quiz' | 'catalog' | 'compare' | 'faqs' | 'tree'>('dashboard');
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFilter, setSearchFilter] = useState<'all' | 'careers' | 'streams' | 'exams' | 'colleges' | 'scholarships'>('all');

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: ToastMessage['type'] = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle search with Ctrl+K or Cmd+K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
        return;
      }

      // Check for Alt + Shift
      if (e.altKey && e.shiftKey) {
        const key = e.key.toUpperCase();
        if (key === 'H') {
          handleSetActiveTab('home');
          showToast('Navigated to Home Dashboard', 'info');
        } else if (key === 'D') {
          handleSetActiveTab('dashboard');
          showToast('Navigated to Student Dashboard', 'info');
        } else if (key === 'E') {
          handleSetActiveTab('exams');
          showToast('Navigated to Entrance Exams Hub', 'info');
        } else if (key === 'C') {
          handleSetActiveTab('colleges');
          showToast('Navigated to Colleges Explorer', 'info');
        } else if (key === 'S') {
          handleSetActiveTab('scholarships');
          showToast('Navigated to Scholarships Explorer', 'info');
        } else if (key === 'R') {
          handleSetActiveTab('resume_builder');
          showToast('Navigated to AI Resume Builder', 'info');
        } else if (key === 'I') {
          handleSetActiveTab('internship_finder');
          showToast('Navigated to Internship Finder', 'info');
        } else if (key === 'A') {
          handleSetActiveTab('ai_counselor');
          showToast('Navigated to AI Career Counselor', 'info');
        } else if (key === 'P') {
          handleSetActiveTab('profile');
          showToast('Navigated to Student Profile', 'info');
        } else if (key === 'M') {
          handleSetActiveTab('admin');
          showToast('Navigated to Admin Control Room', 'warning');
        }
      } else if (e.key === 'Escape') {
        setSelectedCareerId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Student Profile State
  const [userName, setUserName] = useState<string>('Aarav Patel');
  const [userBoard, setUserBoard] = useState<'CBSE' | 'ICSE' | 'IB' | 'State Board'>('CBSE');
  const [userGrade, setUserGrade] = useState<string>('10');

  // Supabase Authentication & Real-time Profile Synchronization States
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session) {
        setUser(session.user);
        
        // Fetch or auto-provision student profile table record
        const { data: profile } = await supabase.from('profiles').eq('id', session.user.id).single();
        if (profile) {
          setUserProfile(profile);
          setUserName(profile.name || 'Student');
          if (profile.currentClass) {
            setUserGrade(profile.currentClass.replace('Class ', ''));
          }
        } else {
          const newProfile = {
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.name || 'New Student',
            photo: session.user.user_metadata?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
            country: 'India',
            currentClass: 'Class 10',
            currentDegree: 'Secondary School',
            stream: 'General Secondary',
            interests: [],
            dreamCareer: '',
            skills: [],
            created_at: new Date().toISOString()
          };
          await supabase.from('profiles').insert(newProfile);
          setUserProfile(newProfile);
          setUserName(newProfile.name);
          setUserGrade('10');
        }

        // Fetch user bookmarks
        const { data: bms } = await supabase.from('bookmarks').eq('userId', session.user.id);
        if (bms && bms.length > 0) {
          const careerBms = bms.filter((b: any) => b.type === 'career').map((b: any) => b.itemId);
          const collegeBms = bms.filter((b: any) => b.type === 'college').map((b: any) => b.itemId);
          const examBms = bms.filter((b: any) => b.type === 'exam').map((b: any) => b.itemId);
          const scholarshipBms = bms.filter((b: any) => b.type === 'scholarship').map((b: any) => b.itemId);
          
          if (careerBms.length) setBookmarkedCareerIds(careerBms);
          if (collegeBms.length) setBookmarkedCollegeIds(collegeBms);
          if (examBms.length) setBookmarkedExamIds(examBms);
          if (scholarshipBms.length) setBookmarkedScholarshipIds(scholarshipBms);
        }

        // Fetch user tracker applications
        const { data: apps } = await supabase.from('applications').eq('userId', session.user.id);
        if (apps && apps.length > 0) {
          const internApps = apps.filter((a: any) => a.type === 'Internship').map((a: any) => a.itemId || a.name);
          const scholarshipApps = apps.filter((a: any) => a.type === 'Scholarship').map((a: any) => a.itemId || a.name);
          if (internApps.length) setAppliedInternshipIds(internApps);
          if (scholarshipApps.length) setAppliedScholarshipIds(scholarshipApps);
        }
      } else {
        setUser(null);
        setUserProfile(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Bookmarks & Application Tracker State
  const [bookmarkedCareerIds, setBookmarkedCareerIds] = useState<string[]>(['ai_engineer', 'cardiologist']);
  const [bookmarkedCollegeIds, setBookmarkedCollegeIds] = useState<string[]>(['iit_bombay']);
  const [bookmarkedScholarshipIds, setBookmarkedScholarshipIds] = useState<string[]>(['inspire_she']);
  const [bookmarkedExamIds, setBookmarkedExamIds] = useState<string[]>(['jee_main']);
  const [appliedInternshipIds, setAppliedInternshipIds] = useState<string[]>(['int_web_dev']);
  const [appliedScholarshipIds, setAppliedScholarshipIds] = useState<string[]>([]);

  // Admin Config and Active Data State
  const [exams, setExams] = useState<EntranceExam[]>(ENTRANCE_EXAMS);
  const [scholarshipPoolMillions, setScholarshipPoolMillions] = useState<number>(4.5);
  const [activityLogs, setActivityLogs] = useState<string[]>([
    `[09:12:30 AM] Admin portal initialized.`,
    `[09:15:22 AM] Simulated student 'Priya Nair' took Stream Finder Quiz. Result: PCM.`,
    `[09:44:01 AM] IIT Bombay admissions cutoff criteria synchronized for Year 2026.`,
    `[10:02:18 AM] Scholarship matching engine parsed National Talent Search (NTSE) specifications.`
  ]);

  // Derived Bookmarked States passed to components
  const bookmarkedCareers = careers.filter(c => bookmarkedCareerIds.includes(c.id));
  const bookmarkedColleges = COLLEGES.filter(c => bookmarkedCollegeIds.includes(c.id));
  const bookmarkedScholarships = [
    ...SCHOLARSHIPS.filter(s => bookmarkedScholarshipIds.includes(s.id)),
    ...SCHOLARSHIPS_DETAILED_POOL.filter(s => bookmarkedScholarshipIds.includes(s.id)).map(s => ({
      id: s.id,
      name: s.name,
      provider: s.provider,
      eligibility: s.eligibility[0] || '',
      awardAmount: s.awardAmount,
      deadline: s.deadline,
      category: (s.meritBased ? 'academic' : s.needBased ? 'need-based' : 'minority') as 'academic' | 'need-based' | 'sports' | 'minority' | 'women',
      streamId: s.streamId,
      website: s.website,
      description: s.description
    }))
  ];
  const bookmarkedExams = exams.filter(e => bookmarkedExamIds.includes(e.id));
  const appliedInternships = INTERNSHIPS.filter(i => appliedInternshipIds.includes(i.id));
  const appliedScholarships = [
    ...SCHOLARSHIPS.filter(s => appliedScholarshipIds.includes(s.id)),
    ...SCHOLARSHIPS_DETAILED_POOL.filter(s => appliedScholarshipIds.includes(s.id)).map(s => ({
      id: s.id,
      name: s.name,
      provider: s.provider,
      eligibility: s.eligibility[0] || '',
      awardAmount: s.awardAmount,
      deadline: s.deadline,
      category: (s.meritBased ? 'academic' : s.needBased ? 'need-based' : 'minority') as 'academic' | 'need-based' | 'sports' | 'minority' | 'women',
      streamId: s.streamId,
      website: s.website,
      description: s.description
    }))
  ];

  // Toggle bookmark callback for exams, colleges, scholarships, and careers
  const handleToggleBookmark = (id: string, type: 'exams' | 'colleges' | 'scholarships' | 'careers') => {
    if (type === 'exams') {
      const item = exams.find(e => e.id === id);
      const name = item ? item.name : id;
      setBookmarkedExamIds(prev => {
        const isBookmarked = prev.includes(id);
        if (isBookmarked) {
          showToast(`Removed "${name}" from exam checklist`, 'info');
          return prev.filter(x => x !== id);
        } else {
          showToast(`Added "${name}" to exam checklist`, 'success');
          return [...prev, id];
        }
      });
    } else if (type === 'colleges') {
      const item = COLLEGES.find(c => c.id === id);
      const name = item ? item.name : id;
      setBookmarkedCollegeIds(prev => {
        const isBookmarked = prev.includes(id);
        if (isBookmarked) {
          showToast(`Removed "${name}" from bookmarks`, 'info');
          return prev.filter(x => x !== id);
        } else {
          showToast(`Bookmarked university: "${name}"`, 'success');
          return [...prev, id];
        }
      });
    } else if (type === 'scholarships') {
      const item = SCHOLARSHIPS.find(s => s.id === id) || SCHOLARSHIPS_DETAILED_POOL.find(s => s.id === id);
      const name = item ? item.name : id;
      setBookmarkedScholarshipIds(prev => {
        const isBookmarked = prev.includes(id);
        if (isBookmarked) {
          showToast(`Removed "${name}" from scholarship watch list`, 'info');
          return prev.filter(x => x !== id);
        } else {
          showToast(`Saved scholarship: "${name}"`, 'success');
          return [...prev, id];
        }
      });
    } else if (type === 'careers') {
      const item = careers.find(c => c.id === id);
      const name = item ? item.title : id;
      setBookmarkedCareerIds(prev => {
        const isBookmarked = prev.includes(id);
        if (isBookmarked) {
          showToast(`Removed "${name}" from saved careers`, 'info');
          return prev.filter(x => x !== id);
        } else {
          showToast(`Bookmarked career pathway: "${name}"`, 'success');
          return [...prev, id];
        }
      });
    }
  };

  const handleApplyInternship = (id: string) => {
    const item = INTERNSHIPS.find(i => i.id === id);
    const title = item ? item.title : id;
    setAppliedInternshipIds(prev => {
      const isApplied = prev.includes(id);
      if (isApplied) {
        showToast(`Cancelled application for "${title}"`, 'info');
        return prev.filter(x => x !== id);
      } else {
        showToast(`Successfully applied for internship: "${title}"!`, 'success');
        return [...prev, id];
      }
    });
  };

  const handleApplyScholarship = (id: string) => {
    const item = SCHOLARSHIPS.find(s => s.id === id) || SCHOLARSHIPS_DETAILED_POOL.find(s => s.id === id);
    const name = item ? item.name : id;
    setAppliedScholarshipIds(prev => {
      const isApplied = prev.includes(id);
      if (isApplied) {
        showToast(`Withdrew application for "${name}"`, 'info');
        return prev.filter(x => x !== id);
      } else {
        showToast(`Successfully submitted application for: "${name}"!`, 'success');
        return [...prev, id];
      }
    });
  };

  const handleToggleExamStatus = (id: string) => {
    setExams(prev => prev.map(exam => {
      if (exam.id === id) {
        const nextStatus = exam.registrationStatus === 'Open' ? 'Closed' : 'Open';
        return {
          ...exam,
          registrationStatus: nextStatus
        };
      }
      return exam;
    }));

    const examName = exams.find(e => e.id === id)?.name || id;
    setActivityLogs(prev => [
      `[${new Date().toLocaleTimeString()}] Admin manually toggled registration status for ${examName}.`,
      ...prev.slice(0, 40)
    ]);
  };

  const handleTriggerMockActivity = () => {
    const mockNames = ['Priya Patel', 'Rahul Verma', 'Sneha Reddy', 'Aditya Sen', 'Ananya Iyer'];
    const mockActions = [
      'explored AI Engineering pathway',
      'applied for L\'Oreal Women in Science scholarship',
      'submitted JEE Main practice test (Score: 88%)',
      'bookmarked IIT Bombay aerospace engineering',
      'reviewed NEET exam eligibility rules'
    ];
    const randomName = mockNames[Math.floor(Math.random() * mockNames.length)];
    const randomAction = mockActions[Math.floor(Math.random() * mockActions.length)];
    const timestamp = new Date().toLocaleTimeString();
    
    setActivityLogs(prev => [
      `[${timestamp}] Live simulation: ${randomName} ${randomAction}.`,
      ...prev.slice(0, 40)
    ]);
  };

  const handleSetActiveTab = (tab: string) => {
    setSelectedCareerId(null); // Clear selected career details when navigating to a new tab
    if (tab === 'tree') {
      setActiveTab('home');
      setHomeTool('tree');
    } else if (tab === 'compare') {
      setActiveTab('home');
      setHomeTool('compare');
    } else if (tab === 'quiz') {
      setActiveTab('home');
      setHomeTool('quiz');
    } else if (tab === 'catalog') {
      setActiveTab('home');
      setHomeTool('catalog');
    } else if (tab === 'faqs') {
      setActiveTab('home');
      setHomeTool('faqs');
    } else {
      setActiveTab(tab);
      if (tab === 'home') {
        setHomeTool('dashboard');
      }
    }
  };

  // Cross-component callback: when clicking a career, open the dedicated Career Details Page
  const handleViewCareer = (careerId: string) => {
    setSelectedCareerId(careerId);
  };

  // Cross-component callback: when selecting a stream on the quiz result screen, go directly to that stream's page
  const handleExploreStreamFromQuiz = (streamId: string) => {
    setSelectedStreamId(streamId);
    setActiveTab(streamId);
  };

  const getStreamIcon = (id: string) => {
    switch (id) {
      case 'science_pcm':
        return Binary;
      case 'science_pcb':
        return Dna;
      case 'commerce':
        return CircleDollarSign;
      case 'humanities':
        return Palette;
      case 'vocational':
        return Wrench;
      default:
        return BookOpen;
    }
  };

  const getStreamColors = (id: string) => {
    switch (id) {
      case 'science_pcm':
        return { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', accent: 'bg-blue-600' };
      case 'science_pcb':
        return { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100', accent: 'bg-emerald-600' };
      case 'commerce':
        return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100', accent: 'bg-amber-600' };
      case 'humanities':
        return { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100', accent: 'bg-rose-600' };
      case 'vocational':
        return { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-100', accent: 'bg-purple-600' };
      default:
        return { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-100', accent: 'bg-slate-600' };
    }
  };

  const getStreamShortDesc = (id: string) => {
    switch (id) {
      case 'science_pcm':
        return 'Engineering & Tech';
      case 'science_pcb':
        return 'Medicine & Biotech';
      case 'commerce':
        return 'Business & Finance';
      case 'humanities':
        return 'Arts & Creative';
      case 'vocational':
        return 'Practical Skill Trades';
      default:
        return 'Academic Pathway';
    }
  };

  const renderHomeDashboard = () => {
    if (homeTool !== 'dashboard') {
      const getToolTitle = () => {
        switch (homeTool) {
          case 'tree': return 'Interactive Career Pathway Tree';
          case 'catalog': return 'Career Catalog & Path Finder';
          case 'quiz': return 'Stream Finder Quiz';
          case 'compare': return 'Career Comparer';
          case 'faqs': return 'FAQs & Academic Advice';
          default: return 'Career Guidance Tool';
        }
      };

      return (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <button
              onClick={() => setHomeTool('dashboard')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl border border-slate-200 bg-white transition-all shadow-3xs cursor-pointer"
            >
              <span>&larr; Back to Dashboard</span>
            </button>
            <div className="flex items-center gap-1.5 text-3xs font-extrabold text-slate-400 uppercase tracking-widest bg-slate-100 border border-slate-200/60 px-2.5 py-1.5 rounded-md">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              <span>Viewing: <span className="text-slate-700 font-black">{getToolTitle()}</span></span>
            </div>
          </div>
          
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs animate-fade-in" id="home-tool-container">
            {homeTool === 'tree' && (
              <PathwayTree currency={currency} onViewCareer={handleViewCareer} />
            )}
            {homeTool === 'quiz' && (
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900">Stream Finder Quiz</h3>
                  <p className="text-xs text-slate-500">Take this 12-question diagnostic test based on modern career guidance models.</p>
                </div>
                <Quiz onExploreStream={handleExploreStreamFromQuiz} />
              </div>
            )}
            {homeTool === 'catalog' && (
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900">Career Catalog & Path Finder</h3>
                  <p className="text-xs text-slate-500">Browse detailed career paths, average salary breakdowns, and high-school entry pathways.</p>
                </div>
                <CareerExplorer 
                  currency={currency} 
                  onViewCareer={handleViewCareer}
                />
              </div>
            )}
            {homeTool === 'compare' && (
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900">Career Comparer</h3>
                  <p className="text-xs text-slate-500">Compare up to three professional careers side-by-side to analyze salaries, job growth, and academic rigor.</p>
                </div>
                <CareerComparer currency={currency} onViewCareer={handleViewCareer} />
              </div>
            )}
            {homeTool === 'faqs' && (
              <div className="space-y-4">
                <div className="pb-4 border-b border-slate-100">
                  <h3 className="text-base font-extrabold text-slate-900">FAQs & Academic Advice</h3>
                  <p className="text-xs text-slate-500">Answers to the most common dilemmas faced by post-10th secondary school students.</p>
                </div>
                <FAQ />
              </div>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-16 animate-fade-in" id="home-dashboard">
        {/* Animated Background Blob & Decorative Elements */}
        <div className="absolute top-24 left-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-glowing" />
        <div className="absolute top-80 right-1/4 w-80 h-80 bg-violet-400/10 rounded-full blur-3xl pointer-events-none animate-pulse-glowing" style={{ animationDelay: '2s' }} />

        {/* Premium Startup Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8 sm:p-14 text-white shadow-2xl shadow-indigo-950/20" id="hero-banner">
          {/* Subtle Decorative Background Grid */}
          <div style={{ backgroundColor: '#d08f8f' }} className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_80%,transparent_100%)] opacity-30" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10px] font-black text-indigo-300 uppercase tracking-widest shadow-2xs animate-float-slow">
                <Sparkles className="h-4 w-4 text-indigo-400 animate-pulse" />
                <span>Award-winning Career Guidance Portal</span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tight text-white leading-[1.1]">
                Shape Your Post-10th <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300">
                  Academic Horizon
                </span>
              </h1>
              
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                Deep interactive guidance maps mapping academic streams to global careers, real-world salary metrics, competitive exams, and college search filters. Trusted by over 45,000+ secondary students worldwide.
              </p>

              {/* Action Buttons with high fidelity hover glows */}
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="group relative bg-gradient-to-r from-indigo-600 to-violet-700 hover:from-indigo-500 hover:to-violet-600 text-white font-black text-xs px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40 hover:-translate-y-0.5 duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <LayoutDashboard className="h-4.5 w-4.5" />
                  <span>Personalized Workspace</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                </button>
                <button
                  onClick={() => setHomeTool('quiz')}
                  className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-extrabold text-xs px-6 py-3.5 rounded-xl transition-all hover:border-white/30 backdrop-blur-md cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Evaluate My Profile</span>
                </button>
              </div>
            </div>

            {/* Interactive Decorative 3D Widget Card on the right */}
            <div className="relative w-full max-w-sm shrink-0 lg:block hidden">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-20 blur-xl animate-pulse-glowing" />
              <div className="relative bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Analytics Feed</span>
                  </div>
                  <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">Active</span>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/40 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-bold text-slate-500 block uppercase">Median Salary Package</span>
                      <span className="text-sm font-black text-white">{currency === 'INR' ? '₹18.4 LPA' : '$145k/yr'}</span>
                    </div>
                    <span className="text-emerald-500 text-[10px] font-black bg-emerald-500/10 px-1.5 py-0.5 rounded">+12.4%</span>
                  </div>

                  <div className="p-3 bg-slate-950/60 border border-slate-800/40 rounded-xl flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-bold text-slate-500 block uppercase">Scholarships Disbursed</span>
                      <span className="text-sm font-black text-white">450+ Active</span>
                    </div>
                    <span className="text-sky-400 text-[10px] font-black bg-sky-500/10 px-1.5 py-0.5 rounded">Listed</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-500 border border-slate-900 flex items-center justify-center text-[8px] font-black text-white">N</div>
                    <div className="w-6 h-6 rounded-full bg-emerald-500 border border-slate-900 flex items-center justify-center text-[8px] font-black text-white">R</div>
                    <div className="w-6 h-6 rounded-full bg-rose-500 border border-slate-900 flex items-center justify-center text-[8px] font-black text-white">A</div>
                  </div>
                  <p className="text-[9px] text-slate-400 font-bold">Recommended streams auto-generated this minute</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted By Schools Section */}
        <div className="text-center space-y-4">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
            Recognized and Trusted by Students & Counselors Worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="font-display font-black text-sm text-slate-500 tracking-wider">HARVARD EDUCATION FOUNDATION</span>
            <span className="font-display font-black text-sm text-slate-500 tracking-wider">OXFORD ACADEMIC COUNSEL</span>
            <span className="font-display font-black text-sm text-slate-500 tracking-wider">CBSE CORE GUIDE</span>
            <span className="font-display font-black text-sm text-slate-500 tracking-wider">ICSE ADMISSIONS BOARD</span>
          </div>
        </div>

        {/* 1. INTERACTIVE GUIDANCE TOOLS - REDESIGNED BENTO GRID */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Primary Diagnostics</span>
              <h2 className="text-lg sm:text-2xl font-display font-black text-slate-900 tracking-tight">
                Interactive Decision Modules
              </h2>
            </div>
            <span className="text-4xs text-slate-400 font-bold bg-slate-100 border border-slate-200/60 px-2 py-1 rounded-md">
              11 Modules Available
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Box 1: Stream Finder Quiz */}
            <button
              onClick={() => setHomeTool('quiz')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-amber-50 text-amber-600 group-hover:scale-110 transition-transform duration-300">
                  <Sparkles className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Stream Finder Quiz
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Map cognitive preferences, vocational alignments, and academic scores to the ideal high-school study stream.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Start Stream Quiz</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 2: Career Pathway Tree */}
            <button
              onClick={() => setHomeTool('tree')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-sky-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-sky-50 text-sky-600 group-hover:scale-110 transition-transform duration-300">
                  <Network className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Career Pathway Tree
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Trace branching connections from high school tracks through specialized college programs down to expert career positions.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Expand Pathway Tree</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 3: Entrance Exams Hub */}
            <button
              onClick={() => handleSetActiveTab('exams')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-violet-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-violet-50 text-violet-600 group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Entrance Exams Hub
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Competitive gateways syllabus, tips, key deadlines, question patterns, and practice test schedules.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Launch Exams Hub</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 4: Colleges & Funds */}
            <button
              onClick={() => handleSetActiveTab('colleges')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-blue-50 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Colleges & Funds Explorer
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Evaluate cutoffs, realistic costs of attendance, and placement history across premium universities.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Search Colleges</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 5: Scholarship Explorer */}
            <button
              onClick={() => handleSetActiveTab('scholarships')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-teal-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-teal-50 text-teal-600 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Scholarship Explorer
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Examine central corporate fellowships, regional support grants, and fee waiver rules with dossiers.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Search Scholarships</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 6: AI Resume Builder */}
            <button
              onClick={() => handleSetActiveTab('resume_builder')}
              style={{ backgroundColor: '#fffefe' }}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-rose-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-rose-50 text-rose-600 group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    AI Resume Builder
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Draft dynamic high school resumes, run real-time ATS scans, and receive bullet-point polishing tips.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Launch Resume Builder</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 7: Interactive Internship Finder */}
            <button
              onClick={() => handleSetActiveTab('internship_finder')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-emerald-50 text-emerald-600 group-hover:scale-110 transition-transform duration-300">
                  <Briefcase className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Internship Finder
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Acquire real student work experiences, match remote micro-internships, and write tailored cover letters.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Explore Internships</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 8: Career Catalog */}
            <button
              onClick={() => setHomeTool('catalog')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-indigo-50 text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                  <Compass className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Career Catalog
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Search over 45+ specialized career paths complete with milestones, salary ranges, and stream requirements.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Open Career Catalog</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

            {/* Box 9: Career Comparer */}
            <button
              onClick={() => setHomeTool('compare')}
              className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-fuchsia-500/10 to-transparent rounded-bl-full pointer-events-none" />
              <div className="space-y-4">
                <div className="p-3 rounded-xl inline-block bg-fuchsia-50 text-fuchsia-600 group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-5.5 w-5.5" />
                </div>
                <div>
                  <h3 className="font-display font-black text-slate-950 tracking-tight text-base leading-snug group-hover:text-indigo-600 transition-colors">
                    Career Comparer
                  </h3>
                  <p className="text-2xs text-slate-400 mt-2 leading-relaxed font-medium">
                    Side-by-side analysis of academic rigor, compensation potential, work environments, and job growth profiles.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-indigo-600 text-2xs font-extrabold mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                <span>Compare Careers</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
              </div>
            </button>

          </div>
        </div>

        {/* 2. CORE ACADEMIC STREAMS - REDESIGNED GRADIENT BENTO TILES */}
        <div className="space-y-6 pt-10 border-t border-slate-200/50">
          <div className="space-y-1">
            <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Academic Tracks</span>
            <h2 className="text-lg sm:text-2xl font-display font-black text-slate-900 tracking-tight">
              Browse Stream Directories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {streams.map((stream) => {
              const IconComponent = getStreamIcon(stream.id);
              const colors = getStreamColors(stream.id);
              return (
                <button
                  key={stream.id}
                  onClick={() => {
                    setSelectedStreamId(stream.id);
                    setActiveTab(stream.id);
                  }}
                  className="group flex flex-col justify-between p-6 rounded-3xl border border-slate-200/80 bg-white hover:border-indigo-500 hover:shadow-xl transition-all duration-300 text-left relative overflow-hidden cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className={`p-3 rounded-2xl inline-block ${colors.bg} ${colors.text} transition-transform duration-300 group-hover:scale-110`}>
                      <IconComponent className="h-5.5 w-5.5" />
                    </div>
                    <div>
                      <h3 className="font-display font-black text-slate-950 tracking-tight text-sm leading-tight group-hover:text-indigo-600 transition-colors">
                        {stream.name}
                      </h3>
                      <p className="text-[8px] font-black text-indigo-600 tracking-wider mt-1 uppercase">
                        {getStreamShortDesc(stream.id)}
                      </p>
                      <p className="text-3xs text-slate-400 mt-2 line-clamp-2 leading-relaxed font-semibold">
                        {stream.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-indigo-600 text-[10px] font-black mt-6 pt-3 border-t border-slate-100 w-full justify-between">
                    <span>Explore Track</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderActiveTabContent = () => {
    // Check if the active tab is one of the direct academic streams
    if (
      activeTab === 'science_pcm' || 
      activeTab === 'science_pcb' || 
      activeTab === 'commerce' || 
      activeTab === 'humanities' || 
      activeTab === 'vocational'
    ) {
      return (
        <StreamExplorer 
          currency={currency} 
          onViewCareer={handleViewCareer} 
          selectedStreamId={activeTab}
          setSelectedStreamId={(id) => {
            setSelectedStreamId(id);
            setActiveTab(id);
          }}
        />
      );
    }

    switch (activeTab) {
      case 'home':
        return renderHomeDashboard();
      case 'dashboard':
        return (
          <div className="space-y-6">
            <PersonalizedDashboard 
              userName={userName}
              userGrade={userGrade}
              userBoard={userBoard}
              bookmarkedCareers={bookmarkedCareers}
              bookmarkedColleges={bookmarkedColleges}
              bookmarkedScholarships={bookmarkedScholarships}
              bookmarkedExams={bookmarkedExams}
              appliedInternships={appliedInternships}
              appliedScholarships={appliedScholarships}
              onViewCareer={handleViewCareer}
              setActiveTab={setActiveTab}
              user={user}
              userProfile={userProfile}
              onSignInClick={() => setIsAuthModalOpen(true)}
            />
          </div>
        );
      case 'exams':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-5">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Entrance Exams Hub</h2>
              <p className="text-xs text-slate-500">Practice questions, syllabus breakdowns, and registration trackers for key entry gateways.</p>
            </div>
            <ExamsHub 
              onToggleBookmark={handleToggleBookmark} 
              bookmarkedExams={bookmarkedExamIds} 
            />
          </div>
        );
      case 'colleges':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-5">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Colleges & Funding Explorer</h2>
              <p className="text-xs text-slate-500">Discover premium national universities, match scholarships, and apply for early career internships.</p>
            </div>
            <CollegesExplorer 
              currency={currency}
              onToggleBookmark={handleToggleBookmark}
              bookmarkedColleges={bookmarkedCollegeIds}
              bookmarkedScholarships={bookmarkedScholarshipIds}
              appliedInternships={appliedInternshipIds}
              onApplyInternship={handleApplyInternship}
              onApplyScholarship={handleApplyScholarship}
              appliedScholarships={appliedScholarshipIds}
            />
          </div>
        );
      case 'scholarships':
        return (
          <div className="space-y-6">
            <ScholarshipExplorer 
              currency={currency}
              onToggleBookmark={handleToggleBookmark}
              bookmarkedScholarships={bookmarkedScholarshipIds}
              appliedScholarships={appliedScholarshipIds}
              onApplyScholarship={handleApplyScholarship}
            />
          </div>
        );
      case 'resume_builder':
        return (
          <div className="space-y-6">
            <ResumeBuilder onShowToast={showToast} />
          </div>
        );
      case 'internship_finder':
        return (
          <div className="space-y-6">
            <InternshipFinder 
              user={user}
              userProfile={userProfile}
              onSignInClick={() => setIsAuthModalOpen(true)}
              appliedInternshipIds={appliedInternshipIds}
              onApplyInternship={handleApplyInternship}
              onShowToast={showToast}
            />
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-5">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Student Success Profile</h2>
              <p className="text-xs text-slate-500">Manage your credentials, explore secondary boards, and track your bookmark milestones.</p>
            </div>
            <UserProfile 
              currency={currency}
              userName={userName}
              setUserName={setUserName}
              userBoard={userBoard}
              setUserBoard={setUserBoard}
              userGrade={userGrade}
              setUserGrade={setUserGrade}
              bookmarkedCareers={bookmarkedCareers}
              bookmarkedColleges={bookmarkedColleges}
              bookmarkedScholarships={bookmarkedScholarships}
              bookmarkedExams={bookmarkedExams}
              appliedInternships={appliedInternships}
              appliedScholarships={appliedScholarships}
              onViewCareer={handleViewCareer}
              user={user}
              userProfile={userProfile}
              onSignInClick={() => setIsAuthModalOpen(true)}
              onSignOutClick={async () => {
                await supabase.auth.signOut();
                showToast('Signed out successfully', 'info');
              }}
            />
          </div>
        );
      case 'ai_counselor':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-5">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Interactive AI Counselor</h2>
              <p className="text-xs text-slate-500">Get instant, highly personalized answers about high school streams, college requirements, exams, and professional pathways.</p>
            </div>
            <AICounselor 
              userName={userName}
              userBoard={userBoard}
              userGrade={userGrade}
              currency={currency}
            />
          </div>
        );
      case 'admin':
        return (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Admin & Analytics Control Room</h2>
                <p className="text-xs text-slate-500">Oversee student traffic flows, adjust scholarship pool levels, and trigger live telemetry simulations.</p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-3xs font-extrabold text-amber-700 uppercase tracking-widest self-start sm:self-center">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                <span>Simulation Authorized</span>
              </div>
            </div>
            <AdminAnalytics 
              exams={exams}
              onToggleExamStatus={handleToggleExamStatus}
              scholarshipPoolMillions={scholarshipPoolMillions}
              setScholarshipPoolMillions={setScholarshipPoolMillions}
              activityLogs={activityLogs}
              onTriggerMockActivity={handleTriggerMockActivity}
            />
          </div>
        );
      default:
        return renderHomeDashboard();
    }
  };

  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results: Array<{ id: string; type: string; title: string; subtitle: string; action: () => void }> = [];

    // Filter Careers
    if (searchFilter === 'all' || searchFilter === 'careers') {
      careers.forEach(c => {
        if (c.title.toLowerCase().includes(query) || c.shortDescription.toLowerCase().includes(query)) {
          results.push({
            id: c.id,
            type: 'Career',
            title: c.title,
            subtitle: `${c.demandLevel} Demand | ${getStreamName(c.streamId)}`,
            action: () => {
              setSelectedCareerId(c.id);
              setIsSearchOpen(false);
              setSearchQuery('');
              showToast(`Navigated to ${c.title} details`, 'success');
            }
          });
        }
      });
    }

    // Filter Streams
    if (searchFilter === 'all' || searchFilter === 'streams') {
      streams.forEach(s => {
        if (s.name.toLowerCase().includes(query) || s.tagline.toLowerCase().includes(query)) {
          results.push({
            id: s.id,
            type: 'Stream',
            title: s.name,
            subtitle: s.tagline,
            action: () => {
              setSelectedStreamId(s.id);
              setActiveTab(s.id);
              setIsSearchOpen(false);
              setSearchQuery('');
              showToast(`Viewing stream directory for ${s.name}`, 'info');
            }
          });
        }
      });
    }

    // Filter Exams
    if (searchFilter === 'all' || searchFilter === 'exams') {
      ENTRANCE_EXAMS.forEach(e => {
        if (e.name.toLowerCase().includes(query) || e.fullName.toLowerCase().includes(query)) {
          results.push({
            id: e.id,
            type: 'Entrance Exam',
            title: `${e.name} (${e.fullName})`,
            subtitle: `Syllabus: ${e.syllabusOverview}`,
            action: () => {
              setActiveTab('exams');
              setIsSearchOpen(false);
              setSearchQuery('');
              showToast(`Opened entrance exams for ${e.name}`, 'info');
            }
          });
        }
      });
    }

    // Filter Colleges
    if (searchFilter === 'all' || searchFilter === 'colleges') {
      COLLEGES.forEach(c => {
        if (c.name.toLowerCase().includes(query) || c.city.toLowerCase().includes(query)) {
          results.push({
            id: c.id.toString(),
            type: 'College',
            title: c.name,
            subtitle: `${c.city}, scholarshipCutoff: ${c.scholarshipCutoff}`,
            action: () => {
              setActiveTab('colleges');
              setIsSearchOpen(false);
              setSearchQuery('');
              showToast(`Opened College Finder for ${c.name}`, 'info');
            }
          });
        }
      });
    }

    // Filter Scholarships
    if (searchFilter === 'all' || searchFilter === 'scholarships') {
      SCHOLARSHIPS.forEach(s => {
        if (s.name.toLowerCase().includes(query) || s.provider.toLowerCase().includes(query)) {
          results.push({
            id: s.id.toString(),
            type: 'Scholarship',
            title: s.name,
            subtitle: `By ${s.provider} | Benefit: ${currency === 'INR' ? '₹' + s.awardAmount.INR.toLocaleString() : '$' + s.awardAmount.USD.toLocaleString()}`,
            action: () => {
              setActiveTab('scholarships');
              setIsSearchOpen(false);
              setSearchQuery('');
              showToast(`Opened scholarship dashboard for ${s.name}`, 'info');
            }
          });
        }
      });
    }

    return results.slice(0, 8);
  };

  const getStreamName = (streamId: string) => {
    const stream = streams.find(s => s.id === streamId);
    return stream ? stream.name : 'Unknown';
  };

  const getStreamThemeColor = (streamId: string) => {
    const colors = getStreamColors(streamId);
    return `${colors.text} ${colors.bg} ${colors.border}`;
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 flex flex-col font-sans relative" id="app-root-shell">
      {/* Dynamic Header / Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleSetActiveTab} 
        currency={currency} 
        setCurrency={setCurrency} 
        onOpenSearch={() => setIsSearchOpen(true)}
        user={user}
        userProfile={userProfile}
        onSignInClick={() => setIsAuthModalOpen(true)}
        onSignOutClick={async () => {
          await supabase.auth.signOut();
          showToast('Signed out successfully', 'info');
        }}
        showToast={showToast}
      />

      {/* Global Secure Authentication Dialog */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Main Container */}
      <main style={{ backgroundColor: '#2d2d52' }} className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCareerId || activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative"
            id="tab-content-render-area"
          >
            {selectedCareerId ? (
              (() => {
                const career = careers.find(c => c.id === selectedCareerId);
                if (career) {
                  return (
                    <CareerDetailsPage 
                      career={career}
                      currency={currency}
                      onBack={() => setSelectedCareerId(null)}
                      getStreamName={getStreamName}
                      getStreamThemeColor={getStreamThemeColor}
                    />
                  );
                }
                setSelectedCareerId(null);
                return null;
              })()
            ) : (
              renderActiveTabContent()
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Unified Toasts */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Premium Glassmorphic Global Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-md"
              onClick={() => setIsSearchOpen(false)}
            />

            {/* Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              className="w-full max-w-2xl rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[70vh]"
            >
              {/* Input Header */}
              <div className="p-4 border-b border-slate-100 flex items-center gap-3 relative">
                <Search className="h-5 w-5 text-indigo-500 shrink-0" />
                <input
                  type="text"
                  placeholder="Search careers, academic streams, exams, colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-0 text-sm font-medium"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-400 border border-slate-200 text-[9px] font-black hidden sm:inline-block">ESC</kbd>
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Filters / Categories row */}
              <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
                {(['all', 'careers', 'streams', 'exams', 'colleges', 'scholarships'] as const).map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setSearchFilter(filter)}
                    className={`px-3 py-1.5 rounded-xl text-3xs font-black tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer ${
                      searchFilter === filter
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                        : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>

              {/* Search results & lists body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[45vh] custom-scrollbar">
                {searchQuery.trim() === '' ? (
                  <div className="space-y-4">
                    {/* Recent Searches */}
                    <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Recent Searches</h4>
                      <div className="space-y-1">
                        {[
                          { query: 'Software Engineer', filter: 'careers' as const },
                          { query: 'Science PCM', filter: 'streams' as const },
                          { query: 'Scholarship', filter: 'scholarships' as const }
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setSearchQuery(item.query);
                              setSearchFilter(item.filter);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer"
                          >
                            <span className="text-slate-300 font-semibold">⏱</span>
                            <span>{item.query}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Popular searches */}
                    <div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Popular Discoveries</h4>
                      <div className="flex flex-wrap gap-2 px-2">
                        {[
                          { label: 'AI Specialist ⚡', query: 'Artificial Intelligence' },
                          { label: 'JEE Exam Guide 🎯', query: 'JEE' },
                          { label: 'Top Colleges 🏛', query: 'Indian Institute' },
                          { label: 'PCB Medical 🩺', query: 'Medical' },
                          { label: 'Resume Builder ✍', query: 'Resume' }
                        ].map((item, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              setSearchQuery(item.query);
                              setSearchFilter('all');
                            }}
                            className="px-2.5 py-1.5 rounded-xl border border-slate-200/80 bg-white text-slate-600 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 text-3xs font-extrabold transition-all cursor-pointer"
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : getSearchResults().length > 0 ? (
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-widest px-2 mb-2">Search Results ({getSearchResults().length})</h4>
                    {getSearchResults().map((result) => (
                      <button
                        key={result.id + '-' + result.type}
                        onClick={result.action}
                        className="w-full text-left p-3 rounded-2xl hover:bg-indigo-50/40 border border-transparent hover:border-indigo-100 transition-all flex items-center justify-between group cursor-pointer"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-black text-slate-950 group-hover:text-indigo-600 transition-colors">{result.title}</span>
                            <span className="px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-400 font-extrabold text-[8px] uppercase tracking-wider group-hover:bg-indigo-100/50 group-hover:text-indigo-600 transition-colors">
                              {result.type}
                            </span>
                          </div>
                          <p className="text-3xs text-slate-400 font-semibold group-hover:text-slate-500 transition-colors">{result.subtitle}</p>
                        </div>
                        <span className="text-slate-300 group-hover:text-indigo-500 transition-transform duration-200 group-hover:translate-x-1 text-xs">&rarr;</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="py-12 text-center space-y-3">
                    <div className="text-2xl">🔍</div>
                    <h4 className="font-display font-black text-slate-900 text-sm">No Results Match "{searchQuery}"</h4>
                    <p className="text-3xs text-slate-400 font-semibold max-w-xs mx-auto">Try checking your spelling, selecting "All" categories, or searching for other professional fields.</p>
                  </div>
                )}
              </div>

              {/* Footer hint */}
              <div className="p-3 border-t border-slate-100 bg-slate-50/80 text-[9px] text-slate-400 font-semibold flex justify-between items-center px-4">
                <span>Tip: Click on any result to jump to that option</span>
                <span className="text-3xs text-slate-300">Premium Search Engine v1.1</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Quick Cheat Sheet (Premium micro-interaction) */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <div className="group relative">
          <button 
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 hover:text-slate-600 hover:border-slate-300 hover:shadow-sm transition-all text-xs font-black"
            title="Keyboard Shortcuts"
          >
            ⌘
          </button>
          <div className="absolute bottom-10 left-0 w-64 p-4 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm shadow-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 space-y-2.5 text-3xs text-slate-500 font-medium">
            <p className="font-extrabold text-slate-900 text-2xs border-b border-slate-100 pb-1.5 flex items-center justify-between">
              <span>Keyboard Shortcuts</span>
              <span className="px-1 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">Alt + Shift</span>
            </p>
            <div className="grid grid-cols-2 gap-y-1.5 gap-x-3">
              <div className="flex justify-between"><span>Home</span> <kbd className="font-bold text-slate-800">H</kbd></div>
              <div className="flex justify-between"><span>Dashboard</span> <kbd className="font-bold text-slate-800">D</kbd></div>
              <div className="flex justify-between"><span>Exams Hub</span> <kbd className="font-bold text-slate-800">E</kbd></div>
              <div className="flex justify-between"><span>Colleges</span> <kbd className="font-bold text-slate-800">C</kbd></div>
              <div className="flex justify-between"><span>Scholarships</span> <kbd className="font-bold text-slate-800">S</kbd></div>
              <div className="flex justify-between"><span>Resume</span> <kbd className="font-bold text-slate-800">R</kbd></div>
              <div className="flex justify-between"><span>Internships</span> <kbd className="font-bold text-slate-800">I</kbd></div>
              <div className="flex justify-between"><span>AI Counsel</span> <kbd className="font-bold text-slate-800">A</kbd></div>
              <div className="flex justify-between"><span>Profile</span> <kbd className="font-bold text-slate-800">P</kbd></div>
              <div className="flex justify-between"><span>Admin Panel</span> <kbd className="font-bold text-slate-800">M</kbd></div>
            </div>
            <div className="border-t border-slate-100 pt-2 text-[8px] text-slate-400">
              Press <kbd className="font-bold">Esc</kbd> to close career details at any time.
            </div>
          </div>
        </div>
      </div>

      {/* Footer (Polished, clean, professional) */}
      <footer className="border-t border-slate-200/60 bg-white py-8 mt-12 text-center" id="app-footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center justify-center space-x-2 text-indigo-600">
            <svg className="h-5 w-5 text-indigo-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 20h18M3 20v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M9 20v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M15 20v-12a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
              <path d="m19 8-4-4M15 4h4v4" />
            </svg>
            <span className="font-display font-extrabold text-sm tracking-tight text-slate-900">Career <span className="text-indigo-600">Insight</span></span>
          </div>
          <p className="text-3xs sm:text-2xs text-slate-400 font-medium max-w-md mx-auto">
            Providing realistic, thoroughly researched stream options and salary guidelines for secondary students in South Asia and global markets.
          </p>
          <div className="text-4xs text-slate-400 border-t border-slate-100 pt-3 flex flex-wrap justify-center gap-3.5 font-medium">
            <span>© 2026 Career Insight. All rights reserved.</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Info className="h-3 w-3 text-slate-300" />
              Empowering Post-10th Choices
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
