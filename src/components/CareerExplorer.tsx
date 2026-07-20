import React, { useState, useEffect, useMemo } from 'react';
import { careers } from '../data/careersData';
import { streams } from '../data/streamsData';
import { Career } from '../types';
import { getDetailedCareerInfo } from '../data/careerDetailsData';
import { formatSalary } from '../lib/salaryUtils';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  CheckCircle, 
  ArrowUpRight, 
  X, 
  Building2, 
  TrendingUp, 
  Calendar, 
  ChevronRight, 
  Sparkles,
  DollarSign,
  Heart,
  Award,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CareerExplorerProps {
  currency: 'INR' | 'USD';
  onViewCareer: (careerId: string) => void;
}

type SortOption = 'salary_desc' | 'salary_asc' | 'alphabetical' | 'default';

export default function CareerExplorer({ currency, onViewCareer }: CareerExplorerProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [streamFilter, setStreamFilter] = useState<string>('all');
  const [demandFilter, setDemandFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  // Handle stream details lookups
  const getStreamName = (streamId: string) => {
    const stream = streams.find(s => s.id === streamId);
    return stream ? stream.name : 'Unknown';
  };

  const getStreamThemeColor = (streamId: string) => {
    switch (streamId) {
      case 'science_pcm': return 'text-sky-600 bg-sky-50 border-sky-100';
      case 'science_pcb': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'commerce': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'humanities': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
      case 'vocational': return 'text-pink-600 bg-pink-50 border-pink-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  // Filter and Sort Career List
  const processedCareers = useMemo(() => {
    let result = [...careers];

    // Search Term Filtering
    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      result = result.filter(c => 
        c.title.toLowerCase().includes(query) ||
        c.shortDescription.toLowerCase().includes(query) ||
        c.longDescription.toLowerCase().includes(query) ||
        c.keySkills.some(skill => skill.toLowerCase().includes(query)) ||
        getStreamName(c.streamId).toLowerCase().includes(query)
      );
    }

    // Stream Filter
    if (streamFilter !== 'all') {
      result = result.filter(c => c.streamId === streamFilter);
    }

    // Demand Filter
    if (demandFilter !== 'all') {
      result = result.filter(c => c.demandLevel === demandFilter);
    }

    // Sorting
    if (sortBy === 'salary_desc') {
      result.sort((a, b) => b.salaryInsights.senior - a.salaryInsights.senior);
    } else if (sortBy === 'salary_asc') {
      result.sort((a, b) => a.salaryInsights.entry - b.salaryInsights.entry);
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [searchTerm, streamFilter, demandFilter, sortBy]);

  // Determine global max salary to scale salary progress bars relative to the top earning career
  const maxSeniorSalary = useMemo(() => {
    return Math.max(...careers.map(c => c.salaryInsights.senior));
  }, []);

  const getWorkLifeBalanceBadgeColor = (wlb: 'Excellent' | 'Good' | 'Average' | 'Challenging') => {
    switch (wlb) {
      case 'Excellent': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Good': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Average': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Challenging': return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-8 py-4" id="career-explorer-container">
      {/* Page Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          Explore Post-10th Careers
        </h1>
        <p className="text-base text-slate-600 sm:text-lg">
          Search and compare our researched catalog of premium professional paths. Discover required educations, real salaries, skills, and exact step-by-step roadmaps.
        </p>
      </div>

      {/* Search and Filters Bento Grid */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-4" id="career-filter-panel">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
          {/* Search Box */}
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              id="search-careers-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search roles (e.g. 'Software', 'Medicine', 'Creative', 'Finance')..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 bg-slate-50/55 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-sm"
              >
                Clear
              </button>
            )}
          </div>

          {/* Stream Dropdown */}
          <div className="md:col-span-3">
            <select
              id="filter-stream-select"
              value={streamFilter}
              onChange={(e) => setStreamFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-slate-50/55 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="all">All Academic Streams</option>
              {streams.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Demand Dropdown */}
          <div className="md:col-span-2">
            <select
              id="filter-demand-select"
              value={demandFilter}
              onChange={(e) => setDemandFilter(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-slate-50/55 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="all">All Demand Levels</option>
              <option value="Very High">Very High Demand</option>
              <option value="High">High Demand</option>
              <option value="Moderate">Moderate Demand</option>
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-2">
            <select
              id="sort-careers-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 bg-slate-50/55 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="default">Sort by: Relevance</option>
              <option value="salary_desc">High Salary (Senior)</option>
              <option value="salary_asc">Entry Level Budget</option>
              <option value="alphabetical">Alphabetical A-Z</option>
            </select>
          </div>
        </div>

        {/* Dynamic Filters State indicators */}
        {(streamFilter !== 'all' || demandFilter !== 'all' || searchTerm !== '' || sortBy !== 'default') && (
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs text-slate-500" id="filter-pill-indicators">
            <span>Active Filters:</span>
            {streamFilter !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-semibold">
                Stream: {getStreamName(streamFilter)}
                <X onClick={() => setStreamFilter('all')} className="h-3 w-3 cursor-pointer" />
              </span>
            )}
            {demandFilter !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-semibold">
                Demand: {demandFilter}
                <X onClick={() => setDemandFilter('all')} className="h-3 w-3 cursor-pointer" />
              </span>
            )}
            {searchTerm !== '' && (
              <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-semibold">
                Keyword: "{searchTerm}"
                <X onClick={() => setSearchTerm('')} className="h-3 w-3 cursor-pointer" />
              </span>
            )}
            {sortBy !== 'default' && (
              <span className="inline-flex items-center gap-1 bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-semibold">
                Sorting applied
                <X onClick={() => setSortBy('default')} className="h-3 w-3 cursor-pointer" />
              </span>
            )}
            <button 
              onClick={() => {
                setSearchTerm('');
                setStreamFilter('all');
                setDemandFilter('all');
                setSortBy('default');
              }}
              className="ml-auto text-indigo-600 hover:text-indigo-800 hover:underline font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>

      {/* Careers Catalog Count & Grid */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
            Showing {processedCareers.length} matching career options
          </p>
        </div>

        {processedCareers.length === 0 ? (
          <div className="text-center bg-white border border-slate-150 rounded-3xl p-12 space-y-3" id="no-careers-found">
            <h3 className="font-display text-lg font-bold text-slate-800">No Career Pathways Found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              We couldn't find any professions matching your search parameters. Try clearing some filters or searching for keywords like "developer", "finance", "doctor", or "VFX".
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setStreamFilter('all');
                setDemandFilter('all');
                setSortBy('default');
              }}
              className="mt-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="careers-grid">
            {processedCareers.map((career) => {
              const streamTheme = getStreamThemeColor(career.streamId);
              const streamName = getStreamName(career.streamId);
              const startingSalary = formatSalary(career.salaryInsights.entry, currency);
              const seniorSalary = formatSalary(career.salaryInsights.senior, currency);
              const extraDetails = getDetailedCareerInfo(career.id, career.streamId, career.title);

              return (
                <div
                  key={career.id}
                  id={`career-card-catalog-${career.id}`}
                  onClick={() => onViewCareer(career.id)}
                  className="group cursor-pointer bg-white p-5 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition-all duration-300 relative flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    {/* Header: Stream indicator & demand */}
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-3xs font-semibold ${streamTheme}`}>
                        {streamName}
                      </span>
                      <span className="inline-flex items-center text-3xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        {career.demandLevel} Demand
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-slate-900 text-sm group-hover:text-indigo-700 transition-colors line-clamp-1">
                      {career.title}
                    </h3>

                    {/* Short description */}
                    <p className="text-2xs text-slate-500 leading-relaxed line-clamp-2 font-medium">
                      {career.shortDescription}
                    </p>

                    {/* Duration Badge */}
                    <div className="flex items-center gap-1 text-3xs text-slate-450 font-semibold pt-0.5">
                      <Clock className="h-3 w-3 text-slate-400 shrink-0" />
                      <span>{career.durationYears}</span>
                    </div>
                  </div>

                  {/* Pricing/Salaries info */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-3.5">
                    <div>
                      <span className="text-3xs text-slate-400 block font-medium uppercase tracking-wider">Salary Potential</span>
                      <span className="text-xs font-black text-indigo-600 sm:text-sm">
                        {startingSalary} - {seniorSalary}
                      </span>
                    </div>
                    <div className="text-3xs font-bold text-indigo-600 group-hover:text-indigo-800 flex items-center gap-1 transition-all">
                      <span>View Roadmap</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
