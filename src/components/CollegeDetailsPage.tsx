import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Building2, 
  GraduationCap, 
  MapPin, 
  Sparkles, 
  DollarSign, 
  Calendar, 
  ArrowUpRight, 
  CheckCircle2, 
  Check, 
  Briefcase, 
  Users, 
  BookOpen, 
  Award, 
  Compass, 
  Star, 
  Home, 
  ShieldCheck, 
  Wifi, 
  Utensils, 
  MessageSquare, 
  ExternalLink,
  BookMarked,
  Layers,
  ThumbsUp
} from 'lucide-react';
import { College } from '../data/collegesData';

interface CollegeDetailsPageProps {
  college: College;
  currency: 'INR' | 'USD';
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onBack: () => void;
  similarColleges: College[];
  onSelectCollege: (id: string) => void;
}

type TabType = 'overview' | 'courses' | 'placements' | 'faculty_hostel' | 'admissions' | 'virtual_tour' | 'reviews';

export default function CollegeDetailsPage({
  college,
  currency,
  isBookmarked,
  onToggleBookmark,
  onBack,
  similarColleges,
  onSelectCollege
}: CollegeDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [activeStationIndex, setActiveStationIndex] = useState<number>(0);
  const [reviewRatingFilter, setReviewRatingFilter] = useState<number>(0); // 0 = all

  const formatAmount = (valINR: number, valUSD: number) => {
    if (currency === 'INR') {
      return `₹${valINR.toLocaleString('en-IN')} Lakhs`;
    }
    return `$${valUSD.toLocaleString('en-US')}`;
  };

  const formatRawAmount = (valINR: number, valUSD: number) => {
    if (currency === 'INR') {
      return `₹${(valINR * 100000).toLocaleString('en-IN')}`;
    }
    return `$${valUSD.toLocaleString('en-US')}`;
  };

  // Facilities mappings for modern icons
  const getFacilityIcon = (fac: string) => {
    const fLower = fac.toLowerCase();
    if (fLower.includes('wi-fi') || fLower.includes('wifi')) return <Wifi className="h-4 w-4 text-sky-500" />;
    if (fLower.includes('library')) return <BookOpen className="h-4 w-4 text-emerald-500" />;
    if (fLower.includes('lab') || fLower.includes('microelectronics')) return <Layers className="h-4 w-4 text-indigo-500" />;
    if (fLower.includes('pool') || fLower.includes('sports') || fLower.includes('stadium')) return <Compass className="h-4 w-4 text-amber-500" />;
    if (fLower.includes('cafeteria') || fLower.includes('food')) return <Utensils className="h-4 w-4 text-rose-500" />;
    return <CheckCircle2 className="h-4 w-4 text-slate-500" />;
  };

  // Virtual Tour Navigation
  const tour = college.virtualTour;
  const activeStation = tour.stations[activeStationIndex] || tour.stations[0];

  const handleNextStation = () => {
    setActiveStationIndex((prev) => (prev + 1) % tour.stations.length);
  };

  const handlePrevStation = () => {
    setActiveStationIndex((prev) => (prev - 1 + tour.stations.length) % tour.stations.length);
  };

  // Filter reviews
  const filteredReviews = reviewRatingFilter === 0 
    ? college.reviews 
    : college.reviews.filter(r => r.rating === reviewRatingFilter);

  return (
    <div className="space-y-8 animate-fade-in" id={`college-details-${college.id}`}>
      {/* 1. TOP HEADER NAVIGATION */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-black text-slate-500 hover:text-indigo-600 transition-colors uppercase cursor-pointer"
          id="btn-back-to-finder"
        >
          <ArrowLeft className="h-4 w-4 stroke-[2.5]" />
          <span>Back to College Finder</span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleBookmark}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
              isBookmarked
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
            }`}
            id="btn-bookmark-college-details"
          >
            <BookMarked className="h-4 w-4" />
            <span>{isBookmarked ? 'Bookmarked' : 'Bookmark College'}</span>
          </button>
          <a
            href={college.website}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase rounded-xl transition-all shadow-3xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Official Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 2. UNIVERSITY HERO BLOCK */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xs">
        {/* Banner with blur details */}
        <div className="h-48 sm:h-64 relative bg-slate-900">
          <img 
            src={college.images.banner} 
            alt={college.name} 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          {/* Top badges */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-1 bg-white/25 backdrop-blur-md text-white rounded-md border border-white/20">
              {college.ownership}
            </span>
            <span className="text-[10px] font-black uppercase px-2.5 py-1 bg-indigo-500 text-white rounded-md shadow-3xs">
              {college.ranking}
            </span>
            <span className="text-[10px] font-black uppercase px-2.5 py-1 bg-emerald-500 text-white rounded-md shadow-3xs">
              {college.placements.placementPercentage}% Placements
            </span>
          </div>
        </div>

        {/* Content Overlay */}
        <div className="p-6 sm:p-8 pt-4 relative">
          {/* Logo badge */}
          <div className="absolute -top-12 left-6 sm:left-8 h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white border border-slate-200 p-2 shadow-sm overflow-hidden flex items-center justify-center">
            <div className="h-full w-full bg-indigo-50 rounded-xl flex items-center justify-center font-black text-2xl text-indigo-700">
              {college.name.substring(0, 2).toUpperCase()}
            </div>
          </div>

          {/* Details Row */}
          <div className="pl-0 sm:pl-28 pt-8 sm:pt-0 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-tight">
                {college.name}
              </h1>
              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                  {college.location}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 hidden sm:inline-block" />
                <span className="flex items-center gap-1">
                  <GraduationCap className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                  Stream Target: <strong>{college.streamId.replace('science_', '').toUpperCase()}</strong>
                </span>
              </div>
            </div>

            {/* Quick stats cards */}
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200/50 p-3 rounded-2xl shrink-0">
              <div className="text-center px-3 border-r border-slate-200">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Average Fee</span>
                <span className="text-xs sm:text-sm font-black text-slate-900">
                  {formatAmount(college.feesLPA, college.feesUSD)}
                </span>
              </div>
              <div className="text-center px-3">
                <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Avg Placement</span>
                <span className="text-xs sm:text-sm font-black text-emerald-600">
                  {currency === 'INR' ? `₹${college.placements.averagePackageLPA} LPA` : `$${college.placements.averagePackageUSD.toLocaleString()}`}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl font-medium">
            {college.description}
          </p>
        </div>
      </div>

      {/* 3. DYNAMIC SUB-TABS */}
      <div className="flex overflow-x-auto border-b border-slate-200 no-scrollbar gap-1" id="college-details-tabs">
        {[
          { id: 'overview', label: 'Overview & Facilities', icon: Building2 },
          { id: 'courses', label: 'Courses & Fees', icon: BookOpen },
          { id: 'placements', label: 'Placements & Packages', icon: Briefcase },
          { id: 'faculty_hostel', label: 'Faculty & Hostel', icon: Home },
          { id: 'admissions', label: 'Admissions & Cutoffs', icon: Award },
          { id: 'virtual_tour', label: 'Virtual Campus Tour', icon: Compass },
          { id: 'reviews', label: `Reviews (${college.reviews.length})`, icon: MessageSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              id={`details-tab-btn-${tab.id}`}
              className={`flex items-center gap-2 px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. SUB-TAB CONTENT PANELS */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-3xs" id="college-details-tab-content">
        
        {/* ==================== TAB: OVERVIEW & FACILITIES ==================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            {/* Extended Rankings details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 text-center">
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest block mb-2">National Standing</span>
                <p className="text-sm font-extrabold text-indigo-950">{college.rankingsExpanded.national}</p>
              </div>
              <div className="bg-sky-50/50 border border-sky-100 rounded-2xl p-5 text-center">
                <span className="text-[10px] font-black text-sky-700 uppercase tracking-widest block mb-2">Global Standing</span>
                <p className="text-sm font-extrabold text-sky-950">{college.rankingsExpanded.world}</p>
              </div>
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 text-center">
                <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest block mb-2">Domain Rank</span>
                <p className="text-sm font-extrabold text-emerald-950">{college.rankingsExpanded.streamRank}</p>
              </div>
            </div>

            {/* Campus Facilities */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
                World-Class Campus Facilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {college.facilities.map((fac, idx) => (
                  <div key={idx} className="p-4 border border-slate-100 rounded-2xl flex items-center gap-3 bg-slate-50/30">
                    <div className="p-2 bg-white rounded-xl border border-slate-100 shadow-3xs">
                      {getFacilityIcon(fac)}
                    </div>
                    <span className="text-xs font-bold text-slate-800">{fac}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Photo Gallery Grid */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-indigo-500" />
                Campus Photo Gallery
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {college.images.gallery.map((img, idx) => (
                  <div key={idx} className="h-48 rounded-2xl overflow-hidden border border-slate-200 group relative shadow-3xs bg-slate-100">
                    <img 
                      src={img} 
                      alt="Campus Vista" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-all" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: COURSES & FEES ==================== */}
        {activeTab === 'courses' && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">Undergraduate & Graduate Degrees</h3>
              <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Full-time programs matching academic qualification norms</p>
            </div>

            <div className="space-y-4">
              {college.courses.map((course, idx) => (
                <div key={idx} className="p-5 border border-slate-150 rounded-2xl hover:border-indigo-300 hover:bg-slate-50/20 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-950">{course.name}</h4>
                      <p className="text-3xs text-slate-500 font-semibold flex items-center gap-2">
                        <span>Duration: <strong>{course.duration}</strong></span>
                        <span className="h-1 w-1 bg-slate-300 rounded-full" />
                        <span>Seats Available: <strong>{course.seats}</strong></span>
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Annual Fees</span>
                      <span className="text-xs sm:text-sm font-black text-indigo-600">
                        {formatAmount(course.feesLPA, course.feesUSD)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-slate-200 flex items-center gap-2 text-3xs font-bold text-slate-600">
                    <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Eligibility: <strong className="text-slate-800">{course.eligibility}</strong></span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== TAB: PLACEMENTS ==================== */}
        {activeTab === 'placements' && (
          <div className="space-y-8 animate-fade-in">
            {/* Quick Placement stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-5 border border-slate-200 bg-emerald-50/25 rounded-2xl flex items-center gap-4">
                <div className="p-3.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Placement Rate</span>
                  <span className="text-lg font-black text-emerald-700">{college.placements.placementPercentage}% Guaranteed</span>
                </div>
              </div>

              <div className="p-5 border border-slate-200 bg-amber-50/25 rounded-2xl flex items-center gap-4">
                <div className="p-3.5 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Highest Package</span>
                  <span className="text-lg font-black text-slate-900">
                    {formatAmount(college.placements.highestPackageLPA, college.placements.highestPackageUSD)}
                  </span>
                </div>
              </div>

              <div className="p-5 border border-slate-200 bg-sky-50/25 rounded-2xl flex items-center gap-4">
                <div className="p-3.5 bg-sky-50 text-sky-600 rounded-xl border border-sky-100">
                  <Briefcase className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Average Package</span>
                  <span className="text-lg font-black text-sky-700">
                    {formatAmount(college.placements.averagePackageLPA, college.placements.averagePackageUSD)}
                  </span>
                </div>
              </div>
            </div>

            {/* Custom SVG/HTML Placement Trend Chart */}
            <div className="p-6 border border-slate-150 rounded-2xl space-y-4 bg-slate-50/30">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">3-Year Placement Growth Trend</h4>
                  <p className="text-3xs text-slate-400 font-semibold">Average package salary progression and track rates</p>
                </div>
                <div className="flex items-center gap-4 text-3xs font-extrabold uppercase">
                  <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 bg-indigo-500 rounded-full" /> Average Package (LPA / $1k)</span>
                  <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 bg-emerald-500 rounded-full" /> Placement Rate %</span>
                </div>
              </div>

              {/* Graphical visual bars for trends */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {college.placements.placementTrend.map((trend, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/60 p-4 rounded-xl shadow-3xs flex flex-col justify-between h-36">
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-black text-slate-950 bg-slate-100 px-2.5 py-1 rounded-md">{trend.year}</span>
                      <span className="text-2xs font-extrabold text-emerald-600 flex items-center gap-0.5">
                        <Check className="h-3 w-3 stroke-[3]" /> {trend.rate}% placed
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-3xs font-extrabold text-slate-400 uppercase">
                        <span>Average Income</span>
                        <span className="text-slate-800">
                          {currency === 'INR' ? `₹${trend.averageLPA} LPA` : `$${Math.round(trend.averageLPA * 1200).toLocaleString()}`}
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${(trend.averageLPA / college.placements.highestPackageLPA) * 100 + 15}%` }} 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recruiters Logos List */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Users className="h-4.5 w-4.5 text-indigo-500" />
                Top Recruiting Partners & Corporates
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {college.placements.topRecruiters.map((rec, idx) => (
                  <div key={idx} className="px-5 py-3 border border-slate-200/80 bg-white hover:border-indigo-300 hover:shadow-2xs rounded-xl transition-all font-black text-xs text-slate-700 tracking-tight flex items-center gap-1.5 shadow-3xs">
                    <Building2 className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: FACULTY & HOSTEL ==================== */}
        {activeTab === 'faculty_hostel' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Faculty block */}
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Users className="h-4.5 w-4.5 text-indigo-500" />
                    Faculty Profile & Student Ratios
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">Student-Faculty Ratio</span>
                    <span className="text-lg font-black text-indigo-600">{college.faculty.ratio}</span>
                    <p className="text-4xs text-slate-400 leading-none mt-1">Excellent face-to-face mentorship index</p>
                  </div>
                  <div className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">% of PhD Faculty</span>
                    <span className="text-lg font-black text-indigo-600">{college.faculty.phdPercentage}%</span>
                    <p className="text-4xs text-slate-400 leading-none mt-1">Active international academic authors</p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  <span className="text-[9px] font-black text-slate-400 uppercase block tracking-wider">Notable Department Heads</span>
                  {college.faculty.notableFaculty.map((fac, idx) => (
                    <div key={idx} className="p-4 border border-slate-150 rounded-2xl space-y-1">
                      <h5 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-none">{fac.name}</h5>
                      <p className="text-3xs text-indigo-600 font-extrabold leading-none">{fac.designation}</p>
                      <p className="text-3xs text-slate-400 leading-none font-semibold">Alumnus: {fac.education}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hostel details block */}
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Home className="h-4.5 w-4.5 text-rose-500" />
                    Residential Hostels
                  </h4>
                </div>

                {college.hostel.hasHostel ? (
                  <div className="space-y-4">
                    <p className="text-2xs text-slate-500 font-medium leading-relaxed bg-rose-50/30 p-3 border border-rose-100/50 rounded-xl">
                      {college.hostel.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 border border-slate-150 rounded-2xl">
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">AC Room Fee (Annual)</span>
                        <span className="text-xs sm:text-sm font-black text-slate-900">
                          {formatRawAmount(college.hostel.feesAC, college.hostel.feesAC_USD)}
                        </span>
                      </div>
                      <div className="p-4 border border-slate-150 rounded-2xl">
                        <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Non-AC Room Fee (Annual)</span>
                        <span className="text-xs sm:text-sm font-black text-slate-900">
                          {formatRawAmount(college.hostel.feesNonAC, college.hostel.feesNonAC_USD)}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-4xs font-bold text-slate-400 uppercase tracking-wider block">Sharing Accommodations</span>
                      <div className="flex flex-wrap gap-1.5">
                        {college.hostel.sharingOptions.map((opt, i) => (
                          <span key={i} className="text-[9px] font-extrabold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">
                            {opt}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50/15 border border-amber-100/50 rounded-xl flex items-center justify-between">
                      <span className="text-3xs font-extrabold text-slate-600">Cafeteria / Mess Rating:</span>
                      <div className="flex items-center gap-1 text-xs font-black text-amber-700">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
                        <span>{college.hostel.messRating} / 5</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-semibold">
                    No institutional hostels are provided on-campus. Local student PG listings are endorsed by the university office.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: ADMISSIONS & CUTOFFS ==================== */}
        {activeTab === 'admissions' && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Step admission process */}
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Calendar className="h-4.5 w-4.5 text-indigo-500" />
                    Step-by-Step Admission Process
                  </h4>
                </div>

                <div className="space-y-4 relative pl-4 border-l border-slate-200 ml-2">
                  {college.admissionProcess.map((step, idx) => (
                    <div key={idx} className="relative space-y-1" id={`admission-step-${step.stepNo}`}>
                      {/* Timeline dot */}
                      <span className="absolute -left-6.5 top-0.5 h-4 w-4 rounded-full bg-indigo-600 border-2 border-white flex items-center justify-center text-[8px] font-black text-white">
                        {step.stepNo}
                      </span>
                      <h5 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-tight pl-2">{step.title}</h5>
                      <p className="text-2xs text-slate-500 leading-normal pl-2 font-medium">{step.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cutoffs and Scholarships details */}
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Award className="h-4.5 w-4.5 text-indigo-500" />
                    Entrance Cutoffs Trends
                  </h4>
                </div>

                <div className="border border-slate-150 rounded-2xl overflow-hidden bg-slate-50/15">
                  <table className="w-full text-left border-collapse text-2xs font-semibold">
                    <thead>
                      <tr className="bg-slate-50 text-slate-400 text-3xs font-extrabold uppercase border-b border-slate-150">
                        <th className="px-4 py-3">Academic Year</th>
                        <th className="px-4 py-3">Target Exam</th>
                        <th className="px-4 py-3 text-right">Closing Cutoff</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150 text-slate-700">
                      {college.cutoffs.map((co, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/30">
                          <td className="px-4 py-3 font-extrabold text-slate-950">{co.year}</td>
                          <td className="px-4 py-3">{co.exam}</td>
                          <td className="px-4 py-3 text-right font-black text-indigo-600">{co.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Institutional Scholarships details */}
                <div className="space-y-4">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">In-House Institutional Waivers</span>
                  
                  {college.scholarshipsDetail.length > 0 ? (
                    <div className="space-y-3">
                      {college.scholarshipsDetail.map((schol, i) => (
                        <div key={i} className="p-4 border border-indigo-100 bg-indigo-50/10 rounded-2xl space-y-1.5">
                          <h5 className="font-extrabold text-2xs text-indigo-950">{schol.name}</h5>
                          <p className="text-3xs text-emerald-600 font-extrabold leading-none">Value: {schol.benefit}</p>
                          <p className="text-3xs text-slate-500 leading-snug font-medium">Criteria: {schol.eligibility}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-3xs text-slate-400 font-medium italic">No direct custom college scholarships offered. Please explore the main Scholarships Matchmaker tab for government schemes.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB: VIRTUAL CAMPUS TOUR ==================== */}
        {activeTab === 'virtual_tour' && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight flex items-center gap-2">
                <Compass className="h-5 w-5 text-indigo-600 animate-spin-slow" />
                Self-Guided Interactive Virtual Campus Tour
              </h3>
              <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider mt-1">Explore iconic stations on campus and discover secret insider fun facts</p>
            </div>

            {/* Main Interactive Station Viewer */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Station List Sidebar */}
              <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 border-r border-transparent lg:border-slate-100 pr-0 lg:pr-4 no-scrollbar">
                {tour.stations.map((st, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStationIndex(idx)}
                    id={`tour-station-btn-${idx}`}
                    className={`flex-1 lg:flex-none text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 shrink-0 ${
                      activeStationIndex === idx
                        ? 'bg-indigo-600 border-indigo-700 text-white shadow-md'
                        : 'bg-slate-50 border-slate-200/60 hover:bg-slate-100/50 text-slate-700'
                    }`}
                  >
                    <span className="text-xl shrink-0">{st.image}</span>
                    <div className="hidden sm:block leading-tight">
                      <span className="text-[10px] font-black uppercase opacity-65 block">Station 0{idx+1}</span>
                      <span className="text-2xs font-extrabold tracking-tight">{st.name}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Central Panoramic Station View */}
              <div className="lg:col-span-8 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between min-h-[300px] relative overflow-hidden shadow-md">
                {/* Background grid details */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-15" />

                {/* Top Station Indicator */}
                <div className="relative z-10 flex justify-between items-center">
                  <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-md">
                    📍 Campus Location 0{activeStationIndex + 1}
                  </span>
                  
                  {/* Mock Compass Compass */}
                  <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-[9px] font-mono tracking-tight text-indigo-300">
                    <Compass className="h-3 w-3 animate-pulse" />
                    <span>N 19.1334° W 72.9152°</span>
                  </div>
                </div>

                {/* Central Illustration Station Graphic */}
                <div className="relative z-10 text-center py-8 space-y-3">
                  <div className="h-20 w-20 rounded-full bg-indigo-500/10 border border-indigo-400/30 mx-auto flex items-center justify-center text-5xl shadow-lg shadow-indigo-500/5 animate-pulse">
                    {activeStation.image}
                  </div>
                  <h4 className="text-sm sm:text-base font-black tracking-tight">{activeStation.name}</h4>
                  <p className="text-3xs sm:text-2xs text-slate-300 max-w-md mx-auto leading-relaxed">
                    {activeStation.description}
                  </p>
                </div>

                {/* Fact box and controls */}
                <div className="relative z-10 pt-4 border-t border-white/10 space-y-4">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 text-left">
                    <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest block mb-1">💡 Insider Campus Fun Fact</span>
                    <p className="text-3xs text-slate-300 font-medium leading-relaxed italic">
                      "{activeStation.funFact}"
                    </p>
                  </div>

                  {/* Nav controls */}
                  <div className="flex justify-between items-center">
                    <button
                      onClick={handlePrevStation}
                      id="btn-tour-prev"
                      className="px-3.5 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-3xs font-black uppercase transition-colors cursor-pointer"
                    >
                      ← Previous Section
                    </button>
                    <span className="text-3xs font-black text-slate-400 font-mono">0{activeStationIndex + 1} / 0{tour.stations.length}</span>
                    <button
                      onClick={handleNextStation}
                      id="btn-tour-next"
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-3xs font-black uppercase transition-colors shadow-3xs cursor-pointer"
                    >
                      Explore Next →
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* ==================== TAB: REVIEWS ==================== */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm sm:text-base tracking-tight">Verified Student Reviews</h3>
                <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider">Authentic feedback regarding curriculum, peer culture, and food</p>
              </div>

              {/* Star Rating Selectors */}
              <div className="flex flex-wrap gap-1.5">
                {[0, 5, 4].map((rating) => (
                  <button
                    key={rating}
                    onClick={() => setReviewRatingFilter(rating)}
                    id={`btn-review-filter-${rating}`}
                    className={`px-3 py-1.5 rounded-lg text-3xs font-black uppercase transition-all cursor-pointer ${
                      reviewRatingFilter === rating
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100/50'
                    }`}
                  >
                    {rating === 0 ? 'All Ratings' : `${rating} Stars ★`}
                  </button>
                ))}
              </div>
            </div>

            {/* Review Cards */}
            <div className="space-y-4">
              {filteredReviews.map((rev, idx) => (
                <div key={idx} className="p-5 border border-slate-150 rounded-2xl space-y-3 hover:shadow-2xs transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-extrabold text-xs sm:text-sm text-slate-950">{rev.author}</h4>
                      <p className="text-4xs text-slate-400 font-bold uppercase tracking-wider">{rev.tag}</p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="flex gap-0.5 text-xs text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} />
                        ))}
                      </div>
                      <span className="text-3xs text-slate-400 font-bold">{rev.date}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium italic">
                    "{rev.text}"
                  </p>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-4xs font-bold text-slate-400">
                    <span className="flex items-center gap-1 text-emerald-600">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Verified Student Profile
                    </span>
                    <button className="flex items-center gap-1 hover:text-indigo-600 transition-colors">
                      <ThumbsUp className="h-3 w-3" />
                      Helpful (12)
                    </button>
                  </div>
                </div>
              ))}

              {filteredReviews.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-xs font-semibold">
                  No reviews match your selected filter index.
                </div>
              )}
            </div>
          </div>
        )}

      </div>

      {/* 5. SIMILAR COLLEGES SEGMENT */}
      <div className="space-y-4">
        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
          <Layers className="h-4.5 w-4.5 text-indigo-500" />
          Similar Universities You Might Explore
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {similarColleges.slice(0, 3).map((sim) => (
            <div 
              key={sim.id}
              onClick={() => onSelectCollege(sim.id)}
              id={`similar-college-card-${sim.id}`}
              className="p-5 bg-white border border-slate-200 hover:border-indigo-400 rounded-2xl shadow-3xs cursor-pointer hover:shadow-sm transition-all group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded uppercase">
                    {sim.ranking}
                  </span>
                  <span className="text-[8px] font-black text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded uppercase">
                    {sim.ownership}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                    {sim.name}
                  </h4>
                  <p className="text-3xs text-slate-400 font-semibold flex items-center gap-1 leading-none">
                    <MapPin className="h-3 w-3 text-rose-500" />
                    {sim.location}
                  </p>
                </div>

                <p className="text-3xs text-slate-500 line-clamp-2 leading-relaxed">
                  {sim.description}
                </p>
              </div>

              <div className="flex justify-between items-center pt-3 mt-4 border-t border-slate-100 text-3xs font-extrabold text-slate-500 uppercase">
                <span>Fees: {formatAmount(sim.feesLPA, sim.feesUSD)}</span>
                <span className="text-indigo-600 group-hover:translate-x-0.5 transition-all">View Details →</span>
              </div>
            </div>
          ))}

          {similarColleges.length === 0 && (
            <div className="col-span-full text-center py-6 text-slate-400 text-xs font-semibold">
              No similar institutions found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
