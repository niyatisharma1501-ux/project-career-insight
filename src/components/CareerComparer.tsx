import React, { useState } from 'react';
import { careers } from '../data/careersData';
import { streams } from '../data/streamsData';
import { Career } from '../types';
import { formatSalary, convertLpaToNum } from '../lib/salaryUtils';
import { getCareerComparisonDetails, CareerComparisonDetails } from '../lib/careerComparisonUtils';
import { motion, AnimatePresence } from 'motion/react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';
import { 
  X, 
  Clock, 
  TrendingUp, 
  Award, 
  Building2, 
  HelpCircle,
  Briefcase,
  ArrowRight,
  ShieldAlert,
  Coins,
  Brain,
  GraduationCap,
  Zap,
  ShieldCheck,
  FileText,
  MapPin,
  Flame,
  Scale,
  Globe2,
  Lightbulb,
  Info,
  Layers,
  Sparkles
} from 'lucide-react';

interface CareerComparerProps {
  currency: 'INR' | 'USD';
  onViewCareer: (careerId: string) => void;
}

export default function CareerComparer({ currency, onViewCareer }: CareerComparerProps) {
  // Pre-select Software Engineer and Medical Doctor for an instantly rich comparison experience
  const [slot1, setSlot1] = useState<string>('software_engineer');
  const [slot2, setSlot2] = useState<string>('medical_doctor');
  const [slot3, setSlot3] = useState<string>(''); // Optional 3rd comparison slot

  // Active sub-tab for the interactive comparison charts
  const [activeChartTab, setActiveChartTab] = useState<'salary' | 'attributes'>('salary');

  const getStreamName = (streamId: string) => {
    const stream = streams.find(s => s.id === streamId);
    return stream ? stream.name : 'General';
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

  const c1 = careers.find(c => c.id === slot1);
  const c2 = careers.find(c => c.id === slot2);
  const c3 = slot3 ? careers.find(c => c.id === slot3) : undefined;

  const selectedCareers = [c1, c2, c3].filter((c): c is Career => !!c);

  // Available options for each dropdown (excluding careers currently selected in other slots)
  const getOptionsForSlot = (currentSlotId: string) => {
    const selectedElsewhere = [slot1, slot2, slot3].filter(id => id !== currentSlotId && id !== '');
    return careers.filter(c => !selectedElsewhere.includes(c.id));
  };

  // Get enriched details for each selected career
  const c1Details = c1 ? getCareerComparisonDetails(c1) : null;
  const c2Details = c2 ? getCareerComparisonDetails(c2) : null;
  const c3Details = c3 ? getCareerComparisonDetails(c3) : null;

  // Compile Recharts Data: Salary Trajectory
  const salaryChartData = selectedCareers.map(c => {
    return {
      name: c.title,
      'Starting (Entry)': currency === 'INR' ? c.salaryInsights.entry : c.salaryInsights.entry * 10000,
      'Mid-Career': currency === 'INR' ? c.salaryInsights.mid : c.salaryInsights.mid * 10000,
      'Senior Potential': currency === 'INR' ? c.salaryInsights.senior : c.salaryInsights.senior * 10000,
    };
  });

  // Compile Recharts Data: Core Attributes Radar Profile
  const attributeChartData = [
    {
      attribute: 'Future Growth',
      ...(c1 ? { [c1.title]: c1Details?.futureGrowthScore } : {}),
      ...(c2 ? { [c2.title]: c2Details?.futureGrowthScore } : {}),
      ...(c3 ? { [c3.title]: c3Details?.futureGrowthScore } : {}),
    },
    {
      attribute: 'AI Safety',
      ...(c1 ? { [c1.title]: 100 - (c1Details?.aiRiskScore ?? 0) } : {}),
      ...(c2 ? { [c2.title]: 100 - (c2Details?.aiRiskScore ?? 0) } : {}),
      ...(c3 ? { [c3.title]: 100 - (c3Details?.aiRiskScore ?? 0) } : {}),
    },
    {
      attribute: 'Academic Rigor',
      ...(c1 ? { [c1.title]: (c1Details?.difficultyScore ?? 0) * 10 } : {}),
      ...(c2 ? { [c2.title]: (c2Details?.difficultyScore ?? 0) * 10 } : {}),
      ...(c3 ? { [c3.title]: (c3Details?.difficultyScore ?? 0) * 10 } : {}),
    },
    {
      attribute: 'Work-Life Balance',
      ...(c1 ? { [c1.title]: (c1Details?.wlbScore ?? 0) * 10 } : {}),
      ...(c2 ? { [c2.title]: (c2Details?.wlbScore ?? 0) * 10 } : {}),
      ...(c3 ? { [c3.title]: (c3Details?.wlbScore ?? 0) * 10 } : {}),
    },
    {
      attribute: 'Stress Resilience',
      ...(c1 ? { [c1.title]: (11 - (c1Details?.stressScore ?? 0)) * 10 } : {}),
      ...(c2 ? { [c2.title]: (11 - (c2Details?.stressScore ?? 0)) * 10 } : {}),
      ...(c3 ? { [c3.title]: (11 - (c3Details?.stressScore ?? 0)) * 10 } : {}),
    },
    {
      attribute: 'Remote Work friendliness',
      ...(c1 ? { [c1.title]: (c1Details?.remoteScore ?? 0) * 10 } : {}),
      ...(c2 ? { [c2.title]: (c2Details?.remoteScore ?? 0) * 10 } : {}),
      ...(c3 ? { [c3.title]: (c3Details?.remoteScore ?? 0) * 10 } : {}),
    },
    {
      attribute: 'Entrepreneurship',
      ...(c1 ? { [c1.title]: (c1Details?.entrepreneurshipScore ?? 0) * 10 } : {}),
      ...(c2 ? { [c2.title]: (c2Details?.entrepreneurshipScore ?? 0) * 10 } : {}),
      ...(c3 ? { [c3.title]: (c3Details?.entrepreneurshipScore ?? 0) * 10 } : {}),
    }
  ];

  // Colors mapping for charts
  const careerColors = ['#4f46e5', '#10b981', '#f59e0b']; // Indigo, Emerald, Amber

  const customTooltipFormatter = (value: any) => {
    if (typeof value === 'number') {
      if (currency === 'INR') {
        return [`₹${value.toFixed(1)} LPA`, 'Salary'];
      } else {
        return [new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value) + ' /yr', 'Salary'];
      }
    }
    return [value, 'Value'];
  };

  return (
    <div className="space-y-10 py-4" id="career-comparer-container">
      
      {/* Dynamic Header */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px)] bg-[size:4rem] opacity-20" />
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-[10px] font-black text-indigo-300 uppercase tracking-widest">
            <Layers className="h-3.5 w-3.5 text-indigo-400" />
            <span>Interactive Assessment Matrix</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Side-by-Side Career Comparer
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl font-semibold leading-relaxed">
            Select any two or three professions to align their financial trajectories, safety scores, remote parameters, and structural stress indices side-by-side using high-fidelity visualization systems.
          </p>
        </div>
      </div>

      {/* SWAPPER & SELECTORS HUB */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-3xs space-y-4" id="comparer-selector-grid">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <Zap className="h-4 w-4 text-indigo-500" />
            Comparison Configurator
          </h3>
          <span className="text-[10px] font-bold text-slate-400">
            Comparing {selectedCareers.length} Careers
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* SLOT 1 */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Career Profile A</label>
            <select
              id="compare-slot-1"
              value={slot1}
              onChange={(e) => setSlot1(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-250 bg-slate-50/50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold cursor-pointer"
            >
              {getOptionsForSlot(slot1).map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* SLOT 2 */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Career Profile B</label>
            <select
              id="compare-slot-2"
              value={slot2}
              onChange={(e) => setSlot2(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-250 bg-slate-50/50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold cursor-pointer"
            >
              {getOptionsForSlot(slot2).map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {/* SLOT 3 (OPTIONAL) */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">Career Profile C (Optional)</label>
              {slot3 && (
                <button 
                  onClick={() => setSlot3('')}
                  className="text-[9px] font-black text-rose-500 hover:underline flex items-center gap-0.5 cursor-pointer"
                >
                  <X className="h-2.5 w-2.5" /> Remove Slot
                </button>
              )}
            </div>
            <select
              id="compare-slot-3"
              value={slot3}
              onChange={(e) => setSlot3(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-250 bg-slate-50/50 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 font-bold cursor-pointer"
            >
              <option value="">-- Add Third Career --</option>
              {getOptionsForSlot(slot3).map(c => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* CORE INTERACTIVE VISUAL CHARTS MODULE */}
      <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-6 shadow-3xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
              Dynamic Predictive Graphs
            </h3>
            <p className="text-[10px] text-slate-400 font-semibold">Toggled comparative metrics mapped directly to market indices</p>
          </div>

          {/* TAB CHANGER */}
          <div className="flex bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setActiveChartTab('salary')}
              className={`px-4 py-1.5 rounded-lg text-3xs font-black uppercase transition-all cursor-pointer ${
                activeChartTab === 'salary' 
                  ? 'bg-white text-indigo-900 shadow-3xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Salary Trajectories
            </button>
            <button
              onClick={() => setActiveChartTab('attributes')}
              className={`px-4 py-1.5 rounded-lg text-3xs font-black uppercase transition-all cursor-pointer ${
                activeChartTab === 'attributes' 
                  ? 'bg-white text-indigo-900 shadow-3xs' 
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Lifestyle & Rigors Radar
            </button>
          </div>
        </div>

        {/* CHART PORTAL DISPLAY */}
        <div className="h-80 sm:h-96 w-full" id="career-recharts-portal">
          <ResponsiveContainer width="100%" height="100%">
            {activeChartTab === 'salary' ? (
              <BarChart
                data={salaryChartData}
                margin={{ top: 20, right: 30, left: 10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} fontWeight={700} />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={10} 
                  fontWeight={600} 
                  tickFormatter={(val) => currency === 'INR' ? `₹${val}L` : `$${val / 1000}k`}
                />
                <Tooltip 
                  formatter={customTooltipFormatter}
                  contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px', fontWeight: 'bold' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 700 }} />
                <Bar dataKey="Starting (Entry)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Mid-Career" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Senior Potential" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={attributeChartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="attribute" stroke="#475569" fontSize={10} fontWeight={800} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#94a3b8" fontSize={9} />
                
                {c1 && (
                  <Radar
                    name={c1.title}
                    dataKey={c1.title}
                    stroke={careerColors[0]}
                    fill={careerColors[0]}
                    fillOpacity={0.15}
                  />
                )}
                {c2 && (
                  <Radar
                    name={c2.title}
                    dataKey={c2.title}
                    stroke={careerColors[1]}
                    fill={careerColors[1]}
                    fillOpacity={0.15}
                  />
                )}
                {c3 && (
                  <Radar
                    name={c3.title}
                    dataKey={c3.title}
                    stroke={careerColors[2]}
                    fill={careerColors[2]}
                    fillOpacity={0.15}
                  />
                )}
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 700 }} />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px' }} />
              </RadarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* DETAILED COMPARATIVE GRID MATRIX - THE 14 PRECISE CRITERIA */}
      <div className="space-y-6" id="comparative-bento-matrix">
        <div className="flex items-center gap-2 border-b border-slate-150 pb-2">
          <Layers className="h-5 w-5 text-indigo-600" />
          <h3 className="font-display text-lg font-black text-slate-900">Side-by-Side Multi-Parameter Bento</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          
          {/* MAP SLOTS DIRECTLY */}
          {selectedCareers.map((career, index) => {
            const details = index === 0 ? c1Details : index === 1 ? c2Details : c3Details;
            if (!details) return null;

            const accentColorClass = index === 0 ? 'border-indigo-200' : index === 1 ? 'border-emerald-250' : 'border-amber-250';
            const badgeColorClass = index === 0 ? 'bg-indigo-50 text-indigo-700' : index === 1 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700';

            return (
              <div
                key={career.id}
                className={`lg:col-span-4 bg-white border ${accentColorClass} rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-6 relative overflow-hidden`}
                id={`compare-column-card-${career.id}`}
              >
                {/* Visual Accent Top Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 ${index === 0 ? 'bg-indigo-600' : index === 1 ? 'bg-emerald-500' : 'bg-amber-500'}`} />

                {/* Card Title Header */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider ${getStreamThemeColor(career.streamId)}`}>
                      {getStreamName(career.streamId)}
                    </span>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${badgeColorClass}`}>
                      Profile {index === 0 ? 'A' : index === 1 ? 'B' : 'C'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                    {career.title}
                  </h3>
                  <p className="text-2xs text-slate-500 leading-relaxed font-medium">
                    {career.shortDescription}
                  </p>
                </div>

                {/* THE 14 COMPREHENSIVE CRITERIA PARAMETERS */}
                <div className="border-t border-slate-100 pt-5 space-y-5 text-xs">
                  
                  {/* 1. SALARY */}
                  <div className="space-y-1.5 p-3 bg-slate-50 rounded-xl border border-slate-200/40">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-wider">
                      <Coins className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>1. Salary Trajectory</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center pt-1">
                      <div className="bg-white border border-slate-150 p-1.5 rounded-lg">
                        <span className="text-[8px] text-slate-400 font-bold block uppercase">Entry</span>
                        <span className="text-[10px] font-black text-slate-800">{formatSalary(career.salaryInsights.entry, currency)}</span>
                      </div>
                      <div className="bg-white border border-slate-150 p-1.5 rounded-lg">
                        <span className="text-[8px] text-slate-400 font-bold block uppercase">Mid</span>
                        <span className="text-[10px] font-black text-indigo-600">{formatSalary(career.salaryInsights.mid, currency)}</span>
                      </div>
                      <div className="bg-white border border-slate-150 p-1.5 rounded-lg">
                        <span className="text-[8px] text-slate-400 font-bold block uppercase">Senior</span>
                        <span className="text-[10px] font-black text-emerald-600">{formatSalary(career.salaryInsights.senior, currency)}</span>
                      </div>
                    </div>
                  </div>

                  {/* 2. FUTURE GROWTH */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <TrendingUp className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>2. Future Growth Outlook</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.futureGrowth}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${details.futureGrowthScore}%` }} />
                    </div>
                  </div>

                  {/* 3. AI RISK */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Brain className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>3. AI Risk (Automation Threat)</span>
                    </div>
                    <span className="font-extrabold text-slate-850 block text-2xs leading-snug">{details.aiRisk}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div 
                        className={`h-full rounded-full ${details.aiRiskScore > 40 ? 'bg-rose-500' : details.aiRiskScore > 15 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${details.aiRiskScore}%` }} 
                      />
                    </div>
                  </div>

                  {/* 4. EDUCATION */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <GraduationCap className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>4. Recommended Education</span>
                    </div>
                    <p className="font-semibold text-slate-600 leading-relaxed text-2xs italic">
                      {details.education}
                    </p>
                  </div>

                  {/* 5. DIFFICULTY */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <ShieldAlert className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>5. Academic & Skill Difficulty</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.difficulty}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: `${details.difficultyScore * 10}%` }} />
                    </div>
                  </div>

                  {/* 6. YEARS REQUIRED */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Clock className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>6. Years Required (Post-12th)</span>
                    </div>
                    <span className="font-extrabold text-indigo-950 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md text-3xs">
                      {details.yearsRequired}
                    </span>
                  </div>

                  {/* 7. DEMAND */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Zap className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>7. Current Job Openings Demand</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.demand}</span>
                  </div>

                  {/* 8. TOP RECRUITERS */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Building2 className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>8. Top Hiring Recruiter Sectors</span>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {details.topRecruiters.map((rec, rIdx) => (
                        <span key={rIdx} className="text-4xs bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded font-bold">
                          {rec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 9. REMOTE OPPORTUNITIES */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Globe2 className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>9. Remote & Hybrid Opportunities</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.remoteOpportunities}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${details.remoteScore * 10}%` }} />
                    </div>
                  </div>

                  {/* 10. GOVERNMENT JOBS */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <ShieldCheck className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>10. Public Sector / Govt Openings</span>
                    </div>
                    <p className="font-semibold text-slate-600 text-2xs leading-snug">
                      {details.governmentJobs}
                    </p>
                  </div>

                  {/* 11. STRESS LEVEL */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Flame className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>11. Structural Workplace Stress</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.stressLevel}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div 
                        className={`h-full rounded-full ${details.stressScore > 7.5 ? 'bg-red-500' : details.stressScore > 5 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                        style={{ width: `${details.stressScore * 10}%` }} 
                      />
                    </div>
                  </div>

                  {/* 12. WORK-LIFE BALANCE */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Scale className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>12. Work-life Balance Rating</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.workLifeBalance}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${details.wlbScore * 10}%` }} />
                    </div>
                  </div>

                  {/* 13. COUNTRIES HIRING */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <MapPin className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>13. Premium Global Hiring Hubs</span>
                    </div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {details.countriesHiring.map((country, cIdx) => (
                        <span key={cIdx} className="text-4xs bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-0.5 rounded-full font-bold">
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 14. ENTREPRENEURSHIP POTENTIAL */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                      <Lightbulb className="h-3.5 w-3.5 text-indigo-500 shrink-0" />
                      <span>14. Startup & Self-employment Potential</span>
                    </div>
                    <span className="font-extrabold text-slate-800 block text-2xs">{details.entrepreneurship}</span>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mt-1">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: `${details.entrepreneurshipScore * 10}%` }} />
                    </div>
                  </div>

                </div>

                {/* Bottom Redirection Panel to full details */}
                <button
                  id={`compare-btn-pathway-${career.id}`}
                  onClick={() => onViewCareer(career.id)}
                  className="w-full mt-6 bg-slate-50 hover:bg-indigo-600 border border-slate-200 hover:border-indigo-700 text-slate-700 hover:text-white font-black text-xs py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>Explore Complete Roadmap</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}

        </div>
      </div>

    </div>
  );
}
