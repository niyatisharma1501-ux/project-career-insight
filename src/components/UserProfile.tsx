import React, { useState } from 'react';
import { 
  User, 
  Settings, 
  Bookmark, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Info, 
  CheckCircle2, 
  Edit3, 
  Check, 
  TrendingUp, 
  ExternalLink,
  BookMarked,
  ArrowRight,
  ShieldAlert,
  ChevronRight,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { Career } from '../types';
import { College, Scholarship, Internship } from '../data/collegesData';
import { EntranceExam } from '../data/examsData';
import { supabase } from '../lib/supabase';

interface UserProfileProps {
  currency: 'INR' | 'USD';
  // User profile details
  userName: string;
  setUserName: (name: string) => void;
  userBoard: 'CBSE' | 'ICSE' | 'IB' | 'State Board';
  setUserBoard: (board: 'CBSE' | 'ICSE' | 'IB' | 'State Board') => void;
  userGrade: string;
  setUserGrade: (grade: string) => void;
  
  // Bookmarks
  bookmarkedCareers: Career[];
  bookmarkedColleges: College[];
  bookmarkedScholarships: Scholarship[];
  bookmarkedExams: EntranceExam[];

  // Applications
  appliedInternships: Internship[];
  appliedScholarships: Scholarship[];

  // Navigation
  onViewCareer: (id: string) => void;

  // Supabase Auth Integration
  user?: any;
  userProfile?: any;
  onSignInClick?: () => void;
  onSignOutClick?: () => void;
}

export default function UserProfile({
  currency,
  userName,
  setUserName,
  userBoard,
  setUserBoard,
  userGrade,
  setUserGrade,
  bookmarkedCareers,
  bookmarkedColleges,
  bookmarkedScholarships,
  bookmarkedExams,
  appliedInternships,
  appliedScholarships,
  onViewCareer,
  user,
  userProfile,
  onSignInClick,
  onSignOutClick
}: UserProfileProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [tempName, setTempName] = useState<string>(userName);
  const [activeSubTab, setActiveSubTab] = useState<'bookmarks' | 'applications' | 'boards'>('bookmarks');

  // Unified Save Profile Handler (Saves locally + updates cloud postgres table)
  const handleSaveProfile = async () => {
    if (tempName.trim()) {
      setUserName(tempName);
      if (user) {
        try {
          const { error } = await supabase
            .from('profiles')
            .update({ name: tempName })
            .eq('id', user.id);
          if (error) throw error;
        } catch (e) {
          console.error('Failed to sync updated profile to Cloud Storage:', e);
        }
      }
    }
    setIsEditing(false);
  };

  // Render unauthenticated view for guest users
  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-12 px-6 text-center space-y-6 animate-fade-in" id="profile-unauth-view">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-md">
          <User className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl">Unlock Your Student Success Profile</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
            Create an account or sign in to save your career assessment results, track university shortlists, and synchronize your progress securely across devices.
          </p>
        </div>
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 text-left space-y-3">
          <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Premium Account Perks</h4>
          <ul className="space-y-2.5 text-3xs text-slate-600 font-semibold">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span>Durable Cloud Database persistence (Never lose your bookmarks)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span>Real-time tracking of College, Exam, & Scholarship deadlines</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
              <span>Personalized AI Counselor recommendations matched to your Class Board</span>
            </li>
          </ul>
        </div>
        <button
          onClick={onSignInClick}
          className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-xs rounded-xl shadow-md hover:shadow-lg transition-all transform hover:scale-[1.02] uppercase tracking-wider cursor-pointer"
        >
          Sign In / Create Account
        </button>
      </div>
    );
  }

  // Educational Boards Static Comparative Data
  const boardsInfo = [
    {
      id: 'cbse',
      name: 'CBSE (Central Board)',
      focus: 'Strong focus on Science, Mathematics, and National-level Entrance Exams (JEE, NEET).',
      curriculum: 'Prescribed NCERT syllabus. Structured, highly objective, and standardized.',
      suitability: 'Best for students targeting Indian national-level medical, engineering, or commerce streams.',
      rigor: 'High (for PCM/PCB)',
      internationalAcceptance: 'High'
    },
    {
      id: 'icse',
      name: 'ICSE / ISC (National)',
      focus: 'Outstanding emphasis on English Language, Literature, Humanities, and practical lab works.',
      curriculum: 'Deeply comprehensive, vast syllabus with detailed coursework in language, sciences, and arts.',
      suitability: 'Ideal for students targeting Management, Law, Liberal Arts, Journalism, or higher studies abroad.',
      rigor: 'High (Vast Syllabus)',
      internationalAcceptance: 'Very High'
    },
    {
      id: 'ib',
      name: 'IB (International Baccalaureate)',
      focus: 'Analytical reasoning, independent research (Extended Essay), and Theory of Knowledge.',
      curriculum: 'Highly fluid, conceptual, student-driven. Focuses on writing long papers and scientific research.',
      suitability: 'Excellent for students planning to study at premium universities in US, UK, Europe, or Canada.',
      rigor: 'Very High',
      internationalAcceptance: 'Exceptional'
    },
    {
      id: 'state',
      name: 'State Boards (Local State)',
      focus: 'Regional language, local history, and state administrative systems.',
      curriculum: 'Designed by state education ministries. Often less rigorous than CBSE/IB but very cost-effective.',
      suitability: 'Suitable for students seeking local college state quotas, state civil exams, or vocational tracks.',
      rigor: 'Moderate',
      internationalAcceptance: 'Moderate'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in" id="profile-root">
      {/* 1. HERO BIO HEADER WITH GLASSMORPHISM */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs" id="profile-hero">
        <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
          {/* Avatar circle */}
          <div className="relative group">
            <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-indigo-50 border-2 border-indigo-200 overflow-hidden flex items-center justify-center text-indigo-600 shadow-3xs">
              {userProfile?.photo || user?.user_metadata?.avatar_url ? (
                <img
                  src={userProfile?.photo || user?.user_metadata?.avatar_url}
                  alt="Student bio photo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-10 sm:h-12 w-10 sm:h-12 text-indigo-500" />
              )}
            </div>
            <span className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center" title="Supabase Cloud Account Verified">
              <Check className="h-3.5 w-3.5 text-white stroke-[3.5]" />
            </span>
          </div>

          {/* Profile details */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-center sm:justify-start">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <input
                    id="profile-name-edit"
                    type="text"
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="text-lg font-extrabold text-slate-800 border border-slate-300 rounded-xl px-3 py-1.5 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none focus:border-indigo-500 bg-slate-50"
                  />
                  <button
                    onClick={handleSaveProfile}
                    id="btn-save-profile"
                    className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 cursor-pointer"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight leading-none">
                    {userName}
                  </h2>
                  <button
                    onClick={() => { setTempName(userName); setIsEditing(true); }}
                    id="btn-edit-profile-name"
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mx-auto sm:mx-0">
                Secondary Student (Class {userGrade})
              </span>

              <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider mx-auto sm:mx-0 flex items-center gap-1.5" title="All bookmarks and milestones are securely stored in Supabase PostgreSQL">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Cloud Synced</span>
              </span>
            </div>

            <p className="text-3xs text-slate-400 font-bold uppercase tracking-wider">
              Secure Account: <span className="text-slate-500 lowercase">{user?.email}</span>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-slate-600 text-xs font-semibold">
              <div className="bg-slate-50 border border-slate-200/40 p-3 rounded-xl">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Target Board</span>
                <span className="text-slate-800 font-extrabold">{userBoard}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/40 p-3 rounded-xl">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Completed Streams</span>
                <span className="text-indigo-600 font-extrabold">All 5 Open</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/40 p-3 rounded-xl">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Saved Careers</span>
                <span className="text-slate-800 font-extrabold">{bookmarkedCareers.length} Paths</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/40 p-3 rounded-xl">
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Goal Applications</span>
                <span className="text-slate-800 font-extrabold">{appliedInternships.length + appliedScholarships.length} Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating gradient circle */}
        <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-indigo-600/5 rounded-full blur-2xl pointer-events-none" />
      </div>

      {/* 2. SUB-SECTIONS SELECTOR BUTTONS */}
      <div className="flex border-b border-slate-200" id="profile-subtabs">
        <button
          onClick={() => setActiveSubTab('bookmarks')}
          id="profile-subtab-btn-bookmarks"
          className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'bookmarks'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          <span>My Saved Pathways ({bookmarkedCareers.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('applications')}
          id="profile-subtab-btn-applications"
          className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'applications'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Briefcase className="h-4 w-4" />
          <span>Application Tracker ({appliedInternships.length + appliedScholarships.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('boards')}
          id="profile-subtab-btn-boards"
          className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'boards'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          <span>Boards Comparison (CBSE, IB, etc.)</span>
        </button>
      </div>

      {/* 3. SUB-SECTION CONTENT: BOOKMARKS */}
      {activeSubTab === 'bookmarks' && (
        <div className="space-y-8 animate-fade-in" id="profile-tab-bookmarks">
          {/* Saved Careers */}
          <div className="space-y-4">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Bookmark className="h-4.5 w-4.5 text-indigo-500" />
              Saved Careers & Professional Paths
            </h3>

            {bookmarkedCareers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="saved-careers-list">
                {bookmarkedCareers.map((car) => (
                  <div
                    key={car.id}
                    id={`saved-career-card-${car.id}`}
                    className="p-5 border border-slate-200 bg-white rounded-2xl hover:border-indigo-400 transition-all flex justify-between items-center group cursor-pointer"
                    onClick={() => onViewCareer(car.id)}
                  >
                    <div className="space-y-1 max-w-[85%]">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-950 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                        {car.title}
                      </h4>
                      <p className="text-3xs text-slate-400 font-semibold uppercase">{car.requiredEducation}</p>
                      <p className="text-3xs text-slate-500 line-clamp-1 leading-normal">{car.shortDescription}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-indigo-600 transition-all group-hover:translate-x-0.5" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-200 rounded-2xl bg-white text-slate-400 text-xs font-semibold">
                No bookmarked careers yet. Browse the Career Catalog or Tree and save your favorite targets!
              </div>
            )}
          </div>

          {/* Saved Colleges & Scholarships */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <GraduationCap className="h-4.5 w-4.5 text-indigo-500" />
                Bookmarked Colleges
              </h3>
              {bookmarkedColleges.length > 0 ? (
                <div className="space-y-2 bg-white border border-slate-200 rounded-2xl p-4">
                  {bookmarkedColleges.map((col) => (
                    <div key={col.id} className="p-3 bg-slate-50/50 border border-slate-100 rounded-xl flex items-center justify-between">
                      <div className="space-y-0.5">
                        <h4 className="font-extrabold text-2xs text-slate-900 leading-snug">{col.name}</h4>
                        <span className="text-[9px] font-bold text-indigo-600">{col.ranking}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">{col.location}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl bg-white text-slate-400 text-xs font-semibold">
                  No bookmarked universities yet.
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Award className="h-4.5 w-4.5 text-indigo-500" />
                Saved Scholarships
              </h3>
              {bookmarkedScholarships.length > 0 ? (
                <div className="space-y-2 bg-white border border-slate-200 rounded-2xl p-4">
                  {bookmarkedScholarships.map((schol) => (
                    <div key={schol.id} className="p-3 bg-slate-50/50 border border-slate-100 rounded-xl flex items-center justify-between">
                      <div className="space-y-0.5">
                        <h4 className="font-extrabold text-2xs text-slate-900 leading-snug">{schol.name}</h4>
                        <span className="text-[9px] font-bold text-emerald-600">
                          {currency === 'INR' ? `₹${schol.awardAmount.INR.toLocaleString('en-IN')}` : `$${schol.awardAmount.USD.toLocaleString('en-US')}`} / Yr
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Deadline: {schol.deadline}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl bg-white text-slate-400 text-xs font-semibold">
                  No bookmarked scholarships yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. SUB-SECTION CONTENT: APPLICATIONS */}
      {activeSubTab === 'applications' && (
        <div className="space-y-6 animate-fade-in" id="profile-tab-applications">
          {/* Internships Status */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">Applied Internships Tracker</h3>
              <p className="text-3xs text-slate-400 font-medium">Track simulation evaluation logs from employer tech pipelines.</p>
            </div>

            {appliedInternships.length > 0 ? (
              <div className="space-y-4" id="applied-internships-tracker">
                {appliedInternships.map((intern) => (
                  <div 
                    key={intern.id} 
                    className="p-5 border border-slate-150 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/30"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                        {intern.company}
                      </span>
                      <h4 className="font-black text-xs sm:text-sm text-slate-950 leading-none mt-1">
                        {intern.title}
                      </h4>
                      <p className="text-3xs text-slate-400 font-medium">Stipend: {currency === 'INR' ? `₹${intern.stipendPerMonth.INR} / Mo` : `$${intern.stipendPerMonth.USD} / Mo`}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Active Progress Pipeline */}
                      <div className="text-right hidden sm:block">
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Status</span>
                        <span className="text-2xs font-black text-emerald-600 uppercase tracking-wide">Under Tech Review</span>
                      </div>
                      <div className="flex h-2.5 w-24 rounded-full bg-slate-200 overflow-hidden">
                        <div className="h-full w-2/3 bg-emerald-500 animate-pulse" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-semibold">
                You have not applied to any internships yet. Browse internships under colleges hub!
              </div>
            )}
          </div>

          {/* Scholarships Status */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">Active Scholarship Claims</h3>
              <p className="text-3xs text-slate-400 font-medium">Verification pipelines for educational funding claims.</p>
            </div>

            {appliedScholarships.length > 0 ? (
              <div className="space-y-3" id="applied-scholarships-tracker">
                {appliedScholarships.map((schol) => (
                  <div key={schol.id} className="p-4 border border-slate-150 rounded-xl flex items-center justify-between bg-slate-50/20">
                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-2xs text-slate-950">{schol.name}</h4>
                      <p className="text-4xs text-slate-400 font-semibold uppercase">{schol.provider}</p>
                    </div>
                    <div className="flex items-center gap-2 text-2xs font-extrabold text-emerald-600">
                      <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
                      <span>Document Review</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-semibold">
                No active scholarship claims submitted. Discover and verify eligibility in scholarships matchmaker tab.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. SUB-SECTION CONTENT: BOARDS */}
      {activeSubTab === 'boards' && (
        <div className="space-y-6 animate-fade-in" id="profile-tab-boards">
          {/* Quick instructions and overview */}
          <div className="bg-indigo-50/15 border border-indigo-100 p-5 rounded-2xl space-y-2">
            <h4 className="text-xs font-black text-indigo-700 uppercase tracking-widest flex items-center gap-1.5">
              <Info className="h-4.5 w-4.5" />
              Academic Board Selector Advice
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Choosing between high-school boards (Class 11 & 12) is one of the most critical decisions post-10th grade. Different boards offer completely unique competitive preparation models. Check details below:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="boards-grid">
            {boardsInfo.map((board) => {
              const isCurrent = board.name.includes(userBoard);
              return (
                <div 
                  key={board.id} 
                  id={`board-card-${board.id}`}
                  className={`bg-white border rounded-2xl p-5 sm:p-6 transition-all flex flex-col justify-between ${
                    isCurrent 
                      ? 'border-indigo-500 ring-1 ring-indigo-500/20 shadow-3xs bg-indigo-50/5' 
                      : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <h4 className="font-extrabold text-sm sm:text-base text-slate-950 tracking-tight">
                        {board.name}
                      </h4>
                      {isCurrent ? (
                        <span className="text-[9px] font-black uppercase text-indigo-700 bg-indigo-50 px-2.5 py-1 border border-indigo-200 rounded-xl">
                          My Current Board
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            if (board.id === 'cbse') setUserBoard('CBSE');
                            if (board.id === 'icse') setUserBoard('ICSE');
                            if (board.id === 'ib') setUserBoard('IB');
                            if (board.id === 'state') setUserBoard('State Board');
                          }}
                          id={`btn-select-board-${board.id}`}
                          className="text-[9px] font-black text-slate-500 hover:text-indigo-600 bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 rounded-xl px-2.5 py-1 transition-all cursor-pointer"
                        >
                          Switch
                        </button>
                      )}
                    </div>

                    <div className="space-y-3 pt-1 text-xs">
                      <div>
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Primary Focus</span>
                        <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{board.focus}</p>
                      </div>
                      <div>
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Curriculum Architecture</span>
                        <p className="text-slate-600 font-medium leading-relaxed mt-0.5">{board.curriculum}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-slate-700 pt-4 mt-4 border-t border-slate-100 text-[11px] font-extrabold">
                    <div>
                      <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Academic Rigor</span>
                      <span className="text-slate-800 font-extrabold">{board.rigor}</span>
                    </div>
                    <div>
                      <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Global Recognition</span>
                      <span className="text-slate-800 font-extrabold">{board.internationalAcceptance}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
