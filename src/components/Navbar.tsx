import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Binary, 
  Dna, 
  CircleDollarSign, 
  Palette, 
  Wrench, 
  Sparkles,
  User,
  TrendingUp,
  LayoutDashboard,
  Bell,
  Search,
  CheckCircle,
  HelpCircle,
  Network,
  FileText,
  GraduationCap,
  Award,
  Briefcase,
  GitCompare,
  Settings,
  Info,
  Mail,
  Menu,
  X,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currency: 'INR' | 'USD';
  setCurrency: (currency: 'INR' | 'USD') => void;
  onOpenSearch?: () => void;
  user?: any;
  userProfile?: any;
  onSignInClick?: () => void;
  onSignOutClick?: () => void;
  showToast?: (message: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  currency, 
  setCurrency, 
  onOpenSearch,
  user,
  userProfile,
  onSignInClick,
  onSignOutClick,
  showToast
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  const [notifications, setNotifications] = useState([
    { id: '1', text: '🎯 3 new Science (PCM) career opportunities updated', read: false },
    { id: '2', text: '🎓 Reliance Foundation Scholarship deadline approaching!', read: false },
    { id: '3', text: '📝 AI Resume Analyzer scored your draft as 88/100', read: true }
  ]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const primaryTabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tree', label: 'Career Tree', icon: Network },
    { id: 'ai_counselor', label: 'AI Counselor', icon: Sparkles },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  const academicStreams = [
    { id: 'science_pcm', label: 'Science (PCM)', icon: Binary },
    { id: 'science_pcb', label: 'Science (PCB)', icon: Dna },
    { id: 'commerce', label: 'Commerce', icon: CircleDollarSign },
    { id: 'humanities', label: 'Humanities', icon: Palette },
    { id: 'vocational', label: 'Vocational', icon: Wrench },
  ];

  const careerTools = [
    { id: 'resume_builder', label: 'Resume Builder', icon: FileText },
    { id: 'colleges', label: 'College Finder', icon: GraduationCap },
    { id: 'scholarships', label: 'Scholarship Finder', icon: Award },
    { id: 'internship_finder', label: 'Internship Finder', icon: Briefcase },
    { id: 'compare', label: 'Career Comparison', icon: GitCompare },
  ];

  const systemSupport = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'admin', label: 'Admin Panel', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'about', label: 'About Us', icon: Info },
    { id: 'contact', label: 'Contact Help', icon: Mail },
  ];

  const dropdownTabIds = [
    ...academicStreams.map(t => t.id),
    ...careerTools.map(t => t.id),
    ...systemSupport.map(t => t.id),
  ];

  const isMoreActive = dropdownTabIds.includes(activeTab);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleTabClick = (tabId: string) => {
    setShowMore(false);
    setIsMobileMenuOpen(false);

    if (tabId === 'settings') {
      setActiveTab('profile');
      if (showToast) {
        showToast('Settings: Configure your boards, classes, and credentials below.', 'info');
      }
    } else if (tabId === 'about') {
      if (showToast) {
        showToast('About Career Insight: Premium Career Discovery Studio v1.1. Designed for South Asian and global students.', 'info');
      }
    } else if (tabId === 'contact') {
      if (showToast) {
        showToast('Support desk: Reach out at support@careerinsight.pro', 'info');
      }
    } else {
      setActiveTab(tabId);
    }
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full border-b border-slate-200/50 bg-white/80 backdrop-blur-xl transition-all duration-300 ${
        isScrolled ? 'shadow-md border-slate-200/80 bg-white/95' : 'shadow-xs bg-white/75'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo / Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group shrink-0" 
            onClick={() => handleTabClick('home')} 
            id="nav-brand"
          >
            <div style={{ backgroundColor: '#b02727' }} className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-violet-800 text-white shadow-lg shadow-indigo-200/50 ring-1 ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:shadow-indigo-300/60">
              <svg className="h-5.5 w-5.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 20h18M3 20v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M9 20v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M15 20v-12a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
                <path d="m19 8-4-4M15 4h4v4" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base font-black tracking-tight text-slate-900 sm:text-lg">
                  Career<span style={{ backgroundColor: '#511212' }} className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Insight</span>
                </span>
                <span className="text-[8px] font-extrabold text-white bg-indigo-600 px-1 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
                  Pro
                </span>
              </div>
              <p className="hidden xs:block text-[9px] text-slate-400 font-bold tracking-wide -mt-0.5">Premium Career Discovery Studio</p>
            </div>
          </div>

          {/* Desktop & Tablet Navigation (Medium to Large Screens >= 768px) */}
          <nav className="hidden md:flex items-center space-x-1" id="nav-desktop-menu">
            {primaryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                   key={tab.id}
                   id={`nav-tab-${tab.id}`}
                   onClick={() => handleTabClick(tab.id)}
                   className={`relative flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all duration-300 cursor-pointer whitespace-nowrap ${
                     isActive
                       ? 'text-indigo-700 font-black'
                       : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                   }`}
                >
                  {isActive && (
                    <motion.span 
                      layoutId="activeTabPill" 
                      className="absolute inset-0 bg-indigo-50/70 border border-indigo-100/50 rounded-lg -z-10" 
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-600 animate-pulse' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}

            {/* Custom "More" Dropdown Button */}
            <div className="relative">
              <button
                onClick={() => setShowMore(!showMore)}
                className={`relative flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-black transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  isMoreActive
                    ? 'text-indigo-700 bg-indigo-50/40 border border-indigo-100/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span>More</span>
                <ChevronDown className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-300 ${showMore ? 'rotate-180 text-indigo-600' : ''}`} />
              </button>

              <AnimatePresence>
                {showMore && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowMore(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-[34rem] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl z-50 grid grid-cols-3 gap-5"
                    >
                      {/* Column 1: Academic Streams */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-1 pb-1.5 border-b border-slate-100">
                          <Binary className="h-3.5 w-3.5 text-indigo-500" />
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Streams</h4>
                        </div>
                        <div className="space-y-1">
                          {academicStreams.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                onClick={() => handleTabClick(tab.id)}
                                className={`w-full text-left flex items-center space-x-2 p-1.5 rounded-lg text-xs transition-all ${
                                  isActive 
                                    ? 'bg-indigo-50/80 font-bold text-indigo-700' 
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                                }`}
                              >
                                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                                <span className="truncate">{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 2: Career Tools */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-1 pb-1.5 border-b border-slate-100">
                          <Wrench className="h-3.5 w-3.5 text-indigo-500" />
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Career Tools</h4>
                        </div>
                        <div className="space-y-1">
                          {careerTools.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                onClick={() => handleTabClick(tab.id)}
                                className={`w-full text-left flex items-center space-x-2 p-1.5 rounded-lg text-xs transition-all ${
                                  isActive 
                                    ? 'bg-indigo-50/80 font-bold text-indigo-700' 
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                                }`}
                              >
                                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                                <span className="truncate">{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 3: Account & Support */}
                      <div className="space-y-3">
                        <div className="flex items-center space-x-1 pb-1.5 border-b border-slate-100">
                          <User className="h-3.5 w-3.5 text-indigo-500" />
                          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Account & Info</h4>
                        </div>
                        <div className="space-y-1">
                          {systemSupport.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.id;
                            return (
                              <button
                                key={tab.id}
                                onClick={() => handleTabClick(tab.id)}
                                className={`w-full text-left flex items-center space-x-2 p-1.5 rounded-lg text-xs transition-all ${
                                  isActive 
                                    ? 'bg-indigo-50/80 font-bold text-indigo-700' 
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                                }`}
                              >
                                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                                <span className="truncate">{tab.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Controls & Mini Widgets (Right Side) */}
          <div className="flex items-center space-x-2.5 shrink-0" id="currency-toggle-container">
            
            {/* Search launcher icon on tablet, full box on desktop */}
            <button 
              className="hidden md:flex lg:hidden items-center justify-center h-9 w-9 text-slate-500 bg-white border border-slate-200/80 hover:border-slate-300 rounded-xl transition-all shadow-3xs cursor-pointer"
              onClick={onOpenSearch || (() => handleTabClick('dashboard'))}
              title="Global Search"
            >
              <Search className="h-4 w-4" />
            </button>

            <button 
              className="hidden lg:flex items-center gap-1.5 text-3xs font-bold text-slate-400 bg-slate-50 border border-slate-200/80 px-2.5 py-1.5 rounded-lg hover:border-slate-300 transition-colors cursor-pointer"
              onClick={onOpenSearch || (() => handleTabClick('dashboard'))}
              title="Global Search"
            >
              <Search className="h-3 w-3 text-slate-400" />
              <span>Search</span>
              <kbd className="px-1 py-0.5 rounded bg-white border border-slate-200 text-[8px]">Ctrl+K</kbd>
            </button>

            {/* Glowing Notifications bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-2 rounded-xl border transition-all cursor-pointer ${
                  showNotifications 
                    ? 'bg-indigo-50 border-indigo-200 text-indigo-600' 
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-700 shadow-3xs'
                }`}
                id="navbar-notification-btn"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-150 bg-white p-4 shadow-xl z-50 space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <h5 className="font-extrabold text-xs text-slate-800">Notifications</h5>
                        {unreadCount > 0 && (
                          <button 
                            onClick={handleMarkAllRead}
                            className="text-4xs font-black text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-0.5 cursor-pointer"
                          >
                            <CheckCircle className="h-2.5 w-2.5" /> Mark all read
                          </button>
                        )}
                      </div>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {notifications.map((n) => (
                          <div 
                            key={n.id} 
                            className={`p-2 rounded-lg text-3xs font-medium leading-relaxed border transition-colors ${
                              n.read 
                                ? 'bg-slate-50/50 border-transparent text-slate-500' 
                                : 'bg-indigo-50/30 border-indigo-100/40 text-slate-700 font-semibold'
                            }`}
                          >
                            {n.text}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Currency selector widget (Visible on Desktop & Tablet) */}
            <div className="hidden md:flex items-center rounded-xl bg-slate-100 p-0.5 text-xs font-semibold shadow-3xs border border-slate-200/50">
              <button
                id="btn-currency-inr"
                onClick={() => setCurrency('INR')}
                className={`px-2 py-1 rounded-lg transition-all text-3xs cursor-pointer ${
                  currency === 'INR'
                    ? 'bg-white text-indigo-600 shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                ₹ INR
              </button>
              <button
                id="btn-currency-usd"
                onClick={() => setCurrency('USD')}
                className={`px-2 py-1 rounded-lg transition-all text-3xs cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-indigo-600 shadow-sm font-black'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                $ USD
              </button>
            </div>

            {/* Premium Authentication Gateway Badge (Visible on Desktop & Tablet) */}
            <div className="hidden md:flex items-center gap-1.5 pl-1.5 border-l border-slate-200">
              {user ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTabClick('profile')}
                    className="relative group focus:outline-none cursor-pointer"
                    title={`Logged in as ${userProfile?.name || user.email}`}
                  >
                    <img
                      src={userProfile?.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                      alt="Student avatar"
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full border-2 border-indigo-100 group-hover:border-indigo-500 transition-all shadow-3xs"
                    />
                    <span className="absolute bottom-0 right-0 block h-2 w-2 rounded-full bg-emerald-400 ring-1 ring-white"></span>
                  </button>
                  <button
                    onClick={onSignOutClick}
                    className="hidden lg:block text-[9px] font-black text-rose-500 hover:text-rose-700 hover:bg-rose-50/70 px-2 py-1.5 rounded-xl border border-transparent hover:border-rose-100 transition-all uppercase tracking-wider cursor-pointer"
                  >
                    Log Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={onSignInClick}
                  className="flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-xs px-3.5 py-1.5 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-sm uppercase tracking-wider cursor-pointer"
                >
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile Hamburger Menu Button (Only Visible on Mobile < 768px) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden items-center justify-center h-9 w-9 rounded-xl border border-slate-200 bg-white text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all shadow-3xs cursor-pointer"
              aria-label="Toggle menu"
            >
              <Menu className="h-5 w-5" />
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu Drawer Overlay (Only on Mobile < 768px) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-slate-950 md:hidden"
            />

            {/* Sidebar Slide-out Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-white shadow-2xl p-6 flex flex-col md:hidden overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                    <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M3 20h18M3 20v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M9 20v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M15 20v-12a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4" />
                    </svg>
                  </div>
                  <span className="font-display font-black text-sm tracking-tight text-slate-900">
                    Navigation
                  </span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mobile Search Bar inside Drawer */}
              <div className="py-4">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    if (onOpenSearch) onOpenSearch();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-xs text-slate-400 font-bold hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Search className="h-3.5 w-3.5 text-slate-400" />
                    <span>Search Pathways & Tools...</span>
                  </span>
                  <kbd className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[8px]">Ctrl+K</kbd>
                </button>
              </div>

              {/* Navigation Links Accordion */}
              <div className="flex-1 space-y-5 py-2">
                {/* Primary Section */}
                <div className="space-y-1">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Main Sections</h5>
                  <div className="space-y-1">
                    {primaryTabs.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabClick(tab.id)}
                          className={`w-full flex items-center space-x-3 p-2.5 rounded-xl text-sm font-bold transition-all ${
                            isActive
                              ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10 font-extrabold'
                              : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <Icon className={`h-4.5 w-4.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Academic Streams Section */}
                <div className="space-y-1">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Academic Streams</h5>
                  <div className="grid grid-cols-1 gap-1">
                    {academicStreams.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabClick(tab.id)}
                          className={`w-full flex items-center space-x-3 p-2 rounded-xl text-xs font-semibold transition-all ${
                            isActive
                              ? 'bg-indigo-50 text-indigo-700 font-bold'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Career Tools Section */}
                <div className="space-y-1">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Career Tools</h5>
                  <div className="grid grid-cols-1 gap-1">
                    {careerTools.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabClick(tab.id)}
                          className={`w-full flex items-center space-x-3 p-2 rounded-xl text-xs font-semibold transition-all ${
                            isActive
                              ? 'bg-indigo-50 text-indigo-700 font-bold'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Account & Information Section */}
                <div className="space-y-1">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2 mb-2">Account & Support</h5>
                  <div className="grid grid-cols-1 gap-1">
                    {systemSupport.map((tab) => {
                      const Icon = tab.icon;
                      const isActive = activeTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => handleTabClick(tab.id)}
                          className={`w-full flex items-center space-x-3 p-2 rounded-xl text-xs font-semibold transition-all ${
                            isActive
                              ? 'bg-indigo-50 text-indigo-700 font-bold'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                          }`}
                        >
                          <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>

              {/* Mobile Drawer Footer: Profile / Sign-In & Currency Selector */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                
                {/* Currency selector inside drawer */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Display Currency</span>
                  <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                    <button
                      onClick={() => setCurrency('INR')}
                      className={`py-2 rounded-lg transition-all text-xs font-bold cursor-pointer ${
                        currency === 'INR'
                          ? 'bg-white text-indigo-600 shadow-xs font-black'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      ₹ INR
                    </button>
                    <button
                      onClick={() => setCurrency('USD')}
                      className={`py-2 rounded-lg transition-all text-xs font-bold cursor-pointer ${
                        currency === 'USD'
                          ? 'bg-white text-indigo-600 shadow-xs font-black'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      $ USD
                    </button>
                  </div>
                </div>

                {/* Account Actions inside Drawer */}
                <div className="pt-2">
                  {user ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-2 bg-slate-50/70 border border-slate-100 rounded-2xl">
                        <img
                          src={userProfile?.photo || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'}
                          alt="Student avatar"
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 rounded-full border border-indigo-100"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-black text-slate-900 truncate">{userProfile?.name || 'Student'}</p>
                          <p className="text-[10px] text-slate-400 font-bold truncate">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          if (onSignOutClick) onSignOutClick();
                        }}
                        className="w-full flex items-center justify-center p-3 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 font-extrabold text-xs uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        if (onSignInClick) onSignInClick();
                      }}
                      className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-extrabold text-xs p-3 rounded-xl transition-all shadow-md shadow-indigo-600/10 uppercase tracking-wider cursor-pointer"
                    >
                      Sign In to Account
                    </button>
                  )}
                </div>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  );
}
