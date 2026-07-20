import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Settings, 
  Sliders, 
  Users, 
  DollarSign, 
  CheckCircle, 
  Activity, 
  BellRing, 
  ShieldAlert, 
  RotateCcw, 
  Play, 
  Eye, 
  BookMarked,
  Sparkles,
  PieChart,
  BarChart4
} from 'lucide-react';
import { EntranceExam } from '../data/examsData';

interface AdminAnalyticsProps {
  // Exams configuration linkage
  exams: EntranceExam[];
  onToggleExamStatus: (id: string) => void;
  
  // Funding pool state
  scholarshipPoolMillions: number;
  setScholarshipPoolMillions: (pool: number) => void;

  // Mock server feed logs
  activityLogs: string[];
  onTriggerMockActivity: () => void;
}

export default function AdminAnalytics({
  exams,
  onToggleExamStatus,
  scholarshipPoolMillions,
  setScholarshipPoolMillions,
  activityLogs,
  onTriggerMockActivity
}: AdminAnalyticsProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'admin'>('analytics');
  const [hoveredDataPoint, setHoveredDataPoint] = useState<number | null>(null);
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  // Dynamic state simulation variables
  const [mentorshipRequests, setMentorshipRequests] = useState<number>(342);
  const [quizScoreAverage, setQuizScoreAverage] = useState<number>(84.5);
  const [autoSimulationRunning, setAutoSimulationRunning] = useState<boolean>(true);

  // Simulate background stream activity
  useEffect(() => {
    if (!autoSimulationRunning) return;

    const timer = setInterval(() => {
      onTriggerMockActivity();
      // subtle wiggle metrics
      setMentorshipRequests(prev => prev + (Math.random() > 0.6 ? 1 : 0));
      setQuizScoreAverage(prev => {
        const delta = (Math.random() - 0.5) * 0.4;
        return parseFloat(Math.min(100, Math.max(50, prev + delta)).toFixed(1));
      });
    }, 9000);

    return () => clearInterval(timer);
  }, [autoSimulationRunning, onTriggerMockActivity]);

  // Pure SVG Area Chart data: Student enrollment traffic over 6 months
  const monthlyEnrollment = [
    { month: 'Jan', PCM: 120, PCB: 90, Commerce: 140, Humanities: 80, Vocational: 60, total: 490 },
    { month: 'Feb', PCM: 150, PCB: 110, Commerce: 160, Humanities: 100, Vocational: 70, total: 600 },
    { month: 'Mar', PCM: 190, PCB: 140, Commerce: 210, Humanities: 130, Vocational: 90, total: 760 },
    { month: 'Apr', PCM: 250, PCB: 180, Commerce: 260, Humanities: 160, Vocational: 110, total: 960 },
    { month: 'May', PCM: 310, PCB: 230, Commerce: 320, Humanities: 210, Vocational: 140, total: 1210 },
    { month: 'Jun', PCM: 420, PCB: 310, Commerce: 400, Humanities: 280, Vocational: 190, total: 1600 }
  ];

  // Pure SVG Bar Chart data: Average wages across fields (LPA)
  const salaryROI = [
    { field: 'AI Engineering', entry: 8.5, mid: 18, senior: 45 },
    { field: 'Cardiologist', entry: 12, mid: 22, senior: 55 },
    { field: 'Corporate Lawyer', entry: 7, mid: 15, senior: 38 },
    { field: 'Investment Banker', entry: 9, mid: 20, senior: 48 },
    { field: 'UX Architect', entry: 6, mid: 12, senior: 28 },
    { field: 'Culinary Master', entry: 4.5, mid: 9.5, senior: 22 }
  ];

  // SVG dimensions configs for area chart
  const widthArea = 500;
  const heightArea = 180;
  const paddingArea = 30;

  // Transform coordinates for area drawing
  const pointsTotal = monthlyEnrollment.map((d, idx) => {
    const x = paddingArea + (idx * (widthArea - paddingArea * 2)) / (monthlyEnrollment.length - 1);
    const y = heightArea - paddingArea - (d.total * (heightArea - paddingArea * 2)) / 1800;
    return { x, y, val: d.total, month: d.month };
  });

  const areaPath = pointsTotal.reduce((path, p, idx) => {
    return path + `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`;
  }, '') + ` L ${pointsTotal[pointsTotal.length - 1].x} ${heightArea - paddingArea} L ${pointsTotal[0].x} ${heightArea - paddingArea} Z`;

  return (
    <div className="space-y-8 animate-fade-in" id="admin-analytics-root">
      {/* 1. COMPREHENSIVE METRICS BENTO */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="analytics-bento-grid">
        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Total Student Accounts</span>
            <span className="text-xl font-black text-slate-900 block">4,812 <span className="text-emerald-500 text-xs font-bold">+18%</span></span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Scholarship Fund Pool</span>
            <span className="text-xl font-black text-slate-900 block">${scholarshipPoolMillions}M <span className="text-slate-400 text-3xs font-medium">USD</span></span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Diagnostic Quiz Avg</span>
            <span className="text-xl font-black text-slate-900 block">{quizScoreAverage}%</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-3xs flex items-center gap-4">
          <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Mentorship Requests</span>
            <span className="text-xl font-black text-slate-900 block">{mentorshipRequests} <span className="text-xs text-rose-500 font-extrabold">Active</span></span>
          </div>
        </div>
      </div>

      {/* Selector Subtabs */}
      <div className="flex border-b border-slate-200 gap-4" id="admin-tabs">
        <button
          onClick={() => setActiveTab('analytics')}
          id="admin-tab-btn-analytics"
          className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer ${
            activeTab === 'analytics'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <BarChart4 className="h-4.5 w-4.5" />
          <span>Student Interest Analytics</span>
        </button>
        <button
          onClick={() => setActiveTab('admin')}
          id="admin-tab-btn-control"
          className={`flex items-center gap-2 px-5 py-3 text-xs font-black uppercase tracking-wider border-b-2 -mb-px transition-all cursor-pointer ${
            activeTab === 'admin'
              ? 'border-indigo-600 text-indigo-700'
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Settings className="h-4.5 w-4.5" />
          <span>Admin Control Center</span>
        </button>
      </div>

      {/* ==================== TAB 1: ANALYTICS VISUALIZER ==================== */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="analytics-visualizer-container">
          
          {/* Chart 1: Area Chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight leading-none">
                  Monthly Student Registration
                </h4>
                <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider">
                  Aggregated enrollment data across all tracks (PCM, PCB, Comm, Arts)
                </p>
              </div>
              <span className="text-[10px] text-indigo-600 font-black bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase">
                Interactive
              </span>
            </div>

            {/* Area Chart Drawing */}
            <div className="relative pt-4 flex justify-center bg-slate-50/50 border border-slate-200/40 rounded-2xl p-4">
              <svg 
                className="w-full max-w-lg overflow-visible" 
                viewBox={`0 0 ${widthArea} ${heightArea}`}
                id="svg-area-chart"
              >
                {/* Horizontal grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((p, idx) => {
                  const y = paddingArea + p * (heightArea - paddingArea * 2);
                  const val = Math.round(1600 - p * 1600);
                  return (
                    <g key={idx}>
                      <line 
                        x1={paddingArea} 
                        y1={y} 
                        x2={widthArea - paddingArea} 
                        y2={y} 
                        stroke="#e2e8f0" 
                        strokeWidth="1" 
                        strokeDasharray="4 4" 
                      />
                      <text 
                        x={paddingArea - 5} 
                        y={y + 3} 
                        textAnchor="end" 
                        className="text-[9px] font-bold fill-slate-400"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Filled Area */}
                <path 
                  d={areaPath} 
                  fill="url(#indigoGrad)" 
                  opacity="0.2" 
                />

                {/* Path line */}
                <path 
                  d={areaPath.substring(0, areaPath.indexOf(' L ' + pointsTotal[pointsTotal.length - 1].x))} 
                  fill="none" 
                  stroke="#4f46e5" 
                  strokeWidth="3.5" 
                  strokeLinecap="round"
                />

                {/* Interaction Hotspots */}
                {pointsTotal.map((p, idx) => (
                  <g key={idx}>
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r={hoveredDataPoint === idx ? '6' : '4.5'} 
                      fill="#ffffff" 
                      stroke="#4f46e5" 
                      strokeWidth="3"
                      className="transition-all duration-150 cursor-pointer"
                      onMouseEnter={() => setHoveredDataPoint(idx)}
                      onMouseLeave={() => setHoveredDataPoint(null)}
                    />
                    <text 
                      x={p.x} 
                      y={heightArea - paddingArea + 14} 
                      textAnchor="middle" 
                      className="text-[10px] font-black fill-slate-500"
                    >
                      {p.month}
                    </text>
                  </g>
                ))}

                {/* Gradients */}
                <defs>
                  <linearGradient id="indigoGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Dynamic Overlay Tooltip */}
              {hoveredDataPoint !== null && (
                <div className="absolute top-4 right-4 bg-slate-900 text-white p-3.5 rounded-xl border border-slate-800 text-3xs font-extrabold shadow-lg animate-fade-in space-y-1">
                  <span className="text-indigo-400 uppercase tracking-widest block">Month: {monthlyEnrollment[hoveredDataPoint].month}</span>
                  <div className="grid grid-cols-2 gap-x-3 text-slate-300 font-semibold pt-1">
                    <span>Science (PCM):</span> <span className="text-white font-black">{monthlyEnrollment[hoveredDataPoint].PCM}</span>
                    <span>Science (PCB)::</span> <span className="text-white font-black">{monthlyEnrollment[hoveredDataPoint].PCB}</span>
                    <span>Commerce:</span> <span className="text-white font-black">{monthlyEnrollment[hoveredDataPoint].Commerce}</span>
                    <span>Humanities:</span> <span className="text-white font-black">{monthlyEnrollment[hoveredDataPoint].Humanities}</span>
                  </div>
                  <div className="border-t border-slate-800 pt-1 text-white flex justify-between gap-4 font-black">
                    <span>Total Traffic:</span> <span>{monthlyEnrollment[hoveredDataPoint].total}</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Chart 2: Custom Bar Chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h4 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight leading-none">
                  Expected Salaries ROI Curve
                </h4>
                <p className="text-3xs text-slate-400 font-semibold uppercase tracking-wider">
                  Comparing average annual wages (LPA) across premier modern positions
                </p>
              </div>
              <span className="text-[10px] text-indigo-600 font-black bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase">
                ROI Scale
              </span>
            </div>

            {/* Render Bar Charts */}
            <div className="space-y-3.5 pt-4" id="salary-roi-bars">
              {salaryROI.map((item, idx) => {
                const maxVal = 55; // Senior cardiolgist
                const entryWidth = `${(item.entry / maxVal) * 100}%`;
                const midWidth = `${((item.mid - item.entry) / maxVal) * 100}%`;
                const seniorWidth = `${((item.senior - item.mid) / maxVal) * 100}%`;

                return (
                  <div 
                    key={idx} 
                    className="space-y-1 cursor-pointer group"
                    onMouseEnter={() => setHoveredBarIndex(idx)}
                    onMouseLeave={() => setHoveredBarIndex(null)}
                    id={`roi-bar-row-${idx}`}
                  >
                    <div className="flex justify-between text-[11px] font-extrabold text-slate-800">
                      <span className="group-hover:text-indigo-600 transition-colors">{item.field}</span>
                      <span className="text-slate-400 text-3xs">Entry: ₹{item.entry}L &rarr; Senior: <span className="text-emerald-600 font-black">₹{item.senior}LPA</span></span>
                    </div>

                    {/* Tri-color Stacked Bar representing growth */}
                    <div className="h-3 w-full bg-slate-100 rounded-lg overflow-hidden flex relative">
                      {/* Entry segment */}
                      <div className="h-full bg-indigo-300 transition-all duration-300 group-hover:brightness-95" style={{ width: entryWidth }} />
                      {/* Mid segment */}
                      <div className="h-full bg-indigo-500 transition-all duration-300 group-hover:brightness-95" style={{ width: midWidth }} />
                      {/* Senior segment */}
                      <div className="h-full bg-emerald-500 transition-all duration-300 group-hover:brightness-95" style={{ width: seniorWidth }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Legends */}
            <div className="flex gap-4 justify-center text-[10px] font-extrabold text-slate-500 pt-3 border-t border-slate-100">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-indigo-300" /> Entry (0-2 Yrs)</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-indigo-500" /> Mid (3-7 Yrs)</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded bg-emerald-500" /> Senior (8+ Yrs)</span>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: ADMIN CONTROLS ==================== */}
      {activeTab === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="admin-controls-container">
          
          {/* Slider & Status Controls */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h4 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight flex items-center gap-2">
                <Sliders className="h-4.5 w-4.5 text-indigo-600" />
                Global Simulation Parameters
              </h4>
              <p className="text-3xs text-slate-400 font-medium">Control dynamic parameters that instantly re-filter student-facing widgets.</p>
            </div>

            {/* Slider 1: Scholarship Pool */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Total CSR Scholarship Funding Pool</span>
                <span className="text-indigo-600 font-extrabold">${scholarshipPoolMillions} Million USD</span>
              </div>
              <input
                id="admin-scholarship-pool-slider"
                type="range"
                min={1}
                max={15}
                step={0.5}
                value={scholarshipPoolMillions}
                onChange={(e) => setScholarshipPoolMillions(parseFloat(e.target.value))}
                className="w-full accent-indigo-600 bg-slate-100 rounded-lg appearance-none h-1.5 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400 block font-medium">Adjusting this slider updates funding figures on matching cards.</span>
            </div>

            {/* Toggle 1: Exam Statuses */}
            <div className="space-y-3 pt-2">
              <span className="text-3xs font-black text-slate-400 uppercase tracking-widest block">Exam Registration Gates</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="admin-exams-toggles">
                {exams.map((exam) => (
                  <div 
                    key={exam.id} 
                    className="p-3.5 border border-slate-200/80 rounded-xl flex items-center justify-between hover:bg-slate-50/40"
                  >
                    <div>
                      <h5 className="font-extrabold text-2xs text-slate-900 leading-none">{exam.name}</h5>
                      <span className={`text-[9px] font-bold ${exam.registrationStatus === 'Open' ? 'text-emerald-600' : 'text-rose-600'}`}>
                        Gate: {exam.registrationStatus}
                      </span>
                    </div>

                    {/* Standard iOS styled switch */}
                    <button
                      id={`btn-toggle-status-${exam.id}`}
                      onClick={() => onToggleExamStatus(exam.id)}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        exam.registrationStatus === 'Open' ? 'bg-indigo-600' : 'bg-slate-200'
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                          exam.registrationStatus === 'Open' ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Simulated Activity Stream Log */}
          <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between" id="admin-terminal">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs sm:text-sm tracking-tight flex items-center gap-1.5">
                    <Activity className="h-4.5 w-4.5 text-indigo-400" />
                    Simulated Platform Ingestion Feed
                  </h4>
                  <span className="text-[9px] text-slate-400 uppercase font-black">Antigravity AI Agent Telemetry</span>
                </div>
                
                {/* Simulation toggle button */}
                <button
                  id="btn-toggle-auto-sim"
                  onClick={() => setAutoSimulationRunning(!autoSimulationRunning)}
                  className={`px-2.5 py-1 rounded text-4xs font-black uppercase tracking-wider border cursor-pointer transition-all ${
                    autoSimulationRunning
                      ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/15'
                      : 'border-slate-700 text-slate-400 bg-slate-800'
                  }`}
                >
                  {autoSimulationRunning ? 'Auto: ON' : 'Auto: OFF'}
                </button>
              </div>

              {/* Terminal Code lines */}
              <div 
                className="font-mono text-3xs text-slate-300 leading-relaxed max-h-[220px] overflow-y-auto space-y-1.5 bg-slate-950 p-4 rounded-xl border border-slate-800/80 pr-1"
                id="terminal-stdout"
              >
                {activityLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-1.5 items-start">
                    <span className="text-indigo-400 select-none">&gt;</span>
                    <p className="flex-1 text-slate-200">{log}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Trigger simulation event */}
            <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-4xs text-slate-400 font-medium">Auto-populates telemetry logs every 9s.</span>
              <button
                onClick={onTriggerMockActivity}
                id="btn-admin-manual-trigger"
                className="inline-flex items-center gap-1 px-3.5 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl text-3xs font-black cursor-pointer shadow-3xs"
              >
                <Play className="h-3 w-3" />
                <span>Simulate Interaction</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
