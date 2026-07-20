import React, { useState } from 'react';
import { 
  SCHOLARSHIPS_DETAILED_POOL, 
  ScholarshipDetailed 
} from '../data/scholarshipsData';
import { 
  Award, 
  MapPin, 
  Search, 
  Coins, 
  Calendar, 
  CheckCircle2, 
  HelpCircle, 
  FileText, 
  Compass, 
  SlidersHorizontal, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ExternalLink,
  BookOpen,
  Info,
  GraduationCap,
  ShieldCheck,
  Check,
  CheckCircle,
  Briefcase,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  User,
  Users
} from 'lucide-react';

interface ScholarshipExplorerProps {
  currency: 'INR' | 'USD';
  onToggleBookmark: (id: string, type: 'scholarships') => void;
  bookmarkedScholarships: string[]; // actual IDs or passed as state
  appliedScholarships: string[]; // actual IDs
  onApplyScholarship: (id: string) => void;
}

export default function ScholarshipExplorer({
  currency,
  onToggleBookmark,
  bookmarkedScholarships = [],
  appliedScholarships = [],
  onApplyScholarship
}: ScholarshipExplorerProps) {
  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterDegree, setFilterDegree] = useState('all');
  const [filterMerit, setFilterMerit] = useState('all'); // 'all' | 'yes'
  const [filterNeed, setFilterNeed] = useState('all'); // 'all' | 'yes'
  const [filterType, setFilterType] = useState('all'); // 'all' | 'government' | 'private'
  const [filterGender, setFilterGender] = useState('all'); // 'all' | 'female' | 'male_all'
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStream, setFilterStream] = useState('all');

  // Selected scholarship id for the details panel
  const [selectedScholId, setSelectedScholId] = useState<string>(SCHOLARSHIPS_DETAILED_POOL[0].id);

  // Expanded FAQ state inside details panel
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  // Document checklist state (local state to track checkmarks per scholarship)
  const [checkedDocuments, setCheckedDocuments] = useState<{ [scholId: string]: string[] }>({});

  // Active step simulation state per scholarship
  const [activeStepIndex, setActiveStepIndex] = useState<{ [scholId: string]: number }>({});

  // Get current active scholarship
  const activeSchol = SCHOLARSHIPS_DETAILED_POOL.find(s => s.id === selectedScholId) || SCHOLARSHIPS_DETAILED_POOL[0];

  // Helper currency formatter
  const formatValue = (amountObj: { INR: number; USD: number }) => {
    if (currency === 'INR') {
      if (amountObj.INR >= 100000) {
        return `₹${(amountObj.INR / 100000).toFixed(1)} Lakhs`;
      }
      return `₹${amountObj.INR.toLocaleString('en-IN')}`;
    } else {
      return `$${amountObj.USD.toLocaleString('en-US')}`;
    }
  };

  // Extract unique options dynamically for dropdown filters
  const uniqueCountries = Array.from(new Set(SCHOLARSHIPS_DETAILED_POOL.map(s => s.country)));
  const uniqueDegrees = Array.from(new Set(SCHOLARSHIPS_DETAILED_POOL.map(s => s.degree)));
  const uniqueCategories = Array.from(new Set(SCHOLARSHIPS_DETAILED_POOL.map(s => s.category))).filter(c => c !== 'All');

  // Filter the scholarships list
  const filteredScholarships = SCHOLARSHIPS_DETAILED_POOL.filter(s => {
    // 1. Search Query
    const query = searchQuery.toLowerCase();
    const matchesSearch = s.name.toLowerCase().includes(query) || 
                          s.fullName.toLowerCase().includes(query) || 
                          s.provider.toLowerCase().includes(query) ||
                          s.description.toLowerCase().includes(query);

    // 2. Country Filter
    const matchesCountry = filterCountry === 'all' || s.country === filterCountry;

    // 3. Degree Filter
    const matchesDegree = filterDegree === 'all' || s.degree === filterDegree;

    // 4. Merit-based Filter
    const matchesMerit = filterMerit === 'all' || (filterMerit === 'yes' && s.meritBased);

    // 5. Need-based Filter
    const matchesNeed = filterNeed === 'all' || (filterNeed === 'yes' && s.needBased);

    // 6. Government / Private Filter
    const matchesType = filterType === 'all' || 
                        (filterType === 'government' && s.isGovernment) || 
                        (filterType === 'private' && s.privateBased);

    // 7. Gender Filter
    const matchesGender = filterGender === 'all' || 
                          (filterGender === 'female' && s.gender === 'Female-only') ||
                          (filterGender === 'male_all' && s.gender !== 'Female-only');

    // 8. Category Filter
    const matchesCategory = filterCategory === 'all' || s.category === filterCategory || s.category === 'All';

    // 9. Stream Filter
    const matchesStream = filterStream === 'all' || s.streamId === filterStream || s.streamId === 'any';

    return matchesSearch && matchesCountry && matchesDegree && matchesMerit && matchesNeed && matchesType && matchesGender && matchesCategory && matchesStream;
  });

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setFilterCountry('all');
    setFilterDegree('all');
    setFilterMerit('all');
    setFilterNeed('all');
    setFilterType('all');
    setFilterGender('all');
    setFilterCategory('all');
    setFilterStream('all');
  };

  // Document checklist handler
  const handleToggleDocument = (scholId: string, docName: string) => {
    const currentList = checkedDocuments[scholId] || [];
    const updatedList = currentList.includes(docName)
      ? currentList.filter(d => d !== docName)
      : [...currentList, docName];
    
    setCheckedDocuments({
      ...checkedDocuments,
      [scholId]: updatedList
    });
  };

  // Step simulation navigation
  const handleStepPrev = (scholId: string) => {
    const currentIdx = activeStepIndex[scholId] || 0;
    if (currentIdx > 0) {
      setActiveStepIndex({
        ...activeStepIndex,
        [scholId]: currentIdx - 1
      });
    }
  };

  const handleStepNext = (scholId: string, totalSteps: number) => {
    const currentIdx = activeStepIndex[scholId] || 0;
    if (currentIdx < totalSteps - 1) {
      setActiveStepIndex({
        ...activeStepIndex,
        [scholId]: currentIdx + 1
      });
    }
  };

  // Success rate visual aids helper
  const getSuccessRateBadgeColor = (rate: number) => {
    if (rate <= 3) return 'bg-rose-50 border-rose-100 text-rose-700';
    if (rate <= 10) return 'bg-amber-50 border-amber-100 text-amber-700';
    if (rate <= 20) return 'bg-indigo-50 border-indigo-100 text-indigo-700';
    return 'bg-emerald-50 border-emerald-100 text-emerald-700';
  };

  const getSuccessRateExplanation = (rate: number) => {
    if (rate <= 3) return 'Ultra Elite / Extremely Competitive';
    if (rate <= 10) return 'Highly Competitive';
    if (rate <= 25) return 'Moderately Selective';
    return 'High Acceptance Welfare / Support Scheme';
  };

  return (
    <div className="space-y-8" id="scholarships-explorer-root">
      
      {/* SECTION HEADER */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px)] bg-[size:4rem] opacity-20" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10px] font-black text-indigo-300 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              <span>Matching & Fund Estimator</span>
            </div>
            <h1 className="text-3xl font-display font-black tracking-tight">National & Global Scholarship Portal</h1>
            <p className="text-xs text-slate-300 max-w-2xl font-semibold leading-relaxed">
              Explore premier government welfare awards, corporate sponsorships, and fully-funded fellowships. Adjust demographic filters and view interactive dossier readiness trackers.
            </p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-center shrink-0">
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider block">Global Active Listings</span>
            <span className="text-3xl font-black text-emerald-400 block">{SCHOLARSHIPS_DETAILED_POOL.length} Programs</span>
            <span className="text-[9px] text-slate-300 block font-semibold mt-1">Updated 24 hours ago</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: ADVANCED MULTI-SELECT FILTER DIRECTORY (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* FILTER CRITERIA BOX */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-3xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                Discovery Filters
              </h3>
              {(filterCountry !== 'all' || 
                filterDegree !== 'all' || 
                filterMerit !== 'all' || 
                filterNeed !== 'all' || 
                filterType !== 'all' || 
                filterGender !== 'all' || 
                filterCategory !== 'all' || 
                filterStream !== 'all' || 
                searchQuery !== '') && (
                <button 
                  onClick={handleResetAllFilters}
                  className="text-[10px] font-bold text-indigo-600 hover:underline cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
            </div>

            {/* SEARCH PORTAL */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search award name, provider..."
                className="w-full text-xs font-medium border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500"
              />
            </div>

            {/* FILTER DROPDOWNS & SELECTORS */}
            <div className="space-y-4">
              
              {/* COUNTRY */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Country / Scope</label>
                <select
                  id="filter-schol-country"
                  value={filterCountry}
                  onChange={(e) => setFilterCountry(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-250 rounded-xl px-3 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                >
                  <option value="all">All Countries / Overseas</option>
                  {uniqueCountries.map(country => (
                    <option key={country} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              {/* DEGREE LEVEL */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Degree Level</label>
                <select
                  id="filter-schol-degree"
                  value={filterDegree}
                  onChange={(e) => setFilterDegree(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-250 rounded-xl px-3 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                >
                  <option value="all">All Academic Levels</option>
                  {uniqueDegrees.map(deg => (
                    <option key={deg} value={deg}>{deg}</option>
                  ))}
                </select>
              </div>

              {/* DUAL RIGORS (MERIT / NEED BASED) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Merit Based</label>
                  <select
                    id="filter-schol-merit"
                    value={filterMerit}
                    onChange={(e) => setFilterMerit(e.target.value)}
                    className="w-full text-xs font-bold border border-slate-250 rounded-xl px-2.5 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                  >
                    <option value="all">Ignore Merit</option>
                    <option value="yes">Yes, Merit-based</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Need Based</label>
                  <select
                    id="filter-schol-need"
                    value={filterNeed}
                    onChange={(e) => setFilterNeed(e.target.value)}
                    className="w-full text-xs font-bold border border-slate-250 rounded-xl px-2.5 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                  >
                    <option value="all">Ignore Income</option>
                    <option value="yes">Yes, Need-based</option>
                  </select>
                </div>
              </div>

              {/* FUNDING SOURCE TYPE */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Funding Entity Type</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'all', label: 'All Sectors' },
                    { id: 'government', label: 'Govt.' },
                    { id: 'private', label: 'Private' }
                  ].map(item => (
                    <button
                      key={item.id}
                      id={`btn-filter-type-${item.id}`}
                      onClick={() => setFilterType(item.id)}
                      className={`py-1.5 rounded-lg text-3xs font-black uppercase border transition-all cursor-pointer ${
                        filterType === item.id 
                          ? 'bg-indigo-600 border-indigo-700 text-white shadow-3xs' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* GENDER FOCUS */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Gender Specification</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'all', label: 'All Genders' },
                    { id: 'female', label: 'Female' },
                    { id: 'male_all', label: 'General' }
                  ].map(item => (
                    <button
                      key={item.id}
                      id={`btn-filter-gender-${item.id}`}
                      onClick={() => setFilterGender(item.id)}
                      className={`py-1.5 rounded-lg text-3xs font-black uppercase border transition-all cursor-pointer ${
                        filterGender === item.id 
                          ? 'bg-indigo-600 border-indigo-700 text-white shadow-3xs' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* SOCIAL CATEGORIES */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Category</label>
                <select
                  id="filter-schol-category"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-250 rounded-xl px-3 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                >
                  <option value="all">All Categories / Castes</option>
                  {uniqueCategories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* STREAM RESTRICTION */}
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block mb-1.5">Academic Stream Profile</label>
                <select
                  id="filter-schol-stream"
                  value={filterStream}
                  onChange={(e) => setFilterStream(e.target.value)}
                  className="w-full text-xs font-bold border border-slate-250 rounded-xl px-3 py-2 bg-slate-50/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/10"
                >
                  <option value="all">All Stream Backings</option>
                  <option value="science_pcm">PCM (Engineering/Math)</option>
                  <option value="science_pcb">PCB (Medical/Bio)</option>
                  <option value="commerce">Commerce (Finance/Econ)</option>
                  <option value="humanities">Humanities (Arts/Social)</option>
                  <option value="vocational">Vocational (Skills/Poly)</option>
                  <option value="any">Open Stream</option>
                </select>
              </div>

            </div>
          </div>

          {/* MASTER SCHOLARSHIPS DIRECTORY LIST */}
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-3xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Programs Directory
              </h4>
              <span className="text-3xs font-extrabold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                {filteredScholarships.length} Filtered
              </span>
            </div>

            <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1" id="scholarships-master-list">
              {filteredScholarships.map(s => {
                const isSelected = s.id === selectedScholId;
                const isBookmarked = bookmarkedScholarships.includes(s.id);
                const isApplied = appliedScholarships.includes(s.id);

                return (
                  <div
                    key={s.id}
                    id={`scholarship-card-${s.id}`}
                    onClick={() => {
                      setSelectedScholId(s.id);
                      setExpandedFaqIndex(null);
                    }}
                    className={`group relative p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 ${
                      isSelected 
                        ? 'border-indigo-600 bg-indigo-50/25 shadow-3xs' 
                        : 'border-slate-150 hover:border-slate-300 hover:bg-slate-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">{s.country}</span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[8px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded-md">{s.degree}</span>
                        </div>
                        <h5 className={`font-black text-xs leading-snug ${isSelected ? 'text-indigo-900' : 'text-slate-800'}`}>
                          {s.name}
                        </h5>
                        <p className="text-[10px] text-slate-400 font-semibold line-clamp-1">
                          {s.provider}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-[11px] font-black text-emerald-600 block">
                          {formatValue(s.awardAmount)}
                        </span>
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">
                          {s.awardAmountPeriod.includes('Annum') || s.awardAmountPeriod.includes('Year') ? 'Per Yr' : 'Grant'}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1.5 border-t border-slate-100 mt-1">
                      <div className="flex gap-1">
                        {s.meritBased && (
                          <span className="text-[8px] font-black bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded border border-emerald-100">Merit</span>
                        )}
                        {s.needBased && (
                          <span className="text-[8px] font-black bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded border border-rose-100">Need</span>
                        )}
                        {s.isGovernment ? (
                          <span className="text-[8px] font-black bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded border border-blue-100">Govt</span>
                        ) : (
                          <span className="text-[8px] font-black bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded border border-purple-100">Private</span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        {isBookmarked && (
                          <GraduationCap className="h-3 w-3 text-indigo-600" />
                        )}
                        {isApplied && (
                          <span className="text-[8px] font-black bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                            <Check className="h-2 w-2" /> Applied
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {filteredScholarships.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-xs font-semibold">
                  No scholarships matched the active filtering parameters.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: DETAIL VIEW (8 Cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* SCHOLARSHIP PAGE CARD */}
          <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6" id="scholarship-details-container">
            
            {/* Header Block */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 border-b border-slate-150 pb-6">
              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 border border-indigo-150 px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {activeSchol.country}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 border border-indigo-150 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {activeSchol.degree} level
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="text-3xs font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md">
                    {activeSchol.provider}
                  </span>
                </div>
                
                <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 tracking-tight leading-tight">
                  {activeSchol.fullName} <span className="text-indigo-600">({activeSchol.name})</span>
                </h2>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                  {activeSchol.description}
                </p>
              </div>

              {/* SAVE / BOOKMARK */}
              <button
                onClick={() => onToggleBookmark(activeSchol.id, 'scholarships')}
                id="active-scholarship-bookmark-btn"
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black border transition-all cursor-pointer self-start ${
                  bookmarkedScholarships.includes(activeSchol.id)
                    ? 'bg-indigo-600 border-indigo-700 text-white shadow-3xs shadow-indigo-100'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <GraduationCap className="h-4 w-4" />
                <span>{bookmarkedScholarships.includes(activeSchol.id) ? 'Saved' : 'Save Scholarship'}</span>
              </button>
            </div>

            {/* QUICK STATS (Amount, Deadline, Success Rate) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="scholarship-quick-stats">
              
              {/* AMOUNT CARD */}
              <div className="bg-slate-50/55 border border-slate-200/80 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="p-2.5 bg-emerald-50 border border-emerald-100 text-emerald-600 rounded-xl shrink-0">
                  <Coins className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Award Value</span>
                  <span className="text-base font-black text-emerald-600 block leading-tight">{formatValue(activeSchol.awardAmount)}</span>
                  <span className="text-[8px] text-slate-400 font-bold block">{activeSchol.awardAmountPeriod}</span>
                </div>
              </div>

              {/* DEADLINE CARD */}
              <div className="bg-slate-50/55 border border-slate-200/80 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="p-2.5 bg-rose-50 border border-rose-100 text-rose-500 rounded-xl shrink-0">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Apply Deadline</span>
                  <span className="text-xs sm:text-sm font-black text-slate-800 block leading-tight">{activeSchol.deadline}</span>
                  <span className="text-[8px] text-rose-500 font-bold block">Closing Cycle</span>
                </div>
              </div>

              {/* SUCCESS RATE CARD */}
              <div className="bg-slate-50/55 border border-slate-200/80 rounded-2xl p-4 flex items-center gap-3.5">
                <div className="p-2.5 bg-indigo-50 border border-indigo-100 text-indigo-500 rounded-xl shrink-0">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Success Rate</span>
                  <span className="text-base font-black text-slate-800 block leading-tight">{activeSchol.successRate}%</span>
                  <span className="text-[8px] font-extrabold text-slate-500 block truncate">{getSuccessRateExplanation(activeSchol.successRate)}</span>
                </div>
              </div>

            </div>

            {/* VISUAL SUCCESS RATE GAUGE */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-500">Admissions/Approval Success Rate Gauge</span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${getSuccessRateBadgeColor(activeSchol.successRate)}`}>
                  {activeSchol.successRate}% Selection Odds
                </span>
              </div>
              <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden flex">
                <div 
                  className={`h-full transition-all duration-300 ${
                    activeSchol.successRate <= 5 ? 'bg-rose-500' :
                    activeSchol.successRate <= 15 ? 'bg-amber-500' :
                    activeSchol.successRate <= 35 ? 'bg-indigo-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${activeSchol.successRate}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-400 leading-normal font-medium">
                Note: Selection rates are estimated based on past fiscal year award allocations against total received candidate portfolios.
              </p>
            </div>

            {/* ELIGIBILITY & REQ DOCUMENTS SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              
              {/* ELIGIBILITY CRITERIA */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-3xs">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 border-b border-slate-100 pb-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  Eligibility Criteria
                </h4>
                <div className="space-y-2.5">
                  {activeSchol.eligibility.map((crit, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <span className="h-5 w-5 bg-emerald-50 border border-emerald-100 rounded-full flex items-center justify-center shrink-0 text-emerald-600 text-xs mt-0.5 font-black">✓</span>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">{crit}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERACTIVE DOSSIER PREPARATION / REQUIRED DOCUMENTS */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-3xs">
                <div className="border-b border-slate-100 pb-2">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <FileText className="h-4 w-4 text-indigo-500" />
                    Interactive Documents Dossier
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Check documents you already prepared:</p>
                </div>

                <div className="space-y-2 max-h-[180px] overflow-y-auto">
                  {activeSchol.requiredDocuments.map((doc, idx) => {
                    const isChecked = (checkedDocuments[activeSchol.id] || []).includes(doc);
                    return (
                      <button
                        key={idx}
                        id={`btn-document-check-${idx}`}
                        onClick={() => handleToggleDocument(activeSchol.id, doc)}
                        className={`w-full text-left p-2.5 rounded-xl border flex items-center gap-2.5 transition-all text-xs font-semibold ${
                          isChecked 
                            ? 'border-indigo-600 bg-indigo-50/10 text-indigo-950 font-bold' 
                            : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <div className={`h-4 w-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                          isChecked 
                            ? 'bg-indigo-600 border-indigo-700 text-white' 
                            : 'border-slate-300 bg-white'
                        }`}>
                          {isChecked && <Check className="h-3 w-3 text-white" />}
                        </div>
                        <span className="flex-1">{doc}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Progress bar of dossier readiness */}
                {(() => {
                  const checkedCount = (checkedDocuments[activeSchol.id] || []).length;
                  const totalCount = activeSchol.requiredDocuments.length;
                  const pct = Math.round((checkedCount / totalCount) * 100) || 0;
                  return (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-wider">
                        <span>Dossier Completeness</span>
                        <span className="text-indigo-600">{checkedCount} of {totalCount} ({pct}%)</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-indigo-600 transition-all duration-300" 
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })()}
              </div>

            </div>

            {/* INTERACTIVE TIMELINE / APPLICATION STEPS */}
            <div className="bg-slate-50/55 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <div>
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-indigo-600" />
                    Application Timeline Steps
                  </h4>
                  <p className="text-3xs text-slate-400 font-bold uppercase mt-0.5">Interactive simulated application blueprint</p>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                  <span>Step {(activeStepIndex[activeSchol.id] || 0) + 1} of {activeSchol.applicationSteps.length}</span>
                </div>
              </div>

              {/* Active Step Showcase */}
              {(() => {
                const activeIdx = activeStepIndex[activeSchol.id] || 0;
                const activeStepText = activeSchol.applicationSteps[activeIdx];
                return (
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 relative overflow-hidden shadow-3xs" id="active-step-showcase">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-black bg-indigo-50 text-indigo-700 border border-indigo-150 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                        Active Guideline
                      </span>
                      <span className="font-mono text-3xl font-black text-slate-200">0{activeIdx + 1}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-semibold">
                      {activeStepText}
                    </p>

                    {/* Navigation inside step simulation */}
                    <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-2">
                      <button
                        onClick={() => handleStepPrev(activeSchol.id)}
                        disabled={activeIdx === 0}
                        className={`px-3 py-1.5 rounded-xl text-3xs font-black uppercase border transition-all cursor-pointer ${
                          activeIdx === 0 
                            ? 'border-slate-100 text-slate-300' 
                            : 'border-slate-250 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        Back
                      </button>

                      <button
                        onClick={() => handleStepNext(activeSchol.id, activeSchol.applicationSteps.length)}
                        disabled={activeIdx === activeSchol.applicationSteps.length - 1}
                        className={`px-4 py-1.5 rounded-xl text-3xs font-black uppercase border transition-all cursor-pointer inline-flex items-center gap-1 ${
                          activeIdx === activeSchol.applicationSteps.length - 1 
                            ? 'border-slate-100 text-slate-300' 
                            : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700'
                        }`}
                      >
                        <span>Next Step</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* COLLAPSIBLE ACCORDION FAQS */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <HelpCircle className="h-4.5 w-4.5 text-indigo-500" />
                Frequently Asked Questions ({activeSchol.name})
              </h4>

              <div className="space-y-2.5">
                {activeSchol.faqs.map((faq, idx) => {
                  const isFaqExpanded = expandedFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-3xs">
                      <button
                        onClick={() => setExpandedFaqIndex(isFaqExpanded ? null : idx)}
                        className={`w-full p-4 flex items-center justify-between text-left text-xs font-black transition-all cursor-pointer ${
                          isFaqExpanded ? 'bg-indigo-50/20 text-indigo-800' : 'bg-slate-50/45 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{faq.question}</span>
                        {isFaqExpanded ? <ChevronUp className="h-4 w-4 shrink-0" /> : <ChevronDown className="h-4 w-4 shrink-0" />}
                      </button>

                      {isFaqExpanded && (
                        <div className="p-4 bg-white border-t border-slate-200 text-xs text-slate-600 leading-relaxed font-semibold">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ACTION FOOTER BAR */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 mt-6 border-t border-slate-150">
              {/* Simulate apply */}
              <button
                onClick={() => onApplyScholarship(activeSchol.id)}
                id="active-scholarship-apply-btn"
                className={`w-full sm:flex-1 py-3 text-xs font-black rounded-xl border transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                  appliedScholarships.includes(activeSchol.id)
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-extrabold'
                    : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 shadow-3xs shadow-indigo-100'
                }`}
              >
                {appliedScholarships.includes(activeSchol.id) ? (
                  <>
                    <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                    <span>Applied Successfully! (Simulated)</span>
                  </>
                ) : (
                  <span>Submit Simulated Application</span>
                )}
              </button>

              {/* Official website (prevent default default layout and display realistic message) */}
              <a
                href={activeSchol.website}
                target="_blank"
                rel="referrer"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Directing user to secure gateway: ${activeSchol.website}\nIn production, this opens the official board application node.`);
                }}
                className="w-full sm:w-auto px-5 py-3 border border-slate-250 hover:border-slate-300 hover:bg-slate-50 text-slate-600 font-extrabold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Official Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
