import React, { useState, useRef, useEffect } from 'react';
import { 
  Heart, 
  ChevronDown, 
  ClipboardCheck, 
  Bot, 
  Activity, 
  PhoneCall, 
  Eye, 
  EyeOff, 
  User, 
  Menu, 
  X,
  Sparkles,
  Bell
} from 'lucide-react';
import { ViewTab, UserProfile } from '../types';

interface NavbarProps {
  currentView: ViewTab;
  onNavigate: (view: ViewTab) => void;
  onOpenCrisis: () => void;
  privacyBlur: boolean;
  onTogglePrivacyBlur: () => void;
  user: UserProfile | null;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onSignOut: () => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenCrisis,
  privacyBlur,
  onTogglePrivacyBlur,
  user,
  onOpenAuth,
  onSignOut,
  onOpenNotifications,
  unreadNotificationsCount = 0
}) => {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 200);
  };

  const handleNavClick = (view: ViewTab) => {
    onNavigate(view);
    setServicesOpen(false);
    setMobileMenuOpen(false);
  };

  const isServicesActive = currentView === 'assessment' || currentView === 'chat' || currentView === 'dashboard';

  return (
    <>
      {/* Topmost Clinical Crisis Notice Bar */}
      <div className="w-full bg-stone-900 text-stone-200 text-[11px] py-1.5 px-4 border-b border-stone-800 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-stone-300">Confidential clinical portal with local storage encryption</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenCrisis}
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <PhoneCall className="w-3 h-3" />
              <span>Crisis: 988 (24/7 Free)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-stone-50/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-800 to-emerald-700 flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform">
              <Heart className="w-5 h-5 text-teal-100" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                  Mental Relief
                </span>
                <span className="hidden md:inline-block text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200/50">
                  Care
                </span>
              </div>
              <span className="text-[10px] text-stone-500 hidden sm:block -mt-0.5">
                Compassionate Psychotherapy & Somatic Wellness
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Home */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'home'
                  ? 'bg-teal-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                  isServicesActive
                    ? 'bg-teal-900 text-white shadow-xs'
                    : servicesOpen
                    ? 'bg-stone-200/70 text-stone-900'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
                }`}
                aria-expanded={servicesOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {servicesOpen && (
                <div 
                  className="absolute top-full left-0 mt-1.5 w-80 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-stone-200 p-2 z-50 animate-fade-in text-left"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="px-3 py-1.5 border-b border-stone-100 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800">
                      Clinical Care & Diagnostics
                    </span>
                    <span className="text-[10px] text-stone-400">3 Services</span>
                  </div>

                  <div className="py-1 space-y-1">
                    {/* Assessment */}
                    <button
                      onClick={() => handleNavClick('assessment')}
                      className={`w-full p-2.5 rounded-xl transition-all flex items-start gap-3 text-left cursor-pointer ${
                        currentView === 'assessment'
                          ? 'bg-teal-50 border border-teal-200/80 text-teal-950'
                          : 'hover:bg-stone-100/80 text-stone-700'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-teal-100/70 text-teal-800 shrink-0 mt-0.5">
                        <ClipboardCheck className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-stone-900">Clinical Assessment</span>
                          {currentView === 'assessment' && <span className="w-1.5 h-1.5 rounded-full bg-teal-700" />}
                        </div>
                        <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                          Standardized psych evaluation, somatic symptoms & tailored recovery plan.
                        </p>
                      </div>
                    </button>

                    {/* AI Therapist (The Botpress Chatbot) */}
                    <button
                      onClick={() => handleNavClick('chat')}
                      className={`w-full p-2.5 rounded-xl transition-all flex items-start gap-3 text-left cursor-pointer ${
                        currentView === 'chat'
                          ? 'bg-teal-50 border border-teal-200/80 text-teal-950 ring-1 ring-teal-500/30'
                          : 'hover:bg-stone-100/80 text-stone-700'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-emerald-100/70 text-emerald-800 shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-stone-900">AI Therapist</span>
                            <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-800">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Live 24/7
                            </span>
                          </div>
                          {currentView === 'chat' && <span className="w-1.5 h-1.5 rounded-full bg-teal-700" />}
                        </div>
                        <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                          Compassionate somatic grounding & Cognitive Behavioral Therapy dialog (Aura Chatbot).
                        </p>
                      </div>
                    </button>

                    {/* Track Progress */}
                    <button
                      onClick={() => handleNavClick('dashboard')}
                      className={`w-full p-2.5 rounded-xl transition-all flex items-start gap-3 text-left cursor-pointer ${
                        currentView === 'dashboard'
                          ? 'bg-teal-50 border border-teal-200/80 text-teal-950'
                          : 'hover:bg-stone-100/80 text-stone-700'
                      }`}
                    >
                      <div className="p-2 rounded-lg bg-teal-100/70 text-teal-800 shrink-0 mt-0.5">
                        <Activity className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-stone-900">Track Progress</span>
                          {currentView === 'dashboard' && <span className="w-1.5 h-1.5 rounded-full bg-teal-700" />}
                        </div>
                        <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                          Private clinical dashboard, mood history, symptom logs & milestones.
                        </p>
                      </div>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Daily Routines */}
            <button
              onClick={() => handleNavClick('routine')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'routine'
                  ? 'bg-teal-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              <span>Daily Routines</span>
            </button>

            {/* Plans (₹150) */}
            <button
              onClick={() => handleNavClick('plans')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'plans'
                  ? 'bg-teal-900 text-white shadow-xs'
                  : 'text-teal-800 bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200'
              }`}
            >
              <span>Plans (₹150)</span>
            </button>

            {/* About */}
            <button
              onClick={() => handleNavClick('about')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                currentView === 'about'
                  ? 'bg-teal-900 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
              }`}
            >
              About
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Real Payment Notification Bell */}
            {onOpenNotifications && (
              <button
                onClick={onOpenNotifications}
                title="Real Payment Notifications Feed"
                className="relative p-2 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Payment Notifications"
              >
                <Bell className="w-4 h-4 text-stone-700 dark:text-stone-300" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-rose-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-xs animate-pulse">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>
            )}

            {/* Privacy Blur Toggle */}
            <button
              onClick={onTogglePrivacyBlur}
              title={privacyBlur ? "Disable Privacy Blur" : "Enable Privacy Blur (Blurs Sensitive Health Data)"}
              className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                privacyBlur
                  ? 'bg-amber-100 border-amber-300 text-amber-900'
                  : 'border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
            >
              {privacyBlur ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>

            {/* User / Sign In Button */}
            {user ? (
              <div className="flex items-center gap-1.5">
                <div 
                  className="flex items-center gap-2 px-3 py-1.5 bg-stone-100 border border-stone-200 rounded-xl"
                  title={`Logged in as ${user.name} (${user.email})`}
                >
                  <div className="w-6 h-6 rounded-full bg-teal-700 text-white flex items-center justify-center text-[10px] font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-stone-800 hidden sm:inline">
                    {user.name.split(' ')[0]}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onSignOut}
                  title="Sign out of account"
                  className="px-2 py-1.5 text-[11px] font-medium text-stone-500 hover:text-stone-800 rounded-lg hover:bg-stone-100 transition cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenAuth('signin')}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-stone-200/80 hover:bg-stone-200 text-stone-800 transition cursor-pointer flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign In</span>
                </button>
              </div>
            )}

            {/* Crisis Button */}
            <button
              onClick={onOpenCrisis}
              className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>988 Help</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl lg:hidden border border-stone-200 text-stone-700 hover:bg-stone-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-2 animate-fade-in shadow-xl max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition ${
                currentView === 'home' ? 'bg-teal-900 text-white' : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              Home
            </button>

            <div className="pt-2 border-t border-stone-100">
              <span className="text-[10px] uppercase font-bold tracking-wider text-teal-800 px-4 mb-1 block">
                Services
              </span>

              {/* Assessment */}
              <button
                onClick={() => handleNavClick('assessment')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-medium transition flex items-center gap-2.5 ${
                  currentView === 'assessment' ? 'bg-teal-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <ClipboardCheck className="w-4 h-4 text-teal-600" />
                <span>Clinical Assessment</span>
              </button>

              {/* AI Therapist */}
              <button
                onClick={() => handleNavClick('chat')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-bold transition flex items-center justify-between ${
                  currentView === 'chat' ? 'bg-teal-900 text-white' : 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 text-emerald-700" />
                  <span>AI Therapist (Aura Chatbot)</span>
                </div>
                <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900">
                  Live 24/7
                </span>
              </button>

              {/* Track Progress */}
              <button
                onClick={() => handleNavClick('dashboard')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-medium transition flex items-center gap-2.5 ${
                  currentView === 'dashboard' ? 'bg-teal-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <Activity className="w-4 h-4 text-teal-600" />
                <span>Track Progress</span>
              </button>
            </div>

            <div className="pt-2 border-t border-stone-100 space-y-1">
              <button
                onClick={() => handleNavClick('routine')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition ${
                  currentView === 'routine' ? 'bg-teal-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                Daily Routines
              </button>

              <button
                onClick={() => handleNavClick('plans')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition ${
                  currentView === 'plans' ? 'bg-teal-900 text-white' : 'text-teal-800 bg-teal-50'
                }`}
              >
                Plans (₹150)
              </button>

              <button
                onClick={() => handleNavClick('about')}
                className={`w-full px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition ${
                  currentView === 'about' ? 'bg-teal-900 text-white' : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                About
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
