import React, { useState } from 'react';
import { Career } from '../types';
import { getDetailedCareerInfo } from '../data/careerDetailsData';
import { getSpecializationInfo } from '../data/careerSpecializationsData';
import { formatSalary } from '../lib/salaryUtils';
import { getInteractiveRoadmap } from '../lib/interactiveRoadmapData';
import { 
  ArrowLeft, 
  Clock, 
  Award, 
  Building2, 
  CheckCircle, 
  Calendar, 
  Layers, 
  BookOpen, 
  Globe, 
  Youtube, 
  FileText, 
  ExternalLink, 
  Download, 
  TrendingUp, 
  HeartHandshake, 
  ArrowUpRight,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  Brain,
  Zap,
  Play,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Check,
  Code,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CareerDetailsPageProps {
  career: Career;
  currency: 'INR' | 'USD';
  onBack: () => void;
  getStreamName: (streamId: string) => string;
  getStreamThemeColor: (streamId: string) => string;
}

export default function CareerDetailsPage({ 
  career, 
  currency, 
  onBack, 
  getStreamName, 
  getStreamThemeColor 
}: CareerDetailsPageProps) {
  const extraDetails = getDetailedCareerInfo(career.id, career.streamId, career.title);
  const specInfo = getSpecializationInfo(career.id, career.title, career.streamId);

  const roadmap = getInteractiveRoadmap(career.id, career.title, career.streamId);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    stages: true,
    skills: true,
    certs: false,
    books: false,
    courses: false,
    playlists: false,
    projects: false,
    interview: false,
    resume: false,
    internship: false
  });

  const toggleCompleted = (key: string) => {
    setCompletedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const totalCheckable = 
    roadmap.beginner.milestones.length +
    roadmap.intermediate.milestones.length +
    roadmap.advanced.milestones.length +
    roadmap.requiredSkills.length +
    roadmap.certifications.length +
    roadmap.books.length +
    roadmap.freeCourses.length +
    roadmap.paidCourses.length +
    roadmap.youtubePlaylists.length +
    roadmap.projects.length +
    roadmap.interviewPrep.length +
    roadmap.resumeTips.length +
    1;

  const completedCount = Object.keys(completedItems).filter(k => completedItems[k]).length;
  const progressPercent = Math.round((completedCount / totalCheckable) * 100);

  const renderStage = (key: 'beginner' | 'intermediate' | 'advanced', badgeColor: string, icon: React.ReactNode) => {
    const stage = roadmap[key];
    return (
      <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-150 space-y-4 hover:bg-white hover:border-indigo-300 hover:shadow-xs transition-all">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            {icon}
            <h4 className="font-display font-black text-sm text-slate-900">{stage.title}</h4>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${badgeColor}`}>
              {key} stage
            </span>
            <span className="text-[10px] text-slate-400 font-bold">⏱️ {stage.duration}</span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          {stage.description}
        </p>

        <div className="space-y-2">
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Key Milestones</span>
          <div className="space-y-2">
            {stage.milestones.map((milestone, idx) => {
              const itemKey = `milestone-${key}-${idx}`;
              const isDone = !!completedItems[itemKey];
              return (
                <div 
                  key={idx} 
                  onClick={() => toggleCompleted(itemKey)}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border transition-all cursor-pointer select-none ${isDone ? 'bg-indigo-50/40 border-indigo-200 text-slate-500' : 'bg-white border-slate-200 hover:border-indigo-400 text-slate-800'}`}
                >
                  <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                    {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                  <span className={`text-xs font-bold leading-normal ${isDone ? 'line-through text-slate-400 animate-fade-in' : ''}`}>
                    {milestone}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
          <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider self-center mr-1">Focus areas:</span>
          {stage.focusAreas.map((fa, idx) => (
            <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold px-2.5 py-0.5 rounded-md">
              🎯 {fa}
            </span>
          ))}
        </div>
      </div>
    );
  };
  
  // Calculate scaled widths for salary indicators
  const maxSeniorSalary = 75.0; // Benchmark senior cap in LPA (e.g. Quant analyst is 75)

  const getWorkLifeBalanceBadgeColor = (wlb: 'Excellent' | 'Good' | 'Average' | 'Challenging') => {
    switch (wlb) {
      case 'Excellent': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Good': return 'bg-teal-50 text-teal-700 border-teal-200';
      case 'Average': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Challenging': return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto py-2 animate-fade-in" id="career-details-page-root">
      {/* Dynamic Back Navigation Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <button
          onClick={onBack}
          id="career-details-back-btn"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-black text-slate-700 hover:text-indigo-600 hover:bg-slate-100 rounded-xl border border-slate-200 bg-white transition-all shadow-3xs cursor-pointer w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Career Listings</span>
        </button>
        
        <div className="flex items-center gap-1.5 text-3xs font-extrabold text-slate-400 uppercase tracking-widest bg-slate-100 border border-slate-200/60 px-2.5 py-1.5 rounded-md w-fit">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
          <span>Active Deep-Dive: <span className="text-slate-700 font-black">{career.title}</span></span>
        </div>
      </div>

      {/* Main Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: HERO INFORMATION CARD & DETAILED METADATA */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main Visual Stats Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-5 relative overflow-hidden" id="career-hero-status-box">
            <div className="absolute top-0 right-0 h-28 w-28 bg-indigo-50/40 rounded-bl-full -z-0" />
            
            <div className="space-y-3 relative z-10">
              <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${getStreamThemeColor(career.streamId)}`}>
                Stream: {getStreamName(career.streamId)}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-black text-slate-950 tracking-tight leading-none">
                {career.title}
              </h1>
              <p className="text-slate-500 text-xs sm:text-sm font-semibold italic">
                🎓 Required Edu: {career.requiredEducation}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 relative z-10">
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Demand Rating</span>
                <span className="text-xs font-black text-emerald-600 block mt-0.5">
                  🔥 {career.demandLevel}
                </span>
              </div>
              <div className="bg-slate-50 p-3 rounded-2xl border border-slate-150">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">Work Life</span>
                <span className={`text-xs font-black block mt-0.5 ${career.workLifeBalance === 'Excellent' || career.workLifeBalance === 'Good' ? 'text-indigo-600' : 'text-amber-600'}`}>
                  ⭐ {career.workLifeBalance}
                </span>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-5 rounded-2xl space-y-4 relative z-10" id="salary-breakdown-panel">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <h4 className="font-display font-black text-xs text-slate-200 tracking-wider uppercase">Salary Estimates (LPA)</h4>
                <TrendingUp className="h-4 w-4 text-indigo-400" />
              </div>

              <div className="space-y-3">
                {/* Entry Level */}
                <div className="space-y-1">
                  <div className="flex justify-between text-3xs font-semibold text-slate-400">
                    <span>Entry Level (0-2 Yrs)</span>
                    <span className="text-indigo-400 font-bold">
                      {formatSalary(career.salaryInsights.entry, currency)}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-indigo-500 rounded-full transition-all" 
                      style={{ width: `${(career.salaryInsights.entry / maxSeniorSalary) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Mid Level */}
                <div className="space-y-1">
                  <div className="flex justify-between text-3xs font-semibold text-slate-400">
                    <span>Mid Career (3-7 Yrs)</span>
                    <span className="text-amber-400 font-bold">
                      {formatSalary(career.salaryInsights.mid, currency)}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full transition-all" 
                      style={{ width: `${(career.salaryInsights.mid / maxSeniorSalary) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Senior Level */}
                <div className="space-y-1">
                  <div className="flex justify-between text-3xs font-semibold text-slate-400">
                    <span>Senior Professional (8+ Yrs)</span>
                    <span className="text-emerald-400 font-bold">
                      {formatSalary(career.salaryInsights.senior, currency)}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-400 rounded-full transition-all" 
                      style={{ width: `${(career.salaryInsights.senior / maxSeniorSalary) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="text-[9px] text-slate-400 leading-normal pt-1 text-center border-t border-slate-800/60 font-medium">
                Note: Standard package potential based on live market analysis. Actual salary varies by tech stacks, regions, and certifications.
              </p>
            </div>
          </div>

          {/* Core Competencies Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4" id="skills-box">
            <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Award className="h-4.5 w-4.5 text-indigo-500" />
              Required Competencies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {career.keySkills.map((skill, idx) => (
                <span 
                  key={idx}
                  className="bg-slate-50 border border-slate-200/80 text-[11px] font-bold text-slate-700 px-3 py-1 rounded-xl shadow-4xs"
                >
                  🛠️ {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Top Industrial Employers Box */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-3" id="employers-box">
            <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Building2 className="h-4.5 w-4.5 text-slate-400" />
              Top Industrial Employers
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {career.topEmployers.map((emp, idx) => (
                <span 
                  key={idx}
                  className="bg-indigo-50/50 border border-indigo-100/60 text-[10px] font-black text-indigo-800 px-3 py-1.5 rounded-xl"
                >
                  🏢 {emp}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: CORE NARRATIVE, ROADMAP STEPPER & RICH STUDY GUIDELINES */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Section A: Role Narrative Description */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4" id="role-narrative-section">
            <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest">
              Professional Role Description
            </h3>
            <div className="space-y-3">
              <p className="text-slate-900 font-bold text-sm leading-relaxed border-l-4 border-indigo-500 pl-4 py-0.5">
                {career.shortDescription}
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                {career.longDescription}
              </p>
            </div>
          </div>

          {/* Section A2: Subfields & Specializations */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6" id="specializations-section">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Award className="h-5 w-5 text-indigo-600" />
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Specializations & Career Sub-fields
              </h3>
            </div>
            
            <p className="text-xs text-slate-600 leading-relaxed font-semibold bg-indigo-50/40 p-3.5 rounded-2xl border border-indigo-100/40">
              {specInfo.intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {specInfo.subfields.map((sub, idx) => (
                <div key={idx} className="bg-slate-50/65 p-5 rounded-2xl border border-slate-150 flex flex-col justify-between hover:bg-white hover:border-indigo-400 hover:shadow-xs transition-all space-y-4">
                  <div className="space-y-2">
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md inline-block">
                      Core Specialization {idx + 1}
                    </span>
                    <h4 className="font-display font-black text-sm text-slate-900 leading-tight">{sub.name}</h4>
                    <p className="text-2xs text-slate-500 leading-normal font-medium">{sub.description}</p>
                  </div>
                  
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1">
                      {sub.skillsRequired.map((sk, sIdx) => (
                        <span key={sIdx} className="text-[9px] font-bold bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md">
                          ⭐ {sk}
                        </span>
                      ))}
                    </div>
                    <div className="flex justify-between items-center text-[10px] font-extrabold text-slate-400 uppercase tracking-wider pt-1">
                      <span>Salary Potential:</span>
                      <span className="text-indigo-600 font-black">{sub.demandSalary}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section A3: Defence Rank Hierarchy (Army vs Navy vs Air Force) */}
          {career.classification === 'defence' && specInfo.defenceStructure && (
            <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-md space-y-6" id="defence-hierarchy-section">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <ShieldCheck className="h-5.5 w-5.5 text-indigo-400" />
                <h3 className="font-display font-black text-base text-slate-100 tracking-tight">
                  Armed Forces Positions & Rank Structure
                </h3>
              </div>

              <p className="text-2xs text-slate-400 leading-normal font-medium">
                {specInfo.defenceStructure.description}
              </p>

              <div className="space-y-3">
                <h4 className="font-display font-bold text-xs text-indigo-400 uppercase tracking-widest">
                  Service Rank Parallelism (Equivalent Officer Ranks)
                </h4>
                <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/40">
                  <table className="w-full text-left border-collapse text-[11px] font-medium text-slate-300">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-black uppercase text-[9px] tracking-wider bg-slate-950/80">
                        <th className="py-2.5 px-3">Grade Tier</th>
                        <th className="py-2.5 px-3">Indian Army Positions</th>
                        <th className="py-2.5 px-3">Indian Navy Positions</th>
                        <th className="py-2.5 px-3">Indian Air Force Positions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850">
                      {specInfo.defenceStructure.armyRanks.map((rank, idx) => {
                        const navyRank = specInfo.defenceStructure?.navyRanks[idx] || 'N/A';
                        const airforceRank = specInfo.defenceStructure?.airforceRanks[idx] || 'N/A';
                        return (
                          <tr key={idx} className="hover:bg-slate-850/60 transition-colors">
                            <td className="py-2.5 px-3 font-bold text-indigo-400">Class {7 - idx > 0 ? `0${7 - idx}` : 'A'}</td>
                            <td className="py-2.5 px-3 font-black text-white">💂 {rank}</td>
                            <td className="py-2.5 px-3 text-slate-200">⚓ {navyRank}</td>
                            <td className="py-2.5 px-3 text-slate-200">✈️ {airforceRank}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-800">
                <h4 className="font-display font-bold text-xs text-indigo-400 uppercase tracking-widest">
                  Military Engineering Wings & Special Divisions
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {specInfo.defenceStructure.engineerCorps.map((corp, idx) => {
                    const [corpTitle, corpDesc] = corp.split(':');
                    return (
                      <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-850/80 space-y-1">
                        <span className="text-[10px] font-black text-white uppercase tracking-wider block">🛡️ {corpTitle}</span>
                        <p className="text-[10px] text-slate-400 leading-normal font-medium">{corpDesc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Section A4: Defence Entrance Exams Blueprint (NDA, CDS, AFCAT, SSC Tech) */}
          {career.classification === 'defence' && specInfo.defenceExams && (
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5" id="defence-exams-guide">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                <h3 className="font-display font-extrabold text-base text-slate-900">
                  Armed Forces Selection Exams & Gateways
                </h3>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                To serve as an officer or highly qualified engineer, you must clear competitive national defense exams. Here is the exact syllabus, scheme, and eligibility breakdown:
              </p>

              <div className="space-y-4">
                {specInfo.defenceExams.map((exam, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-200 bg-slate-50/30 space-y-4 hover:bg-white hover:border-indigo-400 hover:shadow-xs transition-all">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-slate-150 pb-2">
                      <div>
                        <span className="bg-amber-50 border border-amber-200 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md inline-block">
                          Defence Entrance Exam
                        </span>
                        <h4 className="font-display font-black text-sm text-slate-950 mt-1">{exam.name}</h4>
                      </div>
                      <div className="text-left sm:text-right">
                        <span className="text-[10px] font-bold text-slate-500 block">Body: {exam.conductedBy}</span>
                        <span className="text-[10px] font-bold text-indigo-600 block">Recurrence: {exam.frequency}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-2xs leading-relaxed font-medium text-slate-600">
                      <div className="space-y-1 bg-white p-3.5 rounded-xl border border-slate-150">
                        <span className="text-[10px] font-black text-slate-850 uppercase block mb-1">🎓 Age & Education Eligibility</span>
                        <p>{exam.eligibility}</p>
                      </div>
                      <div className="space-y-1 bg-white p-3.5 rounded-xl border border-slate-150">
                        <span className="text-[10px] font-black text-slate-850 uppercase block mb-1">📝 Syllabus & Exam Blueprints</span>
                        <p>{exam.detailedSyllabus}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section B: Interactive, Expandable Visual Roadmap Dashboards */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6" id="career-stepper-roadmap">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Calendar className="h-5 w-5 text-indigo-600 animate-pulse" />
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Interactive Career Roadmap & Resource Hub
              </h3>
            </div>

            <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
              Expandable Pathways & Mastery Milestones ({career.durationYears})
            </p>

            {/* Interactive Progress Tracking Dashboard */}
            <div className="bg-indigo-50/60 border border-indigo-150 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-4xs">
              <div className="space-y-1">
                <span className="text-[10px] text-indigo-800 font-black uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-indigo-600 animate-pulse" />
                  Your Milestone Accomplishment Tracker
                </span>
                <p className="text-xs text-slate-500 font-semibold">
                  Select and check off skills, projects, and books as you master them to visualise your learning progress!
                </p>
              </div>
              <div className="space-y-1.5 min-w-[200px] w-full md:w-auto shrink-0">
                <div className="flex justify-between items-center text-xs font-black text-slate-700">
                  <span>Pathway Progress</span>
                  <span className="text-indigo-600">{progressPercent}% ({completedCount}/{totalCheckable})</span>
                </div>
                <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden border border-slate-300 shadow-4xs">
                  <div 
                    className="h-full bg-indigo-600 rounded-full transition-all duration-300" 
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* EXPANDABLE GROUPS LIST */}
            <div className="space-y-4 pt-2">
              
              {/* 1. Career Stages (Beginner, Intermediate, Advanced) */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('stages')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">1. Milestone Roadmap Stages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-slate-200/80 text-slate-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Beginner ➔ Advanced</span>
                    {expandedSections.stages ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.stages && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-4"
                    >
                      {renderStage('beginner', 'bg-sky-50 text-sky-700 border border-sky-200', <Zap className="h-4 w-4 text-sky-500" />)}
                      {renderStage('intermediate', 'bg-amber-50 text-amber-700 border border-amber-200', <Brain className="h-4 w-4 text-amber-500" />)}
                      {renderStage('advanced', 'bg-emerald-50 text-emerald-700 border border-emerald-200', <Sparkles className="h-4 w-4 text-emerald-500" />)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. Required Skills */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('skills')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">2. Required Skills & Competencies</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-indigo-50 text-indigo-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Core Skills</span>
                    {expandedSections.skills ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.skills && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {roadmap.requiredSkills.map((sk, idx) => {
                          const itemKey = `skill-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-display font-black text-xs text-slate-900">{sk.name}</span>
                                  <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 rounded-md ${sk.level === 'Essential' ? 'bg-rose-50 text-rose-700 border border-rose-200' : sk.level === 'Core' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-amber-50 text-amber-700 border border-amber-200'}`}>
                                    {sk.level}
                                  </span>
                                </div>
                                <p className="text-[10px] text-slate-500 leading-normal font-semibold">{sk.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Certifications */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('certs')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">3. Industry Certifications</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-emerald-50 text-emerald-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Verify Capability</span>
                    {expandedSections.certs ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.certs && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="space-y-3">
                        {roadmap.certifications.map((cert, idx) => {
                          const itemKey = `cert-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex justify-between items-start gap-4 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <div className="flex items-start gap-3">
                                <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                  {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                </span>
                                <div className="space-y-1">
                                  <span className="font-display font-black text-xs text-slate-900 block">{cert.name}</span>
                                  <span className="text-3xs text-slate-400 font-bold">Provider: {cert.provider} | Validity: {cert.validity}</span>
                                  <p className="text-[10px] text-slate-500 leading-normal font-semibold">{cert.description}</p>
                                </div>
                              </div>
                              <span className="text-[9px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded-md uppercase tracking-wider h-fit shrink-0">Cert {idx+1}</span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 4. Books */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('books')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">4. Recommended Reading Books</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-amber-50 text-amber-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Literature</span>
                    {expandedSections.books ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.books && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {roadmap.books.map((book, idx) => {
                          const itemKey = `book-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-4 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-3 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                              <div className="space-y-1">
                                <span className="font-display font-black text-xs text-slate-800 block leading-tight">{book.title}</span>
                                <span className="text-3xs text-slate-400 font-bold block">by {book.author}</span>
                                <p className="text-[10px] text-slate-500 leading-normal font-semibold">{book.description}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 5. Free & Paid Courses */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('courses')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">5. Curated Free & Paid Courses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-sky-50 text-sky-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Curriculum Pathways</span>
                    {expandedSections.courses ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.courses && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-4"
                    >
                      {/* Free Courses */}
                      <div className="space-y-2">
                        <span className="text-[10px] text-emerald-600 font-black uppercase tracking-wider block">🎓 Recommended Free Courses</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {roadmap.freeCourses.map((course, idx) => {
                            const itemKey = `course-free-${idx}`;
                            const isDone = !!completedItems[itemKey];
                            return (
                              <div 
                                key={idx}
                                onClick={() => toggleCompleted(itemKey)}
                                className={`p-3.5 rounded-xl border cursor-pointer select-none transition-all flex justify-between items-center gap-3 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                    {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                  </span>
                                  <div className="space-y-0.5">
                                    <span className="font-display font-black text-xs text-slate-900 block">{course.title}</span>
                                    <span className="text-3xs text-slate-400 font-bold block">Provider: {course.provider}</span>
                                  </div>
                                </div>
                                <a 
                                  href={course.link} 
                                  target="_blank" 
                                  rel="noreferrer referrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 hover:text-indigo-800 shrink-0"
                                >
                                  <span>Go</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Paid Courses */}
                      <div className="space-y-2 pt-2 border-t border-slate-100">
                        <span className="text-[10px] text-indigo-600 font-black uppercase tracking-wider block">💎 Top-Tier Paid Courses</span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {roadmap.paidCourses.map((course, idx) => {
                            const itemKey = `course-paid-${idx}`;
                            const isDone = !!completedItems[itemKey];
                            return (
                              <div 
                                key={idx}
                                onClick={() => toggleCompleted(itemKey)}
                                className={`p-3.5 rounded-xl border cursor-pointer select-none transition-all flex justify-between items-center gap-3 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                    {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                  </span>
                                  <div className="space-y-0.5">
                                    <span className="font-display font-black text-xs text-slate-900 block">{course.title}</span>
                                    <span className="text-3xs text-slate-400 font-bold block">Provider: {course.provider}</span>
                                  </div>
                                </div>
                                <a 
                                  href={course.link} 
                                  target="_blank" 
                                  rel="noreferrer referrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 hover:text-indigo-800 shrink-0"
                                >
                                  <span>Go</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 6. YouTube Playlists */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('playlists')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Youtube className="h-5 w-5 text-rose-500" />
                    <span className="font-display font-black text-sm text-slate-900">6. YouTube Playlists</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-rose-50 text-rose-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Video Curations</span>
                    {expandedSections.playlists ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.playlists && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {roadmap.youtubePlaylists.map((yt, idx) => {
                          const itemKey = `youtube-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-3.5 rounded-xl border cursor-pointer select-none transition-all flex justify-between items-center gap-3 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                  {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                </span>
                                <div className="space-y-0.5">
                                  <span className="font-display font-black text-xs text-slate-900 block leading-tight">{yt.title}</span>
                                  <span className="text-3xs text-rose-600 font-bold block">Channel: {yt.channel}</span>
                                </div>
                              </div>
                              <a 
                                href={yt.url} 
                                target="_blank" 
                                rel="noreferrer referrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[10px] font-black text-rose-600 hover:text-rose-800 shrink-0 animate-fade-in"
                              >
                                <span>Play</span>
                                <Play className="h-3 w-3 fill-current" />
                              </a>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 7. Projects */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('projects')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">7. Suggested Projects Portfolio</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-amber-50 text-amber-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Build Portfolio</span>
                    {expandedSections.projects ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.projects && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="space-y-3">
                        {roadmap.projects.map((proj, idx) => {
                          const itemKey = `project-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-4 rounded-xl border cursor-pointer select-none transition-all ${isDone ? 'bg-indigo-50/10 border-indigo-200 opacity-75' : 'bg-slate-50/55 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <div className="flex items-start gap-3">
                                <span className={`mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                  {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                </span>
                                <div className="space-y-2 w-full">
                                  <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-display font-black text-xs text-slate-900">{proj.title}</span>
                                    <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md ${proj.difficulty === 'Beginner' ? 'bg-sky-50 text-sky-700 border border-sky-200' : proj.difficulty === 'Intermediate' ? 'bg-amber-50 text-amber-700 border border-amber-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                                      {proj.difficulty}
                                    </span>
                                  </div>
                                  <p className="text-[10px] text-slate-500 leading-normal font-semibold">{proj.description}</p>
                                  {proj.techStack && (
                                    <div className="flex flex-wrap gap-1 pt-1">
                                      {proj.techStack.map((ts, tsIdx) => (
                                        <span key={tsIdx} className="bg-white border border-slate-200 text-slate-600 text-[9px] font-bold px-1.5 py-0.5 rounded-md">
                                          🛠️ {ts}
                                        </span>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 8. Interview Preparation */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('interview')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">8. Interview Preparation Blueprint</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-violet-50 text-violet-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Crack Interviews</span>
                    {expandedSections.interview ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.interview && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-4"
                    >
                      <div className="space-y-4">
                        {roadmap.interviewPrep.map((ip, idx) => {
                          const itemKey = `interview-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-4 rounded-xl border cursor-pointer select-none transition-all space-y-3 ${isDone ? 'bg-indigo-50/10 border-indigo-200 opacity-75' : 'bg-slate-50/55 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <div className="flex items-center gap-3 border-b border-slate-150 pb-2">
                                <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                  {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                                </span>
                                <span className="font-display font-black text-xs text-indigo-900 uppercase tracking-wide">Assessment: {ip.roundName}</span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-150">
                                  <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-1">💡 Preparation Strategies</span>
                                  <ul className="space-y-1 list-disc list-inside text-[10px] text-slate-600 font-semibold leading-relaxed">
                                    {ip.strategies.map((strat, sIdx) => <li key={sIdx}>{strat}</li>)}
                                  </ul>
                                </div>
                                <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-150">
                                  <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-1">📝 Sample Interview Questions</span>
                                  <ul className="space-y-1 text-[10px] text-indigo-900 font-bold italic leading-relaxed">
                                    {ip.sampleQuestions.map((q, qIdx) => <li key={qIdx}>" {q} "</li>)}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 9. Resume Tips */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('resume')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">9. Resume & CV Tips</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-slate-200 text-slate-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Resume Rules</span>
                    {expandedSections.resume ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.resume && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-3"
                    >
                      <div className="space-y-2">
                        {roadmap.resumeTips.map((tip, idx) => {
                          const itemKey = `resume-${idx}`;
                          const isDone = !!completedItems[itemKey];
                          return (
                            <div 
                              key={idx}
                              onClick={() => toggleCompleted(itemKey)}
                              className={`p-3 rounded-xl border cursor-pointer select-none transition-all flex items-start gap-2.5 ${isDone ? 'bg-indigo-50/20 border-indigo-200 opacity-75' : 'bg-slate-50/50 border-slate-200 hover:border-indigo-400'}`}
                            >
                              <span className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${isDone ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                                {isDone && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                              <span className={`text-xs font-semibold leading-relaxed ${isDone ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                📋 {tip}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 10. Internship Preparation */}
              <div className="border border-slate-150 rounded-2xl overflow-hidden bg-white">
                <button
                  onClick={() => toggleSection('internship')}
                  className="w-full flex items-center justify-between p-4 bg-slate-50/80 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-indigo-600" />
                    <span className="font-display font-black text-sm text-slate-900">10. Internship Preparation Timeline</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-3xs bg-emerald-50 text-emerald-600 font-extrabold px-2 py-0.5 rounded-md uppercase">Secure Internships</span>
                    {expandedSections.internship ? <ChevronUp className="h-4 w-4 text-slate-500" /> : <ChevronDown className="h-4 w-4 text-slate-500" />}
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {expandedSections.internship && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-150 p-4 space-y-4"
                    >
                      <div 
                        onClick={() => toggleCompleted('internship-0')}
                        className={`p-4 rounded-xl border cursor-pointer select-none transition-all space-y-3 ${completedItems['internship-0'] ? 'bg-indigo-50/10 border-indigo-200 opacity-75' : 'bg-slate-50/55 border-slate-200 hover:border-indigo-400'}`}
                      >
                        <div className="flex items-center gap-3 border-b border-slate-150 pb-2">
                          <span className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border text-white transition-all ${completedItems['internship-0'] ? 'bg-indigo-600 border-indigo-600' : 'border-slate-300 bg-white'}`}>
                            {completedItems['internship-0'] && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                          <span className="font-display font-black text-xs text-emerald-700 uppercase tracking-wide">Target Internship Strategy</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[11px] font-semibold text-slate-600">
                          <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-150">
                            <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-1">⏳ Recommended Timeline</span>
                            <p>{roadmap.internshipPrep.timeline}</p>
                          </div>
                          <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-150">
                            <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-1">🔗 Target Resources</span>
                            <ul className="list-disc list-inside space-y-0.5">
                              {roadmap.internshipPrep.resources.map((res, rIdx) => <li key={rIdx}>{res}</li>)}
                            </ul>
                          </div>
                          <div className="space-y-1 bg-white p-3 rounded-xl border border-slate-150">
                            <span className="text-[9px] text-slate-400 font-black uppercase tracking-wider block mb-1">🚀 Tactical Channels</span>
                            <ul className="list-disc list-inside space-y-0.5">
                              {roadmap.internshipPrep.strategies.map((strat, sIdx) => <li key={sIdx}>{strat}</li>)}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>

          {/* Section C: Why Choose This Career? (Pros list) */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4" id="pros-section">
            <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <CheckCircle className="h-4.5 w-4.5 text-emerald-500" />
              Core Benefits & Compensation Advantages
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {career.pros.map((pro, idx) => (
                <li key={idx} className="flex gap-3 bg-emerald-50/50 border border-emerald-100/40 p-4 rounded-2xl">
                  <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-700 font-semibold leading-relaxed">{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section D: EXAMS & GATEWAYS DEEP-DIVE */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5" id="exams-section">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers className="h-5 w-5 text-indigo-600" />
              <h3 className="font-display font-extrabold text-base text-slate-900">
                What Entrance Exams to Give & Portals
              </h3>
            </div>
            
            <div className="space-y-4">
              {extraDetails.entranceExams.map((exam, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-3xs hover:border-indigo-400 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-xl">
                    <span className="bg-amber-150 text-amber-900 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md inline-block">Entrance Exam</span>
                    <h4 className="font-display font-black text-sm text-slate-900">{exam.name}</h4>
                    <p className="text-2xs text-slate-500 leading-relaxed font-medium">{exam.description}</p>
                  </div>
                  <a 
                    href={exam.link} 
                    target="_blank" 
                    rel="noreferrer referrer"
                    className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-white bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-xl transition-all h-fit w-fit shrink-0"
                  >
                    <span>Application Portal</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Section E: BEST COLLEGES & UNIVERSITIES */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-5" id="colleges-section">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building2 className="h-5 w-5 text-indigo-600" />
              <h3 className="font-display font-extrabold text-base text-slate-900">
                Best Colleges & Admissions
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {extraDetails.bestColleges.map((col, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-slate-150 bg-slate-50/50 hover:bg-white hover:border-indigo-400 hover:shadow-xs transition-all flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h4 className="font-display font-black text-sm text-indigo-900 leading-snug">{col.name}</h4>
                    <span className="text-[10px] text-slate-400 font-bold">📍 Location: {col.location}</span>
                    <p className="text-2xs text-slate-500 leading-normal pt-1.5 font-medium">{col.details}</p>
                  </div>
                  <a 
                    href={col.link} 
                    target="_blank" 
                    rel="noreferrer referrer"
                    className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 hover:text-indigo-800 hover:underline pt-2 w-fit"
                  >
                    <span>Visit College Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Section F: ESSENTIAL ONLINE RESOURCES (YOUTUBE, WEBSITES, BOOK RECS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="resources-sub-grid">
            
            {/* Box F1: Books & Study recommendations */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <BookOpen className="h-4 w-4 text-indigo-500" />
                Book Recommendations
              </h4>
              <div className="space-y-4">
                {extraDetails.books.map((book, idx) => (
                  <div key={idx} className="space-y-1 bg-slate-50 p-3 rounded-2xl border border-slate-150/60">
                    <div className="flex justify-between items-start gap-2">
                      <span className="font-display font-black text-xs text-slate-800">{book.title}</span>
                      <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-md shrink-0 ${book.type === 'Prep' ? 'bg-amber-50 text-amber-700 border border-amber-200' : book.type === 'Core' ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-pink-50 text-pink-700 border border-pink-200'}`}>
                        {book.type}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold block">by {book.author}</span>
                    <p className="text-[10px] text-slate-500 leading-normal font-medium">{book.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Box F2: High-Quality YouTube Resources */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                <Youtube className="h-4.5 w-4.5 text-rose-500" />
                YouTube Learning Channels
              </h4>
              <div className="space-y-3">
                {extraDetails.youtubeLinks.map((yt, idx) => (
                  <a 
                    key={idx}
                    href={yt.url} 
                    target="_blank" 
                    rel="noreferrer referrer"
                    className="p-3 rounded-2xl border border-slate-150 bg-white hover:border-indigo-400 hover:shadow-3xs transition-all flex items-center justify-between gap-3 group"
                  >
                    <div className="space-y-0.5">
                      <span className="font-display font-bold text-xs text-slate-900 group-hover:text-indigo-600 transition-colors block">{yt.title}</span>
                      <span className="text-3xs text-rose-600 font-black uppercase tracking-wider flex items-center gap-1">
                        📺 {yt.channel}
                      </span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-indigo-500 transition-colors shrink-0" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Section G: PREVIOUS YEAR QUESTIONS (PYQs) & DETAILED STUDY MATERIAL */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6" id="pyq-study-section">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Box G1: PYQs */}
              <div className="space-y-4">
                <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <FileText className="h-4.5 w-4.5 text-indigo-500" />
                  Previous Year Questions (PYQs)
                </h4>
                <div className="space-y-3">
                  {extraDetails.pyqResources.map((pyq, idx) => (
                    <div key={idx} className="p-3 rounded-2xl border border-slate-150 bg-slate-50/55 space-y-2">
                      <div>
                        <span className="font-display font-bold text-xs text-slate-900 block">{pyq.title}</span>
                        <p className="text-[10px] text-slate-500 leading-normal font-medium">{pyq.description}</p>
                      </div>
                      <a 
                        href={pyq.url} 
                        target="_blank" 
                        rel="noreferrer referrer"
                        className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 hover:text-indigo-800 hover:underline"
                      >
                        <span>Download Past Papers</span>
                        <Download className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box G2: Study Material */}
              <div className="space-y-4">
                <h4 className="font-display font-extrabold text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 pb-2">
                  <Globe className="h-4.5 w-4.5 text-indigo-500" />
                  Official Websites & Materials
                </h4>
                <div className="space-y-3">
                  {extraDetails.studyMaterial.map((study, idx) => (
                    <div key={idx} className="p-3 rounded-2xl border border-slate-150 bg-slate-50/55 space-y-2">
                      <div>
                        <span className="font-display font-bold text-xs text-slate-900 block">{study.title}</span>
                        <span className="text-4xs uppercase tracking-wider text-indigo-600 font-extrabold block mt-0.5">Format: {study.type}</span>
                      </div>
                      <a 
                        href={study.url} 
                        target="_blank" 
                        rel="noreferrer referrer"
                        className="inline-flex items-center gap-1 text-[10px] font-black text-indigo-600 hover:text-indigo-800 hover:underline"
                      >
                        <span>Access Material</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
