import React from 'react';
import { 
  Bot, 
  Wind, 
  Headphones, 
  Smile, 
  BookOpen, 
  Sparkles, 
  ShieldAlert, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  Clock,
  Heart
} from 'lucide-react';
import { TabType } from '../types';

interface ServicesPageProps {
  onSelectTab: (tab: TabType) => void;
  onOpenCrisis: () => void;
  isPremium: boolean;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onSelectTab,
  onOpenCrisis,
  isPremium
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          Mental Relief Services
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Comprehensive Mental Health & Wellness Services
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Explore evidence-based therapeutic services designed to bring immediate solace, cultivate mental resilience, and support you 24/7.
        </p>
      </div>

      {/* Primary Highlighted Service: AI THERAPIST (AURA CHATBOT) */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-teal-700/50">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-amber-400/20 text-amber-300 border border-amber-300/30 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 fill-current" />
                Featured Service
              </span>
              <span className="px-3 py-1 bg-white/10 text-teal-200 border border-white/20 rounded-full text-xs font-semibold">
                {isPremium ? '✨ Premium Active' : '2 Minutes Free Session • ₹150 for Unlimited'}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                <Bot className="w-6 h-6 text-teal-200" />
              </div>
              <span>AI Therapist (Aura Chatbot)</span>
            </h2>

            <p className="text-sm sm:text-base text-teal-100/90 leading-relaxed">
              Connect immediately with our compassionate <strong>Aura AI Therapist</strong>. Whether you are facing acute anxiety, overwhelming stress, insomnia, or just need a safe confidential ear, Aura provides personalized Cognitive Behavioral guidance and grounding techniques.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-teal-100 pt-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Confidential & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Instant 24/7 Availability</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                <span>Empathetic CBT Guidance</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={() => onSelectTab('ai-therapist')}
              className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-2.5 text-base"
            >
              <span>Launch AI Therapist</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <span className="text-center text-xs text-teal-200/80">
              {isPremium ? 'Unlimited access unlocked' : 'Try 2 minutes free trial now'}
            </span>
          </div>
        </div>
      </div>

      {/* Additional Services Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <span>Other Calming Wellness Services</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Service 2: Guided Breathing & Somatics */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center">
                <Wind className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                Guided Breathing & Calm Tools
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Evidence-based somatic exercises including Box Breathing (4-4-4-4), 4-7-8 relaxing breath, and 5-4-3-2-1 sensory grounding.
              </p>
            </div>
            <button
              onClick={() => onSelectTab('calm-tools')}
              className="w-full py-2.5 px-4 rounded-xl border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/50 font-semibold text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>Open Calm Tools</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 3: Acoustic Soundscapes */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                Synthesized Soundscapes
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Real-time Web Audio nature sounds including gentle rain, rolling ocean waves, 432Hz singing bowls, and soothing brown noise.
              </p>
            </div>
            <button
              onClick={() => onSelectTab('soundscapes')}
              className="w-full py-2.5 px-4 rounded-xl border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 font-semibold text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>Listen to Soundscapes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 4: Daily Mood Tracker */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                <Smile className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                Daily Mood & Energy Tracker
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Log feelings, monitor energy levels, track emotional triggers, and view your 7-day trajectory chart stored securely on device.
              </p>
            </div>
            <button
              onClick={() => onSelectTab('mood')}
              className="w-full py-2.5 px-4 rounded-xl border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 font-semibold text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>Track Your Mood</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 5: Gratitude Journal */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                Three Good Things Journal
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Cultivate positive neurological habits with daily gratitude recording, reflective writing prompts, and text export.
              </p>
            </div>
            <button
              onClick={() => onSelectTab('journal')}
              className="w-full py-2.5 px-4 rounded-xl border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/50 font-semibold text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>Open Journal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 6: Daily Self-Care Challenges */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-800 dark:text-white">
                Daily Wellness Micro-Habits
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete 3 small, achievable mindfulness challenges each day to build daily consistency and steady your nervous system.
              </p>
            </div>
            <button
              onClick={() => onSelectTab('challenges')}
              className="w-full py-2.5 px-4 rounded-xl border border-cyan-200 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/50 font-semibold text-xs transition flex items-center justify-center gap-1.5"
            >
              <span>View Challenges</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Service 7: Immediate Crisis Support */}
          <div className="bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/60 text-rose-700 dark:text-rose-300 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-rose-900 dark:text-rose-200">
                24/7 Crisis & Emergency Help
              </h4>
              <p className="text-xs sm:text-sm text-rose-800/80 dark:text-rose-300/80 leading-relaxed">
                Immediate access to free, confidential human counselors via 988 Lifeline, Crisis Text Line 741741, and global directories.
              </p>
            </div>
            <button
              onClick={onOpenCrisis}
              className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-sm flex items-center justify-center gap-1.5"
            >
              <span>Get Immediate Crisis Help</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
