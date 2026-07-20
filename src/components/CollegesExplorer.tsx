import React, { useState } from 'react';
import { COLLEGES, SCHOLARSHIPS, INTERNSHIPS, College, Scholarship, Internship } from '../data/collegesData';
import CollegeDetailsPage from './CollegeDetailsPage';
import { 
  Building2, 
  GraduationCap, 
  Briefcase, 
  MapPin, 
  Search, 
  Sparkles, 
  DollarSign, 
  Calendar, 
  ArrowUpRight, 
  CheckCircle2, 
  TrendingUp,
  Percent,
  Coins,
  ShieldCheck,
  Check,
  BriefcaseBusiness,
  SlidersHorizontal,
  RotateCcw,
  Star,
  Home,
  Award
} from 'lucide-react';

interface CollegesExplorerProps {
  currency: 'INR' | 'USD';
  onToggleBookmark: (id: string, type: 'colleges' | 'scholarships') => void;
  bookmarkedColleges: string[];
  bookmarkedScholarships: string[];
  appliedInternships: string[];
  onApplyInternship: (id: string) => void;
  onApplyScholarship: (id: string) => void;
  appliedScholarships: string[];
}

export default function CollegesExplorer({ 
  currency, 
  onToggleBookmark, 
  bookmarkedColleges, 
  bookmarkedScholarships,
  appliedInternships,
  onApplyInternship,
  onApplyScholarship,
  appliedScholarships
}: CollegesExplorerProps) {
  const [activeTab, setActiveTab] = useState<'colleges' | 'scholarships' | 'internships'>('colleges');
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);

  // Colleges filters states
  const [collegeSearch, setCollegeSearch] = useState<string>('');
  const [filterCountry, setFilterCountry] = useState<string>('all');
  const [filterState, setFilterState] = useState<string>('all');
  const [filterCity, setFilterCity] = useState<string>('all');
  const [filterOwnership, setFilterOwnership] = useState<'all' | 'Government' | 'Private'>('all');
  const [filterStream, setFilterStream] = useState<string>('all');
  const [filterMaxFees, setFilterMaxFees] = useState<number>(60); // In Lakhs Max
  const [filterMinPlacement, setFilterMinPlacement] = useState<number>(0);
  const [filterMaxRanking, setFilterMaxRanking] = useState<number>(10); // e.g. within top 10
  const [filterHostel, setFilterHostel] = useState<boolean>(false);
  const [filterScholarships, setFilterScholarships] = useState<boolean>(false);
  const [filterExam, setFilterExam] = useState<string>('all');

  // Admissions predictor stats
  const [userExamName, setUserExamName] = useState<string>('all');
  const [userPercentile, setUserPercentile] = useState<number>(95);

  // Scholarships states
  const [familyIncome, setFamilyIncome] = useState<number>(4.5); // In Lakhs per year
  const [boardMarks, setBoardMarks] = useState<number>(88); // Percentage
  const [scholarshipCategory, setScholarshipCategory] = useState<string>('all');

  // Internships states
  const [internshipStream, setInternshipStream] = useState<string>('all');

  // Shimmer trigger
  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [
    collegeSearch, 
    filterCountry, 
    filterState, 
    filterCity, 
    filterOwnership, 
    filterStream, 
    filterMaxFees, 
    filterMinPlacement, 
    filterMaxRanking, 
    filterHostel, 
    filterScholarships, 
    filterExam, 
    activeTab,
    familyIncome,
    boardMarks,
    scholarshipCategory,
    internshipStream
  ]);

  // Helper currency conversion
  const formatAmount = (valINR: number, valUSD: number) => {
    if (currency === 'INR') {
      return `₹${valINR.toLocaleString('en-IN')} Lakhs`;
    }
    return `$${valUSD.toLocaleString('en-US')}`;
  };

  // Extract unique options dynamically from colleges data
  const uniqueCountries = Array.from(new Set(COLLEGES.map(c => c.country)));
  const uniqueStates = Array.from(
    new Set(
      COLLEGES
        .filter(c => filterCountry === 'all' || c.country === filterCountry)
        .map(c => c.state)
    )
  );
  const uniqueCities = Array.from(
    new Set(
      COLLEGES
        .filter(c => (filterCountry === 'all' || c.country === filterCountry) && (filterState === 'all' || c.state === filterState))
        .map(c => c.city)
    )
  );
  const uniqueExams = Array.from(new Set(COLLEGES.flatMap(c => c.entranceNeeded)));

  // Reset all filters helper
  const handleResetFilters = () => {
    setCollegeSearch('');
    setFilterCountry('all');
    setFilterState('all');
    setFilterCity('all');
    setFilterOwnership('all');
    setFilterStream('all');
    setFilterMaxFees(60);
    setFilterMinPlacement(0);
    setFilterMaxRanking(10);
    setFilterHostel(false);
    setFilterScholarships(false);
    setFilterExam('all');
    setUserExamName('all');
  };

  // 1. Filter Colleges with deep filter criteria
  const filteredColleges = COLLEGES.filter(col => {
    // 1. Search text match
    const textMatch = collegeSearch === '' || 
      col.name.toLowerCase().includes(collegeSearch.toLowerCase()) || 
      col.location.toLowerCase().includes(collegeSearch.toLowerCase()) ||
      col.description.toLowerCase().includes(collegeSearch.toLowerCase());

    // 2. Geography matches
    const countryMatch = filterCountry === 'all' || col.country === filterCountry;
    const stateMatch = filterState === 'all' || col.state === filterState;
    const cityMatch = filterCity === 'all' || col.city === filterCity;

    // 3. Ownership match
    const ownershipMatch = filterOwnership === 'all' || col.ownership === filterOwnership;

    // 4. Stream match
    const streamMatch = filterStream === 'all' || col.streamId === filterStream;

    // 5. Fees range check (Annualized check)
    const feesMatch = col.feesLPA <= filterMaxFees;

    // 6. Placements min rate
    const placementMatch = col.placements.placementPercentage >= filterMinPlacement;

    // 7. Rankings threshold
    const rankingMatch = filterMaxRanking === 10 ? true : col.rankingNumeric <= filterMaxRanking;

    // 8. Amenities checkbox
    const hostelMatch = !filterHostel || col.hasHostel;
    const scholarshipMatch = !filterScholarships || col.hasScholarships;

    // 9. Entrance Exam accepted
    const examMatch = filterExam === 'all' || col.entranceNeeded.some(ex => ex.toLowerCase().includes(filterExam.toLowerCase()));

    // 10. Admission estimator score match
    let estimatorMatch = true;
    if (userExamName !== 'all') {
      const examCheck = col.entranceNeeded.some(entrance => entrance.toLowerCase().includes(userExamName.toLowerCase()));
      if (!examCheck) {
        estimatorMatch = false;
      } else {
        // Cutoff rules
        if (col.id === 'iit_bombay' && userPercentile < 99.5) estimatorMatch = false;
        if (col.id === 'bits_pilani' && userPercentile < 96.0) estimatorMatch = false;
        if (col.id === 'aiims_delhi' && userPercentile < 99.8) estimatorMatch = false;
        if (col.id === 'cmc_vellore' && userPercentile < 98.0) estimatorMatch = false;
        if (col.id === 'srcc_delhi' && userPercentile < 99.0) estimatorMatch = false;
        if (col.id === 'nls_bangalore' && userPercentile < 98.5) estimatorMatch = false;
        if (col.id === 'nid_ahmedabad' && userPercentile < 94.0) estimatorMatch = false;
      }
    }

    return textMatch && countryMatch && stateMatch && cityMatch && ownershipMatch && streamMatch && feesMatch && placementMatch && rankingMatch && hostelMatch && scholarshipMatch && examMatch && estimatorMatch;
  });

  // 2. Filter & Match Scholarships
  const matchedScholarships = SCHOLARSHIPS.filter(schol => {
    const catMatch = scholarshipCategory === 'all' || schol.category === scholarshipCategory;

    let marksMatch = true;
    if (schol.id === 'inspire_she' && boardMarks < 95) marksMatch = false;
    if (schol.id === 'aditya_birla_schol' && boardMarks < 92) marksMatch = false;
    if (schol.id === 'loreal_women_sci' && boardMarks < 85) marksMatch = false;
    if (schol.id === 'ntse_scholar' && boardMarks < 80) marksMatch = false;

    let incomeMatch = true;
    if (schol.id === 'loreal_women_sci' && familyIncome > 6.0) incomeMatch = false;
    if (schol.id === 'kc_mahindra_schol' && familyIncome > 5.0) incomeMatch = false;

    return catMatch && marksMatch && incomeMatch;
  });

  // 3. Filter Internships
  const filteredInternships = INTERNSHIPS.filter(intern => {
    return internshipStream === 'all' || intern.streamId === internshipStream || intern.streamId === 'any';
  });

  // Render Details view if deep linked
  if (selectedCollegeId) {
    const activeCollege = COLLEGES.find(c => c.id === selectedCollegeId);
    if (activeCollege) {
      // Find similar colleges in the same stream
      const similar = COLLEGES.filter(c => c.id !== activeCollege.id && (c.streamId === activeCollege.streamId || c.country === activeCollege.country));
      const isBookmarked = bookmarkedColleges.includes(activeCollege.id);

      return (
        <CollegeDetailsPage
          college={activeCollege}
          currency={currency}
          isBookmarked={isBookmarked}
          onToggleBookmark={() => onToggleBookmark(activeCollege.id, 'colleges')}
          onBack={() => setSelectedCollegeId(null)}
          similarColleges={similar}
          onSelectCollege={(id) => setSelectedCollegeId(id)}
        />
      );
    }
  }

  return (
    <div className="space-y-8 animate-fade-in" id="colleges-explorer-root">
      {/* Dynamic Tabs Selector */}
      <div className="flex flex-col sm:flex-row border-b border-slate-200 gap-1 sm:gap-4 pb-px" id="colleges-tabs">
        <button
          onClick={() => {
            setActiveTab('colleges');
            setSelectedCollegeId(null);
          }}
          id="tab-btn-colleges"
          className={`flex items-center gap-2.5 px-6 py-4 text-sm font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer ${
            activeTab === 'colleges'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Building2 className="h-4.5 w-4.5" />
          <span>1. Professional College Finder</span>
        </button>
        <button
          onClick={() => {
            setActiveTab('scholarships');
            setSelectedCollegeId(null);
          }}
          id="tab-btn-scholarships"
          className={`flex items-center gap-2.5 px-6 py-4 text-sm font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer ${
            activeTab === 'scholarships'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <GraduationCap className="h-4.5 w-4.5" />
          <span>2. Scholarships Matchmaker</span>
        </button>
        <button
          onClick={() => {
            setActiveTab('internships');
            setSelectedCollegeId(null);
          }}
          id="tab-btn-internships"
          className={`flex items-center gap-2.5 px-6 py-4 text-sm font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer ${
            activeTab === 'internships'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Briefcase className="h-4.5 w-4.5" />
          <span>3. Early Internships & Jobs</span>
        </button>
      </div>

      {/* ==================== TAB 1: COLLEGES EXPLORER ==================== */}
      {activeTab === 'colleges' && (
        <div className="space-y-6 animate-fade-in" id="colleges-tab-content">
          
          {/* Main search and predictor layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: ADVANCED FILTERS PANE */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 space-y-6 shadow-3xs" id="finder-filters-pane">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-black text-xs uppercase text-slate-900 tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                  Filter Dashboard
                </h3>
                <button
                  onClick={handleResetFilters}
                  id="btn-reset-finder-filters"
                  className="text-[10px] font-bold text-slate-400 hover:text-indigo-600 inline-flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Geographic Filters */}
              <div className="space-y-3.5">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Geography</span>
                
                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1">Country</label>
                  <select
                    id="filter-country-select"
                    value={filterCountry}
                    onChange={(e) => {
                      setFilterCountry(e.target.value);
                      setFilterState('all');
                      setFilterCity('all');
                    }}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    <option value="all">Any Country</option>
                    {uniqueCountries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1">State / Province</label>
                  <select
                    id="filter-state-select"
                    value={filterState}
                    onChange={(e) => {
                      setFilterState(e.target.value);
                      setFilterCity('all');
                    }}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    <option value="all">Any State</option>
                    {uniqueStates.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1">City</label>
                  <select
                    id="filter-city-select"
                    value={filterCity}
                    onChange={(e) => setFilterCity(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    <option value="all">Any City</option>
                    {uniqueCities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Stream and Accepted Exam Filters */}
              <div className="space-y-3.5 border-t border-slate-100 pt-4">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Academics & Exams</span>

                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1">Target Stream</label>
                  <select
                    id="filter-stream-select"
                    value={filterStream}
                    onChange={(e) => setFilterStream(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    <option value="all">All Academic Tracks</option>
                    <option value="science_pcm">Science (PCM)</option>
                    <option value="science_pcb">Science (PCB)</option>
                    <option value="commerce">Commerce</option>
                    <option value="humanities">Humanities</option>
                    <option value="vocational">Vocational</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1">Entrance Exams Accepted</label>
                  <select
                    id="filter-exam-select"
                    value={filterExam}
                    onChange={(e) => setFilterExam(e.target.value)}
                    className="w-full text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                  >
                    <option value="all">Any Entrance Exam</option>
                    {uniqueExams.map(ex => <option key={ex} value={ex}>{ex}</option>)}
                  </select>
                </div>
              </div>

              {/* Ownership & Sliders */}
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Commercials & Standings</span>

                {/* Government vs Private */}
                <div>
                  <label className="text-[9px] font-extrabold text-slate-500 uppercase block mb-1.5">Management/Ownership</label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                    {(['all', 'Government', 'Private'] as const).map(opt => (
                      <button
                        key={opt}
                        onClick={() => setFilterOwnership(opt)}
                        className={`py-1 rounded-lg text-[9px] font-extrabold uppercase transition-all cursor-pointer ${
                          filterOwnership === opt
                            ? 'bg-white text-indigo-600 shadow-3xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {opt === 'all' ? 'All' : opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fees Max Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-slate-700">
                    <span>Maximum Annual Fee</span>
                    <span className="text-indigo-600 font-extrabold">
                      {formatAmount(filterMaxFees, Math.round(filterMaxFees * 1200))}
                    </span>
                  </div>
                  <input
                    id="filter-fees-slider"
                    type="range"
                    min={0.1}
                    max={60}
                    step={0.5}
                    value={filterMaxFees}
                    onChange={(e) => setFilterMaxFees(parseFloat(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-150 h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Placement % Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-slate-700">
                    <span>Min Placement Guarantee</span>
                    <span className="text-indigo-600 font-extrabold">{filterMinPlacement}%</span>
                  </div>
                  <input
                    id="filter-placement-slider"
                    type="range"
                    min={0}
                    max={95}
                    step={5}
                    value={filterMinPlacement}
                    onChange={(e) => setFilterMinPlacement(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-150 h-1 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Ranking slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-slate-700">
                    <span>National Standing Rank</span>
                    <span className="text-indigo-600 font-extrabold">
                      {filterMaxRanking === 10 ? 'Any Ranking' : `Within Top ${filterMaxRanking}`}
                    </span>
                  </div>
                  <input
                    id="filter-ranking-slider"
                    type="range"
                    min={1}
                    max={10}
                    value={filterMaxRanking}
                    onChange={(e) => setFilterMaxRanking(parseInt(e.target.value))}
                    className="w-full accent-indigo-500 bg-slate-150 h-1 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Amenities Checks */}
              <div className="space-y-3.5 border-t border-slate-100 pt-4">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Facilities & Waivers</span>
                
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterHostel}
                      onChange={(e) => setFilterHostel(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4.5 w-4.5 accent-indigo-600"
                    />
                    <span>On-Campus Hostels Offered</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filterScholarships}
                      onChange={(e) => setFilterScholarships(e.target.checked)}
                      className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4.5 w-4.5 accent-indigo-600"
                    />
                    <span>Direct College Scholarships</span>
                  </label>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: SEARCH, PREDICTOR, AND LISTINGS */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Horizontal search & quick score estimator */}
              <div className="p-5 border border-indigo-100/50 bg-indigo-50/15 rounded-2xl space-y-4">
                {/* Search query */}
                <div className="relative">
                  <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  <input
                    id="college-search-input"
                    type="text"
                    placeholder="Search colleges by name, city, facilities..."
                    value={collegeSearch}
                    onChange={(e) => setCollegeSearch(e.target.value)}
                    className="w-full text-xs font-medium bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-3xs"
                  />
                </div>

                {/* Admission predictor row */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                  <div className="sm:col-span-5 text-3xs font-black text-indigo-800 uppercase tracking-wider flex items-center gap-1.5 leading-none">
                    <Sparkles className="h-4.5 w-4.5 text-indigo-600 animate-pulse" />
                    <span>Live Cutoffs Estimator:</span>
                  </div>
                  <div className="sm:col-span-4">
                    <select
                      id="estimator-exam-select"
                      value={userExamName}
                      onChange={(e) => setUserExamName(e.target.value)}
                      className="w-full text-[10px] font-extrabold bg-white border border-indigo-200/60 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none uppercase"
                    >
                      <option value="all">Any Entrance Exam</option>
                      <option value="JEE">JEE Advanced</option>
                      <option value="NEET">NEET UG</option>
                      <option value="CUET">CUET UG</option>
                      <option value="CLAT">CLAT UG</option>
                      <option value="IPMAT">IPMAT</option>
                      <option value="SAT">SAT</option>
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <div className="relative">
                      <input
                        id="estimator-percentile-input"
                        type="number"
                        min={10}
                        max={100}
                        step={0.1}
                        value={userPercentile}
                        onChange={(e) => setUserPercentile(parseFloat(e.target.value) || 90)}
                        className="w-full text-[10px] font-extrabold bg-white border border-indigo-200/60 rounded-lg pl-2.5 pr-6 py-1.5 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                      />
                      <Percent className="absolute right-1.5 top-2 h-3.5 w-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Match overview and status indicator */}
              <div className="flex justify-between items-center px-2">
                <span className="text-3xs font-black text-slate-400 uppercase tracking-widest">
                  Found <strong className="text-indigo-600">{filteredColleges.length}</strong> Universities
                </span>
                <span className="text-4xs font-bold text-slate-400">
                  Click any card to launch full Virtual Tour, Cutoffs & Placements
                </span>
              </div>              {/* Colleges Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" id="colleges-grid">
                {loading ? (
                  // Shimmer loading skeletons
                  Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="bg-white border border-slate-100 rounded-3xl p-6 animate-pulse space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="h-4 bg-slate-200 rounded w-16"></div>
                        <div className="h-8 w-8 bg-slate-200 rounded-xl"></div>
                      </div>
                      <div className="h-28 bg-slate-200 rounded-2xl w-full"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/3"></div>
                      </div>
                      <div className="h-10 bg-slate-200 rounded-2xl w-full"></div>
                    </div>
                  ))
                ) : filteredColleges.length > 0 ? (
                  filteredColleges.map((col) => {
                    const isBookmarked = bookmarkedColleges.includes(col.id);
                    const streamColors = col.streamId === 'science_pcm' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                         col.streamId === 'science_pcb' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                         col.streamId === 'commerce' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                         col.streamId === 'humanities' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                                         'bg-purple-50 text-purple-700 border-purple-100';

                    return (
                      <div 
                        key={col.id} 
                        id={`college-card-${col.id}`}
                        onClick={() => setSelectedCollegeId(col.id)}
                        className="bg-white border border-slate-200 hover:border-indigo-500 rounded-3xl p-5 sm:p-6 transition-all hover:shadow-md hover:-translate-y-0.5 duration-300 cursor-pointer flex flex-col justify-between group"
                      >
                        <div className="space-y-4">
                          {/* Upper line */}
                          <div className="flex items-start justify-between gap-4">
                            <span className="text-[8px] font-black text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md uppercase">
                              {col.ranking}
                            </span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); // Avoid opening details
                                onToggleBookmark(col.id, 'colleges');
                              }}
                              id={`btn-bookmark-college-${col.id}`}
                              className={`p-2 rounded-xl border transition-all cursor-pointer ${
                                isBookmarked
                                  ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                                  : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <GraduationCap className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Banner & logo thumbnail mock */}
                          <div className="h-28 rounded-2xl overflow-hidden relative bg-slate-900 border border-slate-100 shadow-3xs">
                            <img 
                              src={col.images.banner} 
                              alt={col.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover opacity-75 group-hover:scale-102 transition-transform duration-500" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                            <span className="absolute bottom-2.5 left-3 text-[10px] font-extrabold text-white bg-slate-950/50 backdrop-blur-xs px-2 py-0.5 rounded">
                              {col.ownership} • {col.country}
                            </span>
                          </div>

                          {/* Title and geography */}
                          <div className="space-y-1">
                            <h4 className="font-extrabold text-xs sm:text-sm text-slate-950 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors">
                              {col.name}
                            </h4>
                            <p className="text-3xs text-slate-400 font-semibold flex items-center gap-1 leading-none">
                              <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                              {col.location}
                            </p>
                          </div>

                          {/* Placement package highlights */}
                          <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50/50 border border-slate-100 rounded-2xl text-slate-700">
                            <div>
                              <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider block">Avg Salary</span>
                              <span className="text-2xs font-extrabold text-slate-800">
                                {currency === 'INR' ? `₹${col.placements.averagePackageLPA} LPA` : `$${col.placements.averagePackageUSD.toLocaleString()}`}
                              </span>
                            </div>
                            <div>
                              <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider block">High Package</span>
                              <span className="text-2xs font-black text-emerald-600">
                                {currency === 'INR' ? `₹${col.placements.highestPackageLPA} LPA` : `$${col.placements.highestPackageUSD.toLocaleString()}`}
                              </span>
                            </div>
                          </div>

                          {/* Features checkpoints */}
                          <div className="flex flex-wrap gap-1 pt-1">
                            {col.hasHostel && (
                              <span className="inline-flex items-center gap-0.5 text-[8px] font-black text-rose-700 bg-rose-50 border border-rose-100/60 px-2 py-0.5 rounded">
                                <Home className="h-2.5 w-2.5" /> Hostel Available
                              </span>
                            )}
                            {col.hasScholarships && (
                              <span className="inline-flex items-center gap-0.5 text-[8px] font-black text-emerald-700 bg-emerald-50 border border-emerald-100/60 px-2 py-0.5 rounded">
                                <Star className="h-2.5 w-2.5 fill-emerald-400 text-emerald-400" /> Scholarships
                              </span>
                            )}
                            <span className="inline-flex items-center gap-0.5 text-[8px] font-black text-indigo-700 bg-indigo-50 border border-indigo-100/60 px-2 py-0.5 rounded">
                              <Percent className="h-2.5 w-2.5" /> {col.placements.placementPercentage}% Placement
                            </span>
                          </div>
                        </div>

                        {/* Footer actions */}
                        <div className="flex items-center justify-between pt-4 mt-5 border-t border-slate-100">
                          <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${streamColors}`}>
                            {col.streamId.replace('science_', '').toUpperCase()}
                          </span>
                          <span className="text-[10px] font-black text-indigo-600 group-hover:translate-x-0.5 transition-all inline-flex items-center gap-0.5 uppercase">
                            <span>Detailed Tour</span>
                            <span>→</span>
                          </span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  // Custom premium empty state block
                  <div className="col-span-full text-center py-16 border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50 space-y-4">
                    <div className="p-4 bg-slate-100 text-slate-400 rounded-full inline-block">
                      <Building2 className="h-8 w-8" />
                    </div>
                    <div className="space-y-1 max-w-sm mx-auto">
                      <h4 className="font-extrabold text-sm text-slate-800">No Universities Match Your Filters</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        We couldn't find any premium institutions fitting those fees, placement rate, or country thresholds. Try broadening your criteria.
                      </p>
                    </div>
                    <button
                      onClick={handleResetFilters}
                      className="px-5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-black hover:bg-indigo-700 transition-colors shadow-3xs cursor-pointer"
                    >
                      Reset Filter Criteria
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      )}

      {/* ==================== TAB 2: SCHOLARSHIPS MATCHMAKER ==================== */}
      {activeTab === 'scholarships' && (
        <div className="space-y-6 animate-fade-in" id="scholarships-tab-content">
          {/* Interactive Calculator Banner */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 border border-slate-800 text-white p-6 sm:p-8 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-25" />
            
            <div className="md:col-span-4 space-y-4 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[9px] font-black text-indigo-300 uppercase tracking-widest">
                <Coins className="h-3.5 w-3.5 text-indigo-400" />
                <span>Eligibility Profiler</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-black text-white tracking-tight leading-tight">
                Scholarships Matchmaker
              </h3>
              <p className="text-3xs text-slate-300 leading-relaxed font-medium">
                Adjust your high school board percentage and household income to instantly discover funding packages.
              </p>
            </div>

            {/* Slider controls */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-slate-800 md:pl-8">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Board Exam Marks</span>
                  <span className="text-indigo-400 font-extrabold">{boardMarks}%</span>
                </div>
                <input
                  id="schol-marks-slider"
                  type="range"
                  min={50}
                  max={100}
                  value={boardMarks}
                  onChange={(e) => setBoardMarks(parseInt(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
                <span className="text-[9px] text-slate-400 block">Requires high school board score verification.</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Annual Family Income</span>
                  <span className="text-indigo-400 font-extrabold">
                    {currency === 'INR' ? `₹${familyIncome} Lakhs` : `$${Math.round(familyIncome * 1200)}`}
                  </span>
                </div>
                <input
                  id="schol-income-slider"
                  type="range"
                  min={1}
                  max={15}
                  step={0.5}
                  value={familyIncome}
                  onChange={(e) => setFamilyIncome(parseFloat(e.target.value))}
                  className="w-full accent-indigo-500 bg-slate-800 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
                <span className="text-[9px] text-slate-400 block">Important for need-based government assistance.</span>
              </div>
            </div>
          </div>

          {/* Filtering category */}
          <div className="flex flex-wrap gap-2 justify-between items-center" id="schol-categories">
            <div className="flex flex-wrap gap-1.5">
              {['all', 'academic', 'need-based', 'women'].map((cat) => (
                <button
                  key={cat}
                  id={`schol-filter-btn-${cat}`}
                  onClick={() => setScholarshipCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    scholarshipCategory === cat
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'all' && 'All Types'}
                  {cat === 'academic' && 'Academic Merit'}
                  {cat === 'need-based' && 'Financial Need'}
                  {cat === 'women' && 'Women Specific'}
                </button>
              ))}
            </div>

            <div className="text-3xs font-extrabold text-slate-400 uppercase tracking-widest bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md">
              Matching: <span className="text-indigo-600">{matchedScholarships.length} scholarships</span>
            </div>
          </div>

          {/* Scholarships List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="scholarships-grid">
            {matchedScholarships.map((schol) => {
              const isBookmarked = bookmarkedScholarships.includes(schol.id);
              const isApplied = appliedScholarships.includes(schol.id);
              return (
                <div 
                  key={schol.id}
                  id={`schol-card-${schol.id}`}
                  className="bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-5 sm:p-6 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${
                          schol.category === 'academic' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          schol.category === 'need-based' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                          'bg-indigo-50 text-indigo-700 border-indigo-100'
                        }`}>
                          {schol.category}
                        </span>
                        <h4 className="font-black text-sm sm:text-base text-slate-900 tracking-tight leading-snug mt-1.5">
                          {schol.name}
                        </h4>
                        <p className="text-4xs text-slate-400 font-bold uppercase tracking-wider">{schol.provider}</p>
                      </div>

                      <button
                        onClick={() => onToggleBookmark(schol.id, 'scholarships')}
                        id={`btn-bookmark-schol-${schol.id}`}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          isBookmarked
                            ? 'bg-indigo-50 border-indigo-200 text-indigo-600'
                            : 'bg-white border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <GraduationCap className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-2xs text-slate-500 leading-relaxed font-medium">
                      {schol.description}
                    </p>

                    <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5">
                      <span className="text-[9px] font-extrabold text-slate-400 uppercase block">Eligible Candidate Profiles</span>
                      <p className="text-3xs text-slate-600 leading-snug font-bold">{schol.eligibility}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-slate-700">
                      <div>
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Award Value</span>
                        <span className="text-xs font-black text-emerald-600">
                          {currency === 'INR' ? `₹${schol.awardAmount.INR.toLocaleString('en-IN')}` : `$${schol.awardAmount.USD.toLocaleString('en-US')}`} <span className="text-[10px] text-slate-400 font-medium">/ Yr</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Apply Deadline</span>
                        <span className="text-xs font-black text-slate-800">{schol.deadline}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-5 mt-5 border-t border-slate-100">
                    <button
                      onClick={() => onApplyScholarship(schol.id)}
                      id={`btn-apply-schol-${schol.id}`}
                      className={`flex-1 py-2 text-2xs font-extrabold rounded-xl border transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        isApplied
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-bold'
                          : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 shadow-3xs'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Applied Successfully</span>
                        </>
                      ) : (
                        <span>Simulate Apply</span>
                      )}
                    </button>
                    <a
                      href={schol.website}
                      onClick={(e) => e.preventDefault()}
                      className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all text-slate-500"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}

            {matchedScholarships.length === 0 && (
              <div className="col-span-full text-center py-12 text-slate-400 text-xs font-semibold border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                No scholarships found matching your marks and income. Try raising your simulated marks or reducing household income.
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: INTERNSHIPS ==================== */}
      {activeTab === 'internships' && (
        <div className="space-y-6 animate-fade-in" id="internships-tab-content">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 border border-indigo-100/60 bg-indigo-50/15 rounded-2xl">
            <div className="space-y-1">
              <h4 className="text-sm font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                <BriefcaseBusiness className="h-4 w-4 text-indigo-600" />
                Early Internship Opportunities (Class 11, 12 & Diplomas)
              </h4>
              <p className="text-2xs text-slate-500 leading-relaxed font-medium">
                Gain real corporate, social sector, or technical experience to supercharge your university applications.
              </p>
            </div>

            <select
              id="internship-stream-select"
              value={internshipStream}
              onChange={(e) => setInternshipStream(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">Filter by Stream Profile</option>
              <option value="science_pcm">Science (PCM)</option>
              <option value="science_pcb">Science (PCB)</option>
              <option value="commerce">Commerce</option>
              <option value="humanities">Humanities</option>
            </select>
          </div>

          {/* Internships Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="internships-grid">
            {filteredInternships.map((intern) => {
              const isApplied = appliedInternships.includes(intern.id);
              return (
                <div 
                  key={intern.id}
                  id={`intern-card-${intern.id}`}
                  className="bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-5 sm:p-6 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <span className="text-[8px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full uppercase">
                          {intern.durationMonths} Month Contract
                        </span>
                        <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 tracking-tight leading-snug mt-1.5">
                          {intern.title}
                        </h4>
                        <p className="text-4xs text-slate-400 font-bold uppercase tracking-wider">{intern.company}</p>
                      </div>
                      <span className="text-3xs font-extrabold text-slate-400 flex items-center gap-0.5 uppercase tracking-wider">
                        <MapPin className="h-3 w-3" />
                        {intern.location}
                      </span>
                    </div>

                    <p className="text-2xs text-slate-500 leading-relaxed font-medium">
                      {intern.description}
                    </p>

                    {/* Requirements */}
                    <div className="space-y-1.5 pt-1">
                      <span className="text-4xs font-black text-slate-400 uppercase tracking-widest block">Prerequisites</span>
                      <div className="flex flex-wrap gap-1">
                        {intern.requirements.map((req, idx) => (
                          <span key={idx} className="text-[9px] font-semibold text-slate-600 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md flex items-center gap-1">
                            <ShieldCheck className="h-3 w-3 text-emerald-500" />
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Stipend Row */}
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Guaranteed Stipend</span>
                      <span className="text-xs font-black text-slate-800">
                        {currency === 'INR' ? `₹${intern.stipendPerMonth.INR.toLocaleString('en-IN')}` : `$${intern.stipendPerMonth.USD.toLocaleString('en-US')}`} <span className="text-4xs text-slate-400 font-medium">/ Month</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100">
                    <button
                      onClick={() => onApplyInternship(intern.id)}
                      id={`btn-apply-intern-${intern.id}`}
                      className={`w-full py-2.5 text-xs font-black rounded-xl border transition-all cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                        isApplied
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-bold'
                          : 'bg-indigo-600 border-indigo-700 text-white hover:bg-indigo-700 shadow-3xs'
                      }`}
                    >
                      {isApplied ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          <span>Applied • Application Under Review</span>
                        </>
                      ) : (
                        <span>Simulate Internship Apply</span>
                      )}
                    </button>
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
