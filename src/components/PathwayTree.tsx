import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Binary, 
  Dna, 
  CircleDollarSign, 
  Palette, 
  Wrench, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  TrendingUp, 
  ArrowUpRight, 
  Clock, 
  Info, 
  X,
  Flame,
  CheckCircle,
  HelpCircle,
  Filter,
  DollarSign,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize,
  Briefcase,
  ShieldAlert,
  Globe,
  Compass,
  ArrowRight,
  Minimize2,
  ChevronRight,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { careers } from '../data/careersData';
import { Career } from '../types';
import { formatSalary } from '../lib/salaryUtils';
import { 
  CAREER_TREE_DATA, 
  getFallbackCareerData, 
  TreeRootNode, 
  TreeStreamNode, 
  TreeSpecializationNode, 
  TreeCategoryNode, 
  TreeCareerNode 
} from '../data/careerTreeData';

interface PathwayTreeProps {
  currency: 'INR' | 'USD';
  onViewCareer: (careerId: string) => void;
}

export default function PathwayTree({ currency, onViewCareer }: PathwayTreeProps) {
  // Canvas Viewport Transform State (Zoom and Pan)
  const [zoom, setZoom] = useState<number>(1.0);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStart = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDarkCanvas, setIsDarkCanvas] = useState<boolean>(false);

  // Search and Expansion State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    class10: true,
    science: true,
    commerce: true,
    humanities: true,
  });

  // Filters State
  const [selectedStreamFilter, setSelectedStreamFilter] = useState<string>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all'); // technical, creative, business, etc.
  const [aiSafeOnly, setAiSafeOnly] = useState<boolean>(false);
  const [govOnly, setGovOnly] = useState<boolean>(false);

  // Container Reference for Drag Limits or Centering
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse drag panning handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    // Prevent panning if clicking inside form inputs or buttons
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input') || target.closest('select')) {
      return;
    }
    setIsDragging(true);
    dragStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Touch drag panning handlers (for mobile support)
  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('input') || target.closest('select')) {
      return;
    }
    if (e.touches.length === 1) {
      setIsDragging(true);
      const touch = e.touches[0];
      dragStart.current = { x: touch.clientX - pan.x, y: touch.clientY - pan.y };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    setPan({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y
    });
  };

  // Zoom handlers
  const handleZoomIn = () => setZoom(z => Math.min(1.8, z + 0.15));
  const handleZoomOut = () => setZoom(z => Math.max(0.45, z - 0.15));
  const handleZoomReset = () => {
    setZoom(1.0);
    setPan({ x: 0, y: 0 });
  };

  // Auto-expand all nodes helper
  const handleExpandAll = () => {
    const nextExp: Record<string, boolean> = { class10: true };
    CAREER_TREE_DATA.children.forEach(stream => {
      nextExp[stream.id] = true;
      stream.children.forEach(sub => {
        nextExp[sub.id] = true;
        if (sub.type === 'specialization') {
          sub.children.forEach(cat => {
            nextExp[cat.id] = true;
          });
        }
      });
    });
    setExpandedNodes(nextExp);
  };

  // Collapse all nodes helper
  const handleCollapseAll = () => {
    setExpandedNodes({ class10: true });
  };

  // Toggle expansion of individual node
  const toggleNode = (nodeId: string) => {
    setExpandedNodes(prev => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  // Recursive search helper to identify matching careers and their parent paths
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results: { id: string; title: string; streamId: string; parents: string[] }[] = [];

    CAREER_TREE_DATA.children.forEach(stream => {
      const traverse = (node: any, parents: string[]) => {
        if (node.type === 'career') {
          if (node.label.toLowerCase().includes(q) || node.id.toLowerCase().includes(q)) {
            results.push({
              id: node.id,
              title: node.label,
              streamId: stream.id,
              parents: [...parents, node.id]
            });
          }
        } else if (node.children) {
          node.children.forEach((child: any) => {
            traverse(child, [...parents, node.id]);
          });
        }
      };
      
      stream.children.forEach(sub => {
        traverse(sub, ['class10', stream.id]);
      });
    });

    return results;
  }, [searchQuery]);

  // Apply search-based automatic expansion of matching paths
  useEffect(() => {
    if (searchResults.length > 0) {
      setExpandedNodes(prev => {
        const next = { ...prev };
        searchResults.forEach(res => {
          res.parents.forEach(pId => {
            next[pId] = true;
          });
        });
        return next;
      });
    }
  }, [searchResults]);

  // Select a searched career and focus camera
  const handleSelectSearchMatch = (matchId: string, parents: string[]) => {
    // Expand parents
    setExpandedNodes(prev => {
      const next = { ...prev };
      parents.forEach(pId => {
        next[pId] = true;
      });
      return next;
    });

    // Locate matching career in tree node and load data
    const enriched = getFallbackCareerData(matchId);
    setSelectedCareer(enriched);

    // Center camera onto the stream region to assist focus
    const streamIndex = CAREER_TREE_DATA.children.findIndex(s => s.id === parents[1]);
    if (streamIndex !== -1) {
      setPan({
        x: -streamIndex * 240 + 80,
        y: -100
      });
      setZoom(0.95);
    }
  };

  // Filter verification helper for career nodes
  const passesFilters = (careerId: string) => {
    const career = getFallbackCareerData(careerId);
    
    // Stream Filter
    if (selectedStreamFilter !== 'all' && career.streamId !== selectedStreamFilter) {
      return false;
    }

    // Category Classification Filter
    if (selectedCategoryFilter !== 'all' && career.classification !== selectedCategoryFilter) {
      return false;
    }

    // Government filter
    if (govOnly && career.classification !== 'government' && career.classification !== 'defence') {
      return false;
    }

    // AI Safe Filter (Low risk level is considered safe)
    if (aiSafeOnly) {
      const safeClassifications = ['creative', 'social', 'defence', 'government'];
      if (!safeClassifications.includes(career.classification) && career.demandLevel !== 'Very High') {
        return false;
      }
    }

    return true;
  };

  // Helper to color-code streams
  const getStreamColorClasses = (color: string) => {
    switch (color) {
      case 'blue':
        return {
          border: 'border-blue-200/80',
          bg: 'bg-blue-50/70',
          bgHover: 'hover:bg-blue-100/50',
          glow: 'hover:shadow-blue-200/50',
          text: 'text-blue-700',
          accent: 'bg-blue-600',
          textBg: 'bg-blue-100 text-blue-800'
        };
      case 'emerald':
        return {
          border: 'border-emerald-200/80',
          bg: 'bg-emerald-50/70',
          bgHover: 'hover:bg-emerald-100/50',
          glow: 'hover:shadow-emerald-200/50',
          text: 'text-emerald-700',
          accent: 'bg-emerald-600',
          textBg: 'bg-emerald-100 text-emerald-800'
        };
      case 'amber':
        return {
          border: 'border-amber-200/80',
          bg: 'bg-amber-50/70',
          bgHover: 'hover:bg-amber-100/50',
          glow: 'hover:shadow-amber-200/50',
          text: 'text-amber-700',
          accent: 'bg-amber-600',
          textBg: 'bg-amber-100 text-amber-800'
        };
      case 'rose':
        return {
          border: 'border-rose-200/80',
          bg: 'bg-rose-50/70',
          bgHover: 'hover:bg-rose-100/50',
          glow: 'hover:shadow-rose-200/50',
          text: 'text-rose-700',
          accent: 'bg-rose-600',
          textBg: 'bg-rose-100 text-rose-800'
        };
      case 'purple':
        return {
          border: 'border-purple-200/80',
          bg: 'bg-purple-50/70',
          bgHover: 'hover:bg-purple-100/50',
          glow: 'hover:shadow-purple-200/50',
          text: 'text-purple-700',
          accent: 'bg-purple-600',
          textBg: 'bg-purple-100 text-purple-800'
        };
      case 'teal':
        return {
          border: 'border-teal-200/80',
          bg: 'bg-teal-50/70',
          bgHover: 'hover:bg-teal-100/50',
          glow: 'hover:shadow-teal-200/50',
          text: 'text-teal-700',
          accent: 'bg-teal-600',
          textBg: 'bg-teal-100 text-teal-800'
        };
      default:
        return {
          border: 'border-slate-200',
          bg: 'bg-slate-50',
          bgHover: 'hover:bg-slate-100',
          glow: 'hover:shadow-slate-200/50',
          text: 'text-slate-700',
          accent: 'bg-slate-600',
          textBg: 'bg-slate-100 text-slate-800'
        };
    }
  };

  // Breadcrumbs generator based on active selected career
  const breadcrumbs = useMemo(() => {
    if (!selectedCareer) return null;
    const stream = CAREER_TREE_DATA.children.find(s => s.id === selectedCareer.streamId || (s.id === 'science' && selectedCareer.streamId.startsWith('science')));
    return (
      <div className="flex items-center gap-1.5 text-3xs font-black text-slate-400 uppercase tracking-wider bg-white px-3 py-1.5 border border-slate-100 rounded-lg">
        <span>🎓 Class 10</span>
        <ChevronRight className="h-3 w-3 text-slate-300" />
        <span className="text-indigo-600">{stream?.label.split(' ')[1]}</span>
        <ChevronRight className="h-3 w-3 text-slate-300" />
        <span className="text-slate-800 max-w-32 truncate">{selectedCareer.title}</span>
      </div>
    );
  }, [selectedCareer]);

  return (
    <div className="space-y-6 animate-fade-in relative" id="master-career-tree-page">
      {/* Visual Header Panel */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-3xl" id="tree-header">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-100 text-3xs font-extrabold text-indigo-700 uppercase tracking-wider">
            <Compass className="h-3 w-3" />
            <span>Interactive Roadmap Mind Map</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Infinite Career Pathway Tree
          </h1>
          <p className="text-xs text-slate-500 leading-relaxed">
            A comprehensive, expandable whiteboard tree mapping every major academic track, diploma path, and professional specialization from Class 10. Drag to pan, scroll to zoom, search instantly, and click any node to explore detailed career roadmaps.
          </p>
        </div>

        {/* Live Search Box inside Header */}
        <div className="relative max-w-md w-full shrink-0">
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            placeholder="Search careers instantly (e.g. pilot, AI, actuary)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-slate-850 font-medium placeholder-slate-400 text-xs pl-10 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-xs transition-all"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {/* Quick Floating Search Results list */}
          <AnimatePresence>
            {searchQuery && searchResults.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 max-h-64 overflow-y-auto p-2 space-y-1"
              >
                <div className="p-2 text-3xs text-slate-400 uppercase tracking-wider font-extrabold border-b border-slate-100">
                  Matches ({searchResults.length})
                </div>
                {searchResults.map((match) => (
                  <button
                    key={match.id}
                    onClick={() => handleSelectSearchMatch(match.id, match.parents)}
                    className="w-full text-left p-2.5 rounded-xl hover:bg-indigo-50 text-slate-800 hover:text-indigo-900 font-semibold text-2xs flex justify-between items-center transition-colors"
                  >
                    <span>{match.title}</span>
                    <span className="text-3xs uppercase tracking-wider bg-slate-100 px-1.5 py-0.5 rounded text-slate-500">
                      View Node
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* MULTI-FACETED FILTERS CONSOLE */}
      <div className="bg-white border border-slate-200 p-4 rounded-3xl grid grid-cols-1 md:grid-cols-4 gap-4 items-center shadow-xs">
        {/* Stream Filter */}
        <div className="space-y-1">
          <label className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider">Stream Filter</label>
          <select
            value={selectedStreamFilter}
            onChange={(e) => setSelectedStreamFilter(e.target.value)}
            className="w-full text-xs font-bold bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">🌐 All Streams & Diplomas</option>
            <option value="science_pcm">📐 Science (PCM)</option>
            <option value="science_pcb">🧬 Science (PCB)</option>
            <option value="commerce">💰 Commerce</option>
            <option value="humanities">🎨 Humanities & Arts</option>
            <option value="vocational">🛠️ Vocational Trades</option>
          </select>
        </div>

        {/* Category Classification Filter */}
        <div className="space-y-1">
          <label className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider">Career Category</label>
          <select
            value={selectedCategoryFilter}
            onChange={(e) => setSelectedCategoryFilter(e.target.value)}
            className="w-full text-xs font-bold bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-800 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">👔 All Categories</option>
            <option value="technical">⚙️ Technical & Engineering</option>
            <option value="creative">🎨 Creative & Design</option>
            <option value="business">💼 Business & Financial</option>
            <option value="social">⚖️ Legal, Clinical & Social</option>
            <option value="government">🏛️ Government & Civil</option>
          </select>
        </div>

        {/* AI safe and gov toggles */}
        <div className="flex items-center gap-6 md:col-span-2 pt-4 md:pt-0">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={aiSafeOnly}
              onChange={(e) => setAiSafeOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <div className="text-2xs font-bold text-slate-700">
              🛡️ Highlight AI-Safe / Creative Paths
            </div>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={govOnly}
              onChange={(e) => setGovOnly(e.target.checked)}
              className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
            />
            <div className="text-2xs font-bold text-slate-700">
              🏛️ Government & Defence Only
            </div>
          </label>
        </div>
      </div>

      {/* MASTER GRAPHICAL TREE WORKSPACE (WHITEBOARD CANVAS) */}
      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpOrLeave}
        className={`relative w-full h-[650px] rounded-3xl border border-slate-250/95 overflow-hidden select-none cursor-grab active:cursor-grabbing transition-colors duration-300 ${
          isDarkCanvas ? 'bg-slate-950 text-white' : 'bg-slate-50/40 text-slate-900'
        }`}
        id="master-mindmap-canvas"
      >
        {/* WHITEBOARD GRID BACKGROUND */}
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-300"
          style={{
            backgroundImage: isDarkCanvas 
              ? 'radial-gradient(#1e293b 1.5px, transparent 1.5px)' 
              : 'radial-gradient(#cbd5e1 1.5px, transparent 1.5px)',
            backgroundSize: '24px 24px',
            backgroundPosition: `${pan.x}px ${pan.y}px`
          }}
        />

        {/* THE FLOATING HUD CONTROLS PANEL */}
        <div className="absolute bottom-6 left-6 z-30 flex flex-wrap items-center gap-2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-2.5 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl">
          <button 
            onClick={handleZoomIn} 
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors text-slate-600 dark:text-slate-300" 
            title="Zoom In"
          >
            <ZoomIn className="h-4.5 w-4.5" />
          </button>
          <button 
            onClick={handleZoomOut} 
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors text-slate-600 dark:text-slate-300" 
            title="Zoom Out"
          >
            <ZoomOut className="h-4.5 w-4.5" />
          </button>
          <button 
            onClick={handleZoomReset} 
            className="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors text-xs font-extrabold text-slate-600 dark:text-slate-300"
            title="Reset Pan and Zoom"
          >
            Reset
          </button>
          
          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

          {/* Canvas Theme Toggle */}
          <button
            onClick={() => setIsDarkCanvas(!isDarkCanvas)}
            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 hover:text-indigo-600 rounded-xl transition-colors text-slate-600 dark:text-slate-300 flex items-center gap-1.5"
            title="Toggle Canvas Theme"
          >
            {isDarkCanvas ? (
              <>
                <Sun className="h-4 w-4 text-amber-500" />
                <span className="text-3xs font-bold uppercase tracking-wider">Light Canvas</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-indigo-500" />
                <span className="text-3xs font-bold uppercase tracking-wider">Dark Canvas</span>
              </>
            )}
          </button>

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 mx-1" />

          <button 
            onClick={handleExpandAll} 
            className="px-2.5 py-1.5 text-3xs font-bold uppercase tracking-wider text-indigo-600 hover:bg-indigo-50 dark:hover:bg-slate-800 rounded-lg transition-all"
          >
            Expand All
          </button>
          <button 
            onClick={handleCollapseAll} 
            className="px-2.5 py-1.5 text-3xs font-bold uppercase tracking-wider text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
          >
            Collapse All
          </button>
        </div>

        {/* CURRENT BREADCRUMBS IN CANVASS */}
        {breadcrumbs && (
          <div className="absolute top-6 left-6 z-30 pointer-events-auto">
            {breadcrumbs}
          </div>
        )}

        {/* master workspace transforms */}
        <div 
          className="absolute inset-0 origin-center transition-transform duration-75"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center'
          }}
        >
          {/* MASTER ROADMAP TREE CONTAINER */}
          <div className="absolute left-10 top-1/2 -translate-y-1/2 flex items-center gap-20 py-20 pr-40 pl-10">
            
            {/* LEVEL 0: MASTER ROOT Crossroad (Class 10 Completion) */}
            <div className="relative flex items-center" id="node-class10">
              <div className="relative p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-2xl w-64 shrink-0 transition-transform hover:scale-105">
                <span className="absolute inset-0 rounded-3xl border border-indigo-500/30 animate-pulse pointer-events-none" />
                
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mb-3">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-extrabold text-sm tracking-tight leading-none text-white">
                  Class 10 Crossroads
                </h3>
                <p className="text-[9px] text-indigo-300 font-bold uppercase tracking-wider mt-1.5">
                  Universal Starting Point
                </p>
                <div className="border-t border-slate-800 w-full mt-3 pt-3">
                  <p className="text-3xs text-slate-400 leading-normal font-medium">
                    Choose your stream pathways, polytechnic routes, or vocational specialty fields.
                  </p>
                </div>
              </div>

              {/* Master connection wire out of Class 10 to Streams */}
              <div className="absolute left-full top-1/2 -translate-y-1/2 w-20 h-0.5 bg-indigo-500/60" />
            </div>

            {/* LEVEL 1: STREAM LAYERS (Vertical Columns connected to Class 10) */}
            <div className="relative flex flex-col gap-12 pl-20">
              {/* Vertical connector line connecting all streams on their left side */}
              <div className="absolute left-0 top-10 bottom-10 w-0.5 bg-slate-300 dark:bg-slate-700" />

              {CAREER_TREE_DATA.children.map((stream) => {
                const streamColors = getStreamColorClasses(stream.color);
                const isStreamExpanded = expandedNodes[stream.id];
                const hasFiltersMatch = stream.children.some(sub => {
                  const check = (node: any): boolean => {
                    if (node.type === 'career') return passesFilters(node.id);
                    return node.children ? node.children.some((c: any) => check(c)) : false;
                  };
                  return check(sub);
                });

                // Dim streams that don't pass active filters
                const isDimmed = (selectedStreamFilter !== 'all' && stream.id !== selectedStreamFilter) || 
                                (selectedStreamFilter === 'all' && searchQuery && !hasFiltersMatch);

                return (
                  <div 
                    key={stream.id} 
                    className={`flex items-center gap-16 relative transition-all duration-300 ${
                      isDimmed ? 'opacity-25' : 'opacity-100'
                    }`}
                  >
                    {/* Horizontal connection track from root bracket to stream node */}
                    <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-20 h-0.5 bg-slate-300 dark:bg-slate-700" />

                    {/* Stream Card */}
                    <div 
                      className={`p-4 bg-white dark:bg-slate-900 border ${streamColors.border} rounded-2xl shadow-md w-60 shrink-0 relative transition-all duration-300 ${streamColors.glow} group`}
                    >
                      {/* Left accent column block */}
                      <div className={`w-1.5 absolute left-0 top-3 bottom-3 rounded-r-lg ${streamColors.accent}`} />

                      <div className="flex items-center justify-between">
                        <div className="min-w-0">
                          <h4 className="font-extrabold text-xs text-slate-900 dark:text-white leading-tight">
                            {stream.label}
                          </h4>
                          <p className="text-[9px] text-slate-400 font-semibold mt-0.5">
                            {stream.description.slice(0, 50)}...
                          </p>
                        </div>

                        {/* Expand / Collapse Button */}
                        <button
                          onClick={() => toggleNode(stream.id)}
                          className="p-1 rounded bg-slate-50 dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:text-slate-400 border border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0"
                        >
                          {isStreamExpanded ? (
                            <Minimize2 className="h-3 w-3" />
                          ) : (
                            <Maximize className="h-3 w-3" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Connected stream track out if expanded */}
                    {isStreamExpanded && (
                      <div className="absolute left-60 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-300 dark:bg-slate-700" />
                    )}

                    {/* LEVEL 2 & 3: SPECIALIZATIONS & CATEGORIES */}
                    <AnimatePresence>
                      {isStreamExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="relative flex flex-col gap-8 pl-16"
                        >
                          {/* Vertical connector line connecting items */}
                          <div className="absolute left-0 top-8 bottom-8 w-0.5 bg-slate-300 dark:bg-slate-700" />

                          {stream.children.map((sub: any) => {
                            const isSubExpanded = expandedNodes[sub.id];
                            const subColors = getStreamColorClasses(sub.color || stream.color);
                            const hasCareerMatches = sub.children ? sub.children.some((c: any) => {
                              if (c.type === 'career') return passesFilters(c.id);
                              return c.children ? c.children.some((cc: any) => passesFilters(cc.id)) : false;
                            }) : passesFilters(sub.id);

                            const isSubDimmed = searchQuery && !hasCareerMatches;

                            return (
                              <div 
                                key={sub.id} 
                                className={`flex items-center gap-16 relative transition-all duration-300 ${
                                  isSubDimmed ? 'opacity-20' : 'opacity-100'
                                }`}
                              >
                                {/* Horizontal connection to child */}
                                <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-300 dark:bg-slate-700" />

                                {/* Specialization/Category Card */}
                                <div 
                                  className={`p-3 bg-white dark:bg-slate-900 border ${subColors.border} rounded-xl shadow-sm w-52 shrink-0 relative transition-all group ${subColors.glow}`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="min-w-0">
                                      <h5 className="font-extrabold text-[11px] text-slate-800 dark:text-slate-100 truncate">
                                        {sub.label}
                                      </h5>
                                      <p className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                                        {sub.type === 'specialization' ? 'Specialty Track' : 'Core Category'}
                                      </p>
                                    </div>

                                    {/* Expand Button if node has children */}
                                    {sub.children && (
                                      <button
                                        onClick={() => toggleNode(sub.id)}
                                        className="p-0.5 rounded bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 text-slate-500"
                                      >
                                        {isSubExpanded ? (
                                          <Minimize2 className="h-2.5 w-2.5" />
                                        ) : (
                                          <Maximize className="h-2.5 w-2.5" />
                                        )}
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {isSubExpanded && sub.children && (
                                  <div className="absolute left-52 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-300 dark:bg-slate-700" />
                                )}

                                {/* LEVEL 4: CAREERS (Nested further right) */}
                                <AnimatePresence>
                                  {isSubExpanded && sub.children && (
                                    <motion.div 
                                      initial={{ opacity: 0, x: -8 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      exit={{ opacity: 0, x: -8 }}
                                      className="relative flex flex-col gap-4 pl-16"
                                    >
                                      <div className="absolute left-0 top-6 bottom-6 w-0.5 bg-slate-200 dark:bg-slate-800" />

                                      {sub.children.map((item: any) => {
                                        // Recursively handle categories inside specializations or direct careers
                                        const isItemCategory = item.type === 'category';
                                        const isExpandedItem = expandedNodes[item.id];

                                        if (isItemCategory) {
                                          return (
                                            <div key={item.id} className="flex items-center gap-16 relative">
                                              <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-250 dark:bg-slate-800" />
                                              <div className="p-2.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-850 rounded-lg w-48 shrink-0 flex items-center justify-between">
                                                <span className="font-extrabold text-[10px] text-slate-700 dark:text-slate-300 truncate">{item.label}</span>
                                                <button onClick={() => toggleNode(item.id)} className="p-0.5 text-slate-400 hover:text-slate-600">
                                                  {isExpandedItem ? <Minimize2 className="h-2.5 w-2.5" /> : <Maximize className="h-2.5 w-2.5" />}
                                                </button>
                                              </div>

                                              {isExpandedItem && (
                                                <div className="absolute left-48 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-250 dark:bg-slate-800" />
                                              )}

                                              {/* Leaf careers inside sub-category */}
                                              {isExpandedItem && (
                                                <div className="relative flex flex-col gap-2 pl-16">
                                                  <div className="absolute left-0 top-4 bottom-4 w-0.5 bg-slate-200 dark:bg-slate-800" />
                                                  {item.children.map((c: any) => {
                                                    const passes = passesFilters(c.id);
                                                    const isSearchMatch = searchQuery && c.label.toLowerCase().includes(searchQuery.toLowerCase());
                                                    const isNodeSelected = selectedCareer?.id === c.id;

                                                    return (
                                                      <div key={c.id} className={`relative flex items-center transition-all ${passes ? 'opacity-100' : 'opacity-15 pointer-events-none'}`}>
                                                        <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-200 dark:bg-slate-800" />
                                                        <button
                                                          onClick={() => setSelectedCareer(getFallbackCareerData(c.id))}
                                                          className={`px-3 py-2 text-left bg-white dark:bg-slate-900 border rounded-lg text-[10px] font-bold w-48 shadow-2xs hover:shadow-sm hover:border-indigo-400 transition-all ${
                                                            isSearchMatch ? 'ring-2 ring-amber-400 shadow-md scale-105 border-amber-400 bg-amber-50/50' : ''
                                                          } ${isNodeSelected ? 'ring-2 ring-indigo-600 border-indigo-400 bg-indigo-50/20' : 'border-slate-200 dark:border-slate-800'}`}
                                                        >
                                                          <div className="flex items-center justify-between gap-1">
                                                            <span className="truncate text-slate-900 dark:text-white">{c.label}</span>
                                                            <ArrowUpRight className="h-3 w-3 text-slate-400" />
                                                          </div>
                                                        </button>
                                                      </div>
                                                    );
                                                  })}
                                                </div>
                                              )}
                                            </div>
                                          );
                                        }

                                        // Regular Direct Career Card (e.g. PCB MBBS)
                                        const passes = passesFilters(item.id);
                                        const isSearchMatch = searchQuery && item.label.toLowerCase().includes(searchQuery.toLowerCase());
                                        const isNodeSelected = selectedCareer?.id === item.id;

                                        return (
                                          <div 
                                            key={item.id} 
                                            className={`relative flex items-center transition-all ${
                                              passes ? 'opacity-100' : 'opacity-15 pointer-events-none'
                                            }`}
                                          >
                                            <div className="absolute -left-16 top-1/2 -translate-y-1/2 w-16 h-0.5 bg-slate-200 dark:bg-slate-800" />
                                            <button
                                              onClick={() => setSelectedCareer(getFallbackCareerData(item.id))}
                                              className={`px-3 py-2 text-left bg-white dark:bg-slate-900 border rounded-lg text-[10px] font-bold w-48 shadow-2xs hover:shadow-sm hover:border-indigo-400 transition-all ${
                                                isSearchMatch ? 'ring-2 ring-amber-400 border-amber-400 bg-amber-50/50 scale-105 shadow-md' : ''
                                              } ${isNodeSelected ? 'ring-2 ring-indigo-600 border-indigo-400 bg-indigo-50/20' : 'border-slate-200 dark:border-slate-800'}`}
                                            >
                                              <div className="flex items-center justify-between gap-1">
                                                <span className="truncate text-slate-900 dark:text-white">{item.label}</span>
                                                <ArrowUpRight className="h-3 w-3 text-slate-400" />
                                              </div>
                                            </button>
                                          </div>
                                        );
                                      })}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* COMPACT INTUITIVE NAVIGATION FOOTER BANNER */}
      <div className="flex items-center gap-3 bg-indigo-50/50 border border-indigo-100/50 p-4 rounded-2xl text-xs text-slate-700">
        <Info className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
        <p>
          <strong>Tree Master Controls:</strong> Drag the canvas in any direction to explore wider tracks. Zoom using your mouse wheel or the float controls. Search auto-centers the view and unfolds the exact high-school path dynamically.
        </p>
      </div>

      {/* MASTER SLIDING SIDE PANEL (GORGEOUS DRAWER FOR ACTIVE CAREER DETAILS) */}
      <AnimatePresence>
        {selectedCareer && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCareer(null)}
              className="fixed inset-0 bg-slate-950 z-40"
              id="tree-drawer-backdrop"
            />

            {/* Slide-out Panel Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md sm:max-w-xl bg-white shadow-2xl z-50 overflow-y-auto flex flex-col justify-between text-slate-900"
              id="tree-career-drawer"
            >
              {/* Header block with Stream color border */}
              <div className="relative">
                {/* Visual Top Accent Indicator */}
                <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                <div className="p-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-1.5 items-center">
                      <span className="text-[9px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md">
                        {selectedCareer.classification} Category
                      </span>
                      {selectedCareer.demandLevel === 'Very High' && (
                        <span className="text-[9px] font-black uppercase tracking-wider bg-rose-50 border border-rose-100 text-rose-700 px-2.5 py-1 rounded-md flex items-center gap-1">
                          <Flame className="h-3 w-3 animate-pulse" />
                          <span>Very High Demand</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none mt-1">
                      {selectedCareer.title}
                    </h3>
                  </div>

                  <button
                    onClick={() => setSelectedCareer(null)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors shrink-0 border border-slate-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable details area */}
              <div className="p-6 flex-1 space-y-6 overflow-y-auto">
                
                {/* Overview */}
                <div className="space-y-1.5">
                  <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider">Overview & Mission</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {selectedCareer.longDescription}
                  </p>
                </div>

                {/* Stream & Subjects Requirements */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-2xl space-y-1">
                    <p className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider">Education Degree Required</p>
                    <p className="text-xs font-extrabold text-slate-800 leading-tight">
                      🎓 {selectedCareer.requiredEducation}
                    </p>
                  </div>
                  <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-2xl space-y-1">
                    <p className="text-3xs font-extrabold text-slate-400 uppercase tracking-wider">Recommended HS Subjects</p>
                    <p className="text-xs font-extrabold text-indigo-700 leading-tight">
                      📚 {selectedCareer.streamId.includes('pcm') ? 'Physics, Chemistry, Maths (PCM)' : selectedCareer.streamId.includes('pcb') ? 'Physics, Chemistry, Biology (PCB)' : selectedCareer.streamId.includes('commerce') ? 'Accountancy, Economics, Business' : 'Humanities / Art Specializations'}
                    </p>
                  </div>
                </div>

                {/* Salary Insights (Spectrum) */}
                <div className="space-y-4 bg-slate-50 border border-slate-200 p-4.5 rounded-2xl">
                  <div className="flex items-center justify-between">
                    <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <DollarSign className="h-3.5 w-3.5" />
                      <span>Estimated Salary Package (LPA / Annual)</span>
                    </h4>
                    <span className="text-3xs font-black text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md uppercase">
                      Spectrum Insights
                    </span>
                  </div>

                  {/* Horizontal Bar Spectrum */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-between text-2xs font-extrabold text-slate-900">
                      <div>
                        <p className="text-[10px] text-slate-400 font-semibold leading-none">Starting / Entry</p>
                        <p className="mt-1.5 font-black text-slate-800">{formatSalary(selectedCareer.salaryInsights.entry, currency)}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-slate-400 font-semibold leading-none">Mid Career</p>
                        <p className="mt-1.5 font-black text-slate-800">{formatSalary(selectedCareer.salaryInsights.mid, currency)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-slate-400 font-semibold leading-none">Senior Executive</p>
                        <p className="mt-1.5 font-black text-indigo-700">{formatSalary(selectedCareer.salaryInsights.senior, currency)}</p>
                      </div>
                    </div>

                    <div className="relative h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-800 rounded-full w-full" />
                    </div>
                  </div>
                </div>

                {/* SALARY GROWTH CHART (GORGEOUS SVG LINE/PROGRESS CHART) */}
                <div className="space-y-3 bg-white border border-slate-150 p-4 rounded-2xl">
                  <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="h-3.5 w-3.5 text-slate-400" />
                    <span>Vertical Progression & Growth Rate</span>
                  </h4>
                  <div className="flex items-center justify-between gap-4">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-slate-200 shrink-0" />
                        <div className="text-2xs text-slate-600 font-medium">
                          Entry Year &rarr; Mid Career: <strong className="text-slate-900">+{Math.round((selectedCareer.salaryInsights.mid / selectedCareer.salaryInsights.entry) * 100 - 100)}% Jump</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-indigo-500 shrink-0" />
                        <div className="text-2xs text-slate-600 font-medium">
                          Mid Career &rarr; Senior Level: <strong className="text-indigo-700">+{Math.round((selectedCareer.salaryInsights.senior / selectedCareer.salaryInsights.mid) * 100 - 100)}% Jump</strong>
                        </div>
                      </div>
                    </div>
                    {/* SVG Progress Arc Line */}
                    <svg className="h-16 w-16 shrink-0" viewBox="0 0 36 36">
                      <path
                        className="text-slate-100"
                        strokeWidth="3.5"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="text-indigo-600"
                        strokeWidth="3.5"
                        strokeDasharray="75, 100"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <text x="18" y="21" className="text-[8px] font-bold text-slate-800" textAnchor="middle" fill="currentColor">
                        HIGH
                      </text>
                    </svg>
                  </div>
                </div>

                {/* AI Risk Level / AI Safety Check */}
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="text-2xs font-extrabold text-slate-900">AI Vulnerability & Tech Adaptability</h5>
                    <p className="text-[11px] text-slate-500 leading-normal font-medium">
                      {selectedCareer.classification === 'creative' || selectedCareer.classification === 'social' 
                        ? 'Low Risk: Extremely safe. Highly dependent on complex socio-emotional coordination, human empathy, artistic aesthetics, or judicial reasoning which cannot be automated by large model agents.'
                        : 'Moderate Risk: Highly integrated. Technical automation will streamline coding and data flows, requiring future engineers and business strategists to master AI-agent oversight and orchestration.'}
                    </p>
                  </div>
                </div>

                {/* Master Academic Pathway Milestones (Step by step list) */}
                <div className="space-y-3">
                  <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle className="h-3.5 w-3.5 text-slate-400" />
                    <span>Academic Roadmap Milestones</span>
                  </h4>

                  <div className="relative pl-5 space-y-4">
                    {/* Pipeline vertical connection line */}
                    <div className="absolute left-1.5 top-2 bottom-2 w-0.5 bg-slate-200" />

                    {selectedCareer.careerPath.map((step, idx) => (
                      <div key={idx} className="relative flex items-start gap-3">
                        {/* Dot indicator */}
                        <div className="absolute -left-[18px] top-1 h-3.5 w-3.5 rounded-full border border-indigo-600 bg-white flex items-center justify-center z-10">
                          <span className="text-[8px] font-black text-indigo-600">{idx + 1}</span>
                        </div>
                        <div className="text-xs">
                          <p className="text-slate-800 font-extrabold text-2xs leading-none">{step}</p>
                          <p className="text-slate-450 text-[10px] mt-1 font-semibold">Requirement milestone &bull; Level {idx + 1}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Must-Have Skills */}
                <div className="space-y-2">
                  <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider">Must-Have Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.keySkills.map((skill, idx) => (
                      <span key={idx} className="text-2xs font-bold bg-indigo-50/50 text-indigo-700 border border-indigo-100/50 px-2.5 py-1 rounded-xl">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Top Recruiters */}
                <div className="space-y-1.5">
                  <h4 className="text-2xs font-extrabold text-slate-400 uppercase tracking-wider">Top Recruiter Sectors & Companies</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedCareer.topEmployers.map((emp, idx) => (
                      <span key={idx} className="bg-slate-50 border border-slate-200 text-3xs font-bold text-slate-600 px-2 py-1 rounded-lg">
                        🏢 {emp}
                      </span>
                    ))}
                  </div>
                </div>

                {/* International Opportunities & Mobility */}
                <div className="p-4 bg-indigo-50/20 border border-indigo-100/60 rounded-2xl flex items-start gap-3">
                  <Globe className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="text-2xs font-extrabold text-slate-900">Global Mobility Opportunities</h5>
                    <p className="text-[11px] text-slate-600 leading-normal font-medium">
                      High potential for international research programs, post-graduate study grants (MS/PhD in Europe/USA), and technical remote consulting operations with foreign development firms.
                    </p>
                  </div>
                </div>

              </div>

              {/* Action CTAs inside Drawer Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center gap-3">
                <button
                  onClick={() => {
                    setSelectedCareer(null);
                    onViewCareer(selectedCareer.id);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-md shadow-indigo-600/10 transition-colors cursor-pointer"
                >
                  <span>Explore In-Depth Roadmap & Materials</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setSelectedCareer(null)}
                  className="px-4 py-3 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 font-extrabold text-xs text-slate-700 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
