import React from 'react';
import { 
  Bot, 
  Wind, 
  Headphones, 
  Smile, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  Heart,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { TabType } from '../types';

interface HomePageProps {
  onSelectTab: (tab: TabType) => void;
  onOpenCrisis: () => void;
  isPremium: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectTab,
  onOpenCrisis,
  isPremium
}) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-300">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl border border-teal-800/40">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-teal-200">
            <Heart className="w-3.5 h-3.5 fill-teal-200 text-teal-200" />
            <span>Your Safe Sanctuary for Anxiety & Mental Relief</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
            Find calm, release anxiety, and regain your peace.
          </h1>

          <p className="text-sm sm:text-lg text-teal-100/90 leading-relaxed font-normal">
            Welcome to Mental Relief. Explore our specialized services, or open <strong>Services → AI Therapist</strong> to chat in private with our empathetic Aura AI companion.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onSelectTab('ai-therapist')}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center gap-2.5 text-base"
            >
              <Bot className="w-5 h-5 text-slate-950" />
              <span>Talk to AI Therapist (Aura)</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={() => onSelectTab('services')}
              className="px-6 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold rounded-2xl transition text-sm flex items-center gap-2"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-teal-200/90 border-t border-white/10">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-300" />
              {isPremium ? 'Lifetime Premium Active' : '2-Min Free AI Therapist Trial'}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-300" />
              ₹150 for Unlimited Access
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-300" />
              Private & No Tracking
            </span>
          </div>
        </div>
      </div>

      {/* Services Showcase Cards */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-wider text-teal-700 dark:text-teal-400">
              Wellness Suite
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Popular Services & Tools
            </h2>
          </div>
          <button
            onClick={() => onSelectTab('services')}
            className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Browse all services</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: AI Therapist (Aura) */}
          <div 
            onClick={() => onSelectTab('ai-therapist')}
            className="group cursor-pointer bg-gradient-to-b from-teal-50 to-white dark:from-slate-900 dark:to-slate-900 border-2 border-teal-500/40 hover:border-teal-500 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md">
                  <Bot className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300">
                  Services &gt; AI Therapist
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition">
                AI Therapist (Aura Chatbot)
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Connect with our empathetic conversational AI therapist. Enjoy a 2-minute free session, then unlock unlimited 24/7 lifetime guidance for ₹150.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400">
              <span>Start Session Now</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Guided Calm Tools */}
          <div 
            onClick={() => onSelectTab('calm-tools')}
            className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-teal-700 dark:text-teal-300 flex items-center justify-center">
                <Wind className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition">
                Guided Breathing & Grounding
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Interactive Box Breathing (4-4-4-4), 4-7-8 relaxing breath, 5-4-3-2-1 sensory grounding, and body scan tension release.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400">
              <span>Try Calm Tools</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: Ambient Soundscapes */}
          <div 
            onClick={() => onSelectTab('soundscapes')}
            className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-teal-700 dark:group-hover:text-teal-300 transition">
                Acoustic Soundscapes
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Client-side synthesized rain, ocean surf, 432Hz singing bowl drone, and deep brown noise with built-in sleep timer.
              </p>
            </div>
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-teal-700 dark:text-teal-400">
              <span>Play Soundscapes</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </div>

      {/* Trust & Safe Space Banner */}
      <div className="bg-slate-100/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-base text-slate-900 dark:text-white">
              Private, Safe, and Always Ready
            </h4>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Your conversations, journal entries, and mood logs stay safely in your browser. No ads, no data selling.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenCrisis}
          className="shrink-0 px-4 py-2.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300 rounded-xl text-xs font-bold hover:bg-rose-100 transition"
        >
          Immediate Crisis Helplines (988)
        </button>
      </div>
    </div>
  );
};
