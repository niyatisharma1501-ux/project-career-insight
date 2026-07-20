import React, { useState } from 'react';
import { ENTRANCE_EXAMS, EntranceExam, ExamMockQuestion } from '../data/examsData';
import { 
  Award, 
  Calendar, 
  BookOpen, 
  CheckCircle, 
  Clock, 
  BookMarked, 
  ListChecks, 
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  HelpCircle,
  FileText,
  Download,
  Building,
  ChevronDown,
  ChevronUp,
  TrendingUp,
  Compass,
  BookOpenCheck,
  Info,
  Bell,
  Search,
  CheckCircle2,
  BookMarked as BookmarkIcon
} from 'lucide-react';

interface ExamsHubProps {
  onToggleBookmark: (id: string, type: 'exams') => void;
  bookmarkedExams: string[];
}

export default function ExamsHub({ onToggleBookmark, bookmarkedExams }: ExamsHubProps) {
  // Filters
  const [selectedStreamFilter, setSelectedStreamFilter] = useState<string>('all');
  const [selectedDifficultyFilter, setSelectedDifficultyFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Trigger brief shimmer loading state when filter changes
  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [selectedStreamFilter, selectedDifficultyFilter, searchQuery]);

  // Selection
  const [activeExamId, setActiveExamId] = useState<string>(ENTRANCE_EXAMS[0].id);
  const [activeTab, setActiveTab] = useState<'prep' | 'pattern' | 'colleges' | 'practice' | 'faqs' | 'notifications'>('prep');

  // Accordion state for syllabus subjects
  const [expandedSyllabusSubject, setExpandedSyllabusSubject] = useState<string>('');

  // Accordion state for FAQs
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Interactive Quiz state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);

  // Simulated download state for past papers
  const [downloadingPaperId, setDownloadingPaperId] = useState<string | null>(null);
  const [downloadSuccessMessage, setDownloadSuccessMessage] = useState<string | null>(null);

  // Retrieve active exam details
  const activeExam = ENTRANCE_EXAMS.find(e => e.id === activeExamId) || ENTRANCE_EXAMS[0];

  // Filter examinations list
  const filteredExams = ENTRANCE_EXAMS.filter(exam => {
    const streamMatch = selectedStreamFilter === 'all' || exam.streamId === selectedStreamFilter || exam.streamId === 'any';
    const diffMatch = selectedDifficultyFilter === 'all' || exam.difficulty === selectedDifficultyFilter;
    const searchMatch = exam.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        exam.fullName.toLowerCase().includes(searchQuery.toLowerCase());
    return streamMatch && diffMatch && searchMatch;
  });

  const handleSelectExam = (id: string) => {
    setActiveExamId(id);
    setActiveTab('prep');
    setExpandedSyllabusSubject('');
    setExpandedFaqIndex(null);
    // Reset quiz
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setIsAnswered(false);
    setScore(0);
    setTotalAttempts(0);
  };

  const handleAnswerSubmit = (optionIndex: number, correctIndex: number) => {
    if (isAnswered) return;
    setSelectedAnswerIndex(optionIndex);
    setIsAnswered(true);
    setTotalAttempts(prev => prev + 1);
    if (optionIndex === correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswerIndex(null);
    setIsAnswered(false);
    if (currentQuestionIndex < activeExam.mockQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setCurrentQuestionIndex(0); // loop back
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswerIndex(null);
    setIsAnswered(false);
    setScore(0);
    setTotalAttempts(0);
  };

  const triggerDownloadPastPaper = (paperId: string, paperName: string) => {
    setDownloadingPaperId(paperId);
    setTimeout(() => {
      setDownloadingPaperId(null);
      setDownloadSuccessMessage(`"${paperName}" downloaded successfully in PDF format!`);
      setTimeout(() => {
        setDownloadSuccessMessage(null);
      }, 4000);
    }, 1500);
  };

  const getDifficultyBadgeColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Extreme': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'High': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Moderate': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="exams-hub-root">
      
      {/* LEFT COLUMN: EXAMS LIST, SEARCH & FILTERS */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Filter Card */}
        <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-3xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Compass className="h-4 w-4 text-indigo-500" />
              Filter Portal
            </h4>
            { (selectedStreamFilter !== 'all' || selectedDifficultyFilter !== 'all' || searchQuery !== '') && (
              <button 
                onClick={() => {
                  setSelectedStreamFilter('all');
                  setSelectedDifficultyFilter('all');
                  setSearchQuery('');
                }}
                className="text-[10px] font-bold text-indigo-600 hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          <div className="space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search JEE, NEET, UPSC..."
                className="w-full text-xs font-medium border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Stream</label>
                <select
                  id="select-exam-stream"
                  value={selectedStreamFilter}
                  onChange={(e) => setSelectedStreamFilter(e.target.value)}
                  className="w-full text-3xs font-bold border border-slate-200 rounded-lg px-2 py-2 bg-slate-50/50 focus:outline-none"
                >
                  <option value="all">All Streams</option>
                  <option value="science_pcm">PCM (Science)</option>
                  <option value="science_pcb">PCB (Science)</option>
                  <option value="commerce">Commerce</option>
                  <option value="humanities">Humanities</option>
                  <option value="any">General</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">Difficulty</label>
                <select
                  id="select-exam-difficulty"
                  value={selectedDifficultyFilter}
                  onChange={(e) => setSelectedDifficultyFilter(e.target.value)}
                  className="w-full text-3xs font-bold border border-slate-200 rounded-lg px-2 py-2 bg-slate-50/50 focus:outline-none"
                >
                  <option value="all">All Rigors</option>
                  <option value="Extreme">Extreme</option>
                  <option value="High">High</option>
                  <option value="Moderate">Moderate</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Exams Directory */}
        <div className="bg-white border border-slate-200/85 rounded-2xl p-5 shadow-3xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">
              Exam Directory
            </h4>
            <span className="text-4xs font-extrabold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
              {filteredExams.length} Available
            </span>
          </div>

          <div className="space-y-2 max-h-[550px] overflow-y-auto pr-1" id="exam-list">
            {loading ? (
              // High fidelity shimmer loading skeletons
              Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="p-4 rounded-xl border border-slate-100 bg-slate-50/40 animate-pulse space-y-3">
                  <div className="h-4 bg-slate-200 rounded w-1/3"></div>
                  <div className="h-3 bg-slate-200 rounded w-2/3"></div>
                  <div className="flex gap-2">
                    <div className="h-3 bg-slate-200 rounded w-12"></div>
                    <div className="h-3 bg-slate-200 rounded w-16"></div>
                  </div>
                </div>
              ))
            ) : filteredExams.length > 0 ? (
              filteredExams.map((exam) => {
                const isSelected = exam.id === activeExamId;
                const isBookmarked = bookmarkedExams.includes(exam.id);
                return (
                  <div
                    key={exam.id}
                    className={`group relative p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between ${
                      isSelected 
                        ? 'border-indigo-600 bg-indigo-50/20 shadow-3xs' 
                        : 'border-slate-150 hover:border-slate-300 hover:bg-slate-50/40'
                    }`}
                    onClick={() => handleSelectExam(exam.id)}
                    id={`exam-card-${exam.id}`}
                  >
                    <div className="space-y-1 max-w-[82%]">
                      <h5 className={`font-black text-xs sm:text-sm tracking-tight leading-none ${isSelected ? 'text-indigo-800' : 'text-slate-800'}`}>
                        {exam.name}
                      </h5>
                      <p className="text-[10px] text-slate-400 font-bold line-clamp-1">
                        {exam.fullName}
                      </p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${getDifficultyBadgeColor(exam.difficulty)}`}>
                          {exam.difficulty}
                        </span>
                        <span className={`text-[8px] font-black px-1.5 py-0.5 rounded border ${
                          exam.registrationStatus === 'Open'
                            ? 'bg-emerald-50 border-emerald-100 text-emerald-600'
                            : exam.registrationStatus === 'Closed'
                            ? 'bg-rose-50 border-rose-100 text-rose-600'
                            : 'bg-indigo-50 border-indigo-100 text-indigo-600'
                        }`}>
                          {exam.registrationStatus}
                        </span>
                      </div>
                    </div>

                    {/* Quick Bookmark Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(exam.id, 'exams');
                      }}
                      id={`btn-bookmark-exam-${exam.id}`}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isBookmarked
                          ? 'bg-indigo-600 border-indigo-700 text-white'
                          : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <BookmarkIcon className="h-3 w-3" />
                    </button>
                  </div>
                );
              })
            ) : (
              // Premium empty state design
              <div className="text-center py-10 px-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50 space-y-4">
                <div className="p-3 bg-slate-100 text-slate-400 rounded-full inline-block mx-auto">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div className="space-y-1.5">
                  <h5 className="font-extrabold text-xs text-slate-700">No Gateway Matches Found</h5>
                  <p className="text-3xs text-slate-400 leading-relaxed max-w-[200px] mx-auto">
                    We couldn't find any competitive exams matching your current stream or difficulty filters.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedStreamFilter('all');
                    setSelectedDifficultyFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-3xs font-extrabold hover:bg-indigo-700 transition-colors shadow-3xs cursor-pointer"
                >
                  Reset Filter Parameters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: DETAILED VIEW WITH HIGH FIDELITY EXAM DETAILS */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Banner Card */}
        <div className="bg-white border border-slate-200/85 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-150 pb-6" id="active-exam-header">
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {activeExam.streamId === 'any' ? 'Open Stream' : activeExam.streamId.toUpperCase().replace('_', ' ')}
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-3xs font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md">
                  {activeExam.conductedBy}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight leading-none">
                {activeExam.fullName} <span className="text-indigo-600">({activeExam.name})</span>
              </h3>
              
              {/* Eligibility description block */}
              <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-1">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Admission Eligibility Criteria</span>
                <p className="text-xs text-slate-600 leading-relaxed font-semibold">{activeExam.eligibility}</p>
              </div>
            </div>

            {/* Bookmark State Badge */}
            <button
              onClick={() => onToggleBookmark(activeExam.id, 'exams')}
              id="active-exam-bookmark-btn"
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer self-start ${
                bookmarkedExams.includes(activeExam.id)
                  ? 'bg-indigo-600 border-indigo-700 text-white shadow-3xs shadow-indigo-100'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BookmarkIcon className="h-3.5 w-3.5" />
              <span>{bookmarkedExams.includes(activeExam.id) ? 'Saved to Profile' : 'Save Entrance Exam'}</span>
            </button>
          </div>

          {/* Quick Stats Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50/40 border border-slate-200/60 rounded-2xl p-4 text-slate-700" id="quick-schedule">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-50 border border-indigo-100/40 text-indigo-600 rounded-xl">
                <Calendar className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Registration Closing</span>
                <span className="text-xs font-extrabold text-slate-800">
                  {activeExam.registrationStatus === 'Open' ? activeExam.registrationDeadline : 'TBD / Cycle Closed'}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-4">
              <div className="p-2.5 bg-indigo-50 border border-indigo-100/40 text-indigo-600 rounded-xl">
                <Clock className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Official Exam Date</span>
                <span className="text-xs font-extrabold text-slate-800">{activeExam.examDate}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-4">
              <div className="p-2.5 bg-indigo-50 border border-indigo-100/40 text-indigo-600 rounded-xl">
                <HelpCircle className="h-4.5 w-4.5" />
              </div>
              <div>
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Testing Frequency</span>
                <span className="text-xs font-extrabold text-slate-800">{activeExam.frequency}</span>
              </div>
            </div>
          </div>

          {/* Tab Bar Selector (6 Tabs representing all user needs) */}
          <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-none" id="exam-tabs">
            <button
              onClick={() => setActiveTab('prep')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer ${
                activeTab === 'prep' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              Roadmap & Books
            </button>
            <button
              onClick={() => setActiveTab('pattern')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer ${
                activeTab === 'pattern' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              Pattern & Syllabus
            </button>
            <button
              onClick={() => setActiveTab('colleges')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer ${
                activeTab === 'colleges' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              Colleges & Cutoffs
            </button>
            <button
              onClick={() => setActiveTab('practice')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer ${
                activeTab === 'practice' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              Mocks & Papers
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer ${
                activeTab === 'faqs' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              FAQs
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`px-4 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px shrink-0 transition-all cursor-pointer flex items-center gap-1 ${
                activeTab === 'notifications' ? 'border-indigo-600 text-indigo-700 font-black' : 'border-transparent text-slate-400 hover:text-slate-700'
              }`}
            >
              <span>Notifications</span>
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-ping" />
            </button>
          </div>

          {/* TAB 1: ROADMAP, TIMELINE & RECOMMENDED BOOKS */}
          {activeTab === 'prep' && (
            <div className="space-y-8 animate-fade-in" id="exam-tab-prep">
              
              {/* Preparation Timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Award className="h-4 w-4 text-indigo-600" />
                  Preparation Timeline & Milestones
                </h4>
                
                <div className="relative border-l-2 border-indigo-100 pl-6 ml-3 space-y-6">
                  {activeExam.timeline.map((milestone, idx) => (
                    <div key={idx} className="relative">
                      {/* Timeline Dot Indicator */}
                      <span className="absolute -left-9.5 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-white border-2 border-indigo-600 text-[10px] font-black text-indigo-600 shadow-sm">
                        {idx + 1}
                      </span>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <h5 className="text-xs sm:text-sm font-black text-slate-800">{milestone.phase}</h5>
                          <span className="text-[9px] font-black bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-full">
                            {milestone.monthsLeft}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed">
                          <strong className="text-slate-700">Core Focus: </strong>{milestone.focusArea}
                        </p>
                        
                        {/* Milestone Checklist */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1.5">
                          {milestone.checklist.map((item, itemIdx) => (
                            <div key={itemIdx} className="flex items-center gap-2 text-3xs font-extrabold text-slate-500 bg-slate-50 p-2 border border-slate-200/50 rounded-lg">
                              <CheckCircle2 className="h-3 w-3 text-indigo-500" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Books List */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-indigo-600" />
                  Highly Recommended Study Books
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {activeExam.recommendedBooks.map((book, idx) => (
                    <div key={idx} className="bg-slate-50/50 border border-slate-200 p-4 rounded-xl flex flex-col justify-between space-y-3 hover:border-indigo-300 transition-all">
                      <div className="space-y-2">
                        {/* Minimalist Vector Book Cover design */}
                        <div className="aspect-3/4 w-full bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg p-3 flex flex-col justify-between text-white relative shadow-sm overflow-hidden">
                          <div className="absolute right-0 bottom-0 opacity-10 translate-x-3 translate-y-3">
                            <BookOpen className="h-24 w-24 text-white" />
                          </div>
                          <span className="text-[8px] font-black tracking-widest uppercase text-indigo-200">Recommended Book</span>
                          <h6 className="font-display font-black text-2xs leading-snug line-clamp-2">{book.title}</h6>
                          <span className="text-[8px] font-bold text-indigo-100 block truncate">By {book.author}</span>
                        </div>

                        <div className="space-y-1">
                          <h5 className="font-extrabold text-xs text-slate-800 line-clamp-1">{book.title}</h5>
                          <span className="text-[10px] text-slate-400 block font-bold">Author: {book.author}</span>
                          <p className="text-3xs text-slate-500 leading-normal font-semibold line-clamp-2">{book.utility}</p>
                        </div>
                      </div>

                      <button className="w-full py-1.5 border border-slate-200 text-slate-600 hover:border-indigo-600 hover:text-indigo-600 rounded-lg text-4xs font-black uppercase tracking-wider transition-all cursor-pointer">
                        View Purchase Guide
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Preparation Tips */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Compass className="h-4 w-4 text-indigo-600" />
                  Strategic Preparation Tips & Hacks
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  {activeExam.preparationTips.map((tip, idx) => (
                    <div key={idx} className="flex gap-3.5 items-start p-4 bg-slate-50 border border-slate-150 rounded-xl">
                      <span className="h-5.5 w-5.5 shrink-0 flex items-center justify-center rounded-full bg-indigo-50 border border-indigo-100/60 text-indigo-600 text-3xs font-extrabold">
                        {idx + 1}
                      </span>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXAM PATTERN & SYLLABUS DETAIL */}
          {activeTab === 'pattern' && (
            <div className="space-y-8 animate-fade-in" id="exam-tab-pattern">
              
              {/* Exam Pattern */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-600" />
                  Official Exam Pattern Details
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50/50 border border-slate-200/60 p-5 rounded-2xl">
                  <div className="space-y-1">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Duration</span>
                    <span className="text-xs font-black text-slate-800">{activeExam.examPattern.duration}</span>
                  </div>
                  <div className="space-y-1 border-l border-slate-200 pl-4">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Total Marks</span>
                    <span className="text-xs font-black text-slate-800">{activeExam.examPattern.totalMarks} Marks</span>
                  </div>
                  <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-4">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Sections Included</span>
                    <span className="text-xs font-black text-slate-800 line-clamp-2 leading-tight">{activeExam.examPattern.sections}</span>
                  </div>
                  <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-4">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Testing Format</span>
                    <span className="text-xs font-black text-slate-800 line-clamp-2 leading-tight">{activeExam.examPattern.format}</span>
                  </div>
                </div>

                <div className="bg-amber-50/50 border border-amber-200/60 p-4 rounded-xl text-3xs font-extrabold text-amber-800 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span>Official Marking Scheme & Regulations:</span>
                    <p className="font-semibold text-slate-600 leading-normal">{activeExam.examPattern.markingScheme}</p>
                  </div>
                </div>
              </div>

              {/* Syllabus Breakdown */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <BookOpenCheck className="h-4 w-4 text-indigo-600" />
                    Syllabus Overview & Chapter breakdowns
                  </h4>
                  <p className="text-xs text-slate-500 font-semibold">{activeExam.syllabusOverview}</p>
                </div>

                <div className="space-y-2.5">
                  {activeExam.detailedSyllabus.map((subjectSyllabus, idx) => {
                    const isSubjectExpanded = expandedSyllabusSubject === subjectSyllabus.subject;
                    return (
                      <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedSyllabusSubject(isSubjectExpanded ? '' : subjectSyllabus.subject)}
                          className={`w-full p-4 flex items-center justify-between text-left text-xs font-black tracking-tight transition-all cursor-pointer ${
                            isSubjectExpanded ? 'bg-indigo-50/20 text-indigo-800' : 'bg-slate-50/50 text-slate-700 hover:bg-slate-100/50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-indigo-600" />
                            <span>{subjectSyllabus.subject} Syllabus</span>
                          </div>
                          {isSubjectExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>

                        {isSubjectExpanded && (
                          <div className="p-4 bg-white border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-2 animate-slide-up">
                            {subjectSyllabus.chapters.map((chapter, chapIdx) => (
                              <div key={chapIdx} className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-150 rounded-lg text-3xs font-extrabold text-slate-600">
                                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                                <span>{chapter}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COLLEGES & CUTOFFS */}
          {activeTab === 'colleges' && (
            <div className="space-y-8 animate-fade-in" id="exam-tab-colleges">
              
              {/* Colleges Accepting the Exam */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <Building className="h-4 w-4 text-indigo-600" />
                  Premium Institutions Accepting {activeExam.name}
                </h4>

                <div className="border border-slate-200 rounded-2xl overflow-hidden shadow-3xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-3xs sm:text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-400 font-black uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-3">College / University Name</th>
                          <th className="px-5 py-3 text-center">Admission Cutoff Target</th>
                          <th className="px-5 py-3 text-center">Seats Offered</th>
                          <th className="px-5 py-3 text-right">National Rank / Reputation</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-150 font-bold text-slate-600 bg-white">
                        {activeExam.acceptingColleges.map((college, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-5 py-4 font-black text-slate-800">{college.collegeName}</td>
                            <td className="px-5 py-4 text-center font-extrabold text-indigo-700">{college.cutoffScore}</td>
                            <td className="px-5 py-4 text-center font-semibold">{college.seatsOffered || 'N/A'}</td>
                            <td className="px-5 py-4 text-right">
                              <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-md">
                                {college.ranking}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Cutoffs */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-indigo-600" />
                  Historical Cutoffs Benchmarks
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeExam.cutoffs.map((item, idx) => (
                    <div key={idx} className="bg-slate-50/60 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-4xs font-black text-slate-400 uppercase tracking-wider block">Category ({item.year})</span>
                        <h5 className="font-extrabold text-xs text-slate-800 leading-none">{item.category}</h5>
                      </div>
                      <span className="text-2xs font-black bg-indigo-50 text-indigo-700 border border-indigo-100/60 px-3 py-1.5 rounded-xl">
                        {item.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MOCK TESTS & PREVIOUS PAPERS */}
          {activeTab === 'practice' && (
            <div className="space-y-8 animate-fade-in" id="exam-tab-practice">
              
              {/* Previous Year Papers Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <FileText className="h-4 w-4 text-indigo-600" />
                    Previous Year Question Papers
                  </h4>
                  {downloadSuccessMessage && (
                    <span className="text-4xs font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-md animate-bounce">
                      {downloadSuccessMessage}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeExam.pastPapers.map((paper, idx) => {
                    const paperId = `${activeExam.id}-paper-${idx}`;
                    const isDownloading = downloadingPaperId === paperId;
                    return (
                      <div key={idx} className="p-4 border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/5 transition-all rounded-xl flex items-center justify-between bg-white shadow-3xs">
                        <div className="space-y-1.5">
                          <span className="text-[8px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Year {paper.year}
                          </span>
                          <h5 className="font-extrabold text-xs text-slate-800 leading-tight line-clamp-1">{paper.paperName}</h5>
                          <span className="text-4xs text-slate-400 font-semibold block">{paper.questionCount} Questions matched</span>
                        </div>

                        <button
                          onClick={() => triggerDownloadPastPaper(paperId, paper.paperName)}
                          disabled={isDownloading}
                          className={`px-3 py-2 border rounded-xl text-3xs font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-all ${
                            isDownloading 
                              ? 'bg-slate-100 border-slate-200 text-slate-400' 
                              : 'bg-indigo-50 border-indigo-200 text-indigo-600 hover:bg-indigo-600 hover:text-white hover:border-indigo-700'
                          }`}
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>{isDownloading ? 'Downloading...' : 'PDF'}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Mock Test / Quiz */}
              <div className="space-y-4 pt-6 border-t border-slate-150">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-indigo-600" />
                      Platform Interactive Mock Quiz
                    </h4>
                    <p className="text-4xs text-slate-400 font-bold uppercase">Immediate auto-evaluated testing engine</p>
                  </div>
                  
                  <div className="flex gap-4 text-3xs font-black text-slate-500 items-center bg-slate-50 border border-slate-150 px-3.5 py-1.5 rounded-xl">
                    <span>Aggregated score: <span className="text-emerald-600">{score}/{totalAttempts}</span></span>
                    <button
                      onClick={handleResetQuiz}
                      id="btn-reset-exam-quiz"
                      className="text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset Quiz
                    </button>
                  </div>
                </div>

                {activeExam.mockQuestions && activeExam.mockQuestions.length > 0 ? (
                  <div className="space-y-5">
                    {/* Progress indicator */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-4xs font-bold text-slate-400 uppercase tracking-wider">
                        <span>Question Progress</span>
                        <span>{currentQuestionIndex + 1} of {activeExam.mockQuestions.length}</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 transition-all duration-300"
                          style={{ width: `${((currentQuestionIndex + 1) / activeExam.mockQuestions.length) * 100}%` }}
                        />
                      </div>
                    </div>

                    {/* Active Question Box */}
                    {(() => {
                      const q: ExamMockQuestion = activeExam.mockQuestions[currentQuestionIndex] || activeExam.mockQuestions[0];
                      return (
                        <div className="space-y-5 border border-slate-200/80 rounded-2xl p-5 sm:p-6 bg-slate-50/40" id={`question-box-${q.id}`}>
                          <h5 className="text-xs sm:text-sm font-black text-slate-800 leading-relaxed whitespace-pre-line bg-white p-5 rounded-xl border border-slate-200/60 shadow-3xs">
                            {q.question}
                          </h5>

                          {/* Options */}
                          <div className="grid grid-cols-1 gap-2.5">
                            {q.options.map((option, optIdx) => {
                              let optionStyle = 'border-slate-200 bg-white hover:bg-slate-50/50 hover:border-slate-300';
                              let icon = <div className="h-4 w-4 rounded-full border border-slate-300 flex-shrink-0" />;

                              if (isAnswered) {
                                if (optIdx === q.correctIndex) {
                                  optionStyle = 'border-emerald-500 bg-emerald-50/40 text-emerald-900 font-extrabold';
                                  icon = <CheckCircle className="h-4 w-4 text-emerald-600 flex-shrink-0" />;
                                } else if (optIdx === selectedAnswerIndex) {
                                  optionStyle = 'border-rose-500 bg-rose-50/40 text-rose-900';
                                  icon = <AlertCircle className="h-4 w-4 text-rose-600 flex-shrink-0" />;
                                } else {
                                  optionStyle = 'border-slate-150 opacity-60 bg-white';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  id={`question-option-${optIdx}`}
                                  onClick={() => handleAnswerSubmit(optIdx, q.correctIndex)}
                                  disabled={isAnswered}
                                  className={`w-full p-3.5 border rounded-xl text-left text-xs font-semibold flex items-center gap-3 transition-all ${
                                    !isAnswered ? 'cursor-pointer' : ''
                                  } ${optionStyle}`}
                                >
                                  {icon}
                                  <span className="flex-1">{option}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Explanation and navigation triggers */}
                          {isAnswered && (
                            <div className="p-4 rounded-xl border border-indigo-100 bg-indigo-50/20 text-xs text-indigo-950 space-y-3 animate-slide-up">
                              <span className="font-black uppercase tracking-wider text-indigo-700 block text-3xs">Core Explanation Workaround</span>
                              <p className="leading-relaxed font-semibold text-slate-600">{q.explanation}</p>
                              <div className="pt-2 flex justify-end">
                                <button
                                  onClick={handleNextQuestion}
                                  id="btn-next-question"
                                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black hover:bg-indigo-700 cursor-pointer shadow-3xs"
                                >
                                  <span>{currentQuestionIndex < activeExam.mockQuestions.length - 1 ? 'Next Question' : 'Loop Quiz'}</span>
                                  <Play className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  <div className="text-center py-12 text-slate-400 text-xs font-semibold border border-dashed border-slate-200 rounded-2xl">
                    No mock diagnostic questions found for this exam. Check back soon!
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: FAQs */}
          {activeTab === 'faqs' && (
            <div className="space-y-4 animate-fade-in" id="exam-tab-faqs">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-4">
                <HelpCircle className="h-4 w-4 text-indigo-600" />
                Frequently Asked Questions ({activeExam.name})
              </h4>

              <div className="space-y-3">
                {activeExam.faqs.map((faq, idx) => {
                  const isFaqExpanded = expandedFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-3xs">
                      <button
                        onClick={() => setExpandedFaqIndex(isFaqExpanded ? null : idx)}
                        className={`w-full p-4 flex items-center justify-between text-left text-xs font-black transition-all cursor-pointer ${
                          isFaqExpanded ? 'bg-indigo-50/20 text-indigo-800' : 'bg-slate-50/40 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{faq.question}</span>
                        {isFaqExpanded ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
                      </button>

                      {isFaqExpanded && (
                        <div className="p-4 bg-white border-t border-slate-200 text-xs text-slate-600 leading-relaxed font-semibold animate-slide-up">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 6: NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-4 animate-fade-in" id="exam-tab-notifications">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2 mb-4">
                <Bell className="h-4 w-4 text-indigo-600" />
                Official Communications & Notices Feed
              </h4>

              <div className="space-y-3.5">
                {activeExam.notifications.map((notif, idx) => {
                  let badgeStyle = 'bg-indigo-50 text-indigo-600 border-indigo-100';
                  if (notif.type === 'warning') badgeStyle = 'bg-amber-50 text-amber-600 border-amber-100';
                  if (notif.type === 'success') badgeStyle = 'bg-emerald-50 text-emerald-600 border-emerald-100';

                  return (
                    <div key={notif.id} className="p-5 border border-slate-200 bg-white hover:border-indigo-200 transition-colors rounded-2xl flex gap-4 shadow-3xs">
                      {/* Left icon depending on notification type */}
                      <div className="pt-0.5 shrink-0">
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center border ${badgeStyle}`}>
                          <Bell className="h-4 w-4" />
                        </span>
                      </div>
                      
                      {/* Detailed info */}
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-full border ${badgeStyle}`}>
                            {notif.type.toUpperCase()} ALERT
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">{notif.date}</span>
                        </div>
                        <h5 className="font-black text-xs sm:text-sm text-slate-800">{notif.title}</h5>
                        <p className="text-xs text-slate-500 leading-relaxed font-semibold">{notif.content}</p>
                      </div>
                    </div>
                  );
                })}

                {activeExam.notifications.length === 0 && (
                  <div className="text-center py-12 text-slate-400 text-xs font-semibold">
                    No active notifications listed for this academic cycle.
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
