import React, { useState } from 'react';
import { 
  ArrowRight, 
  Bot, 
  Calendar, 
  ShieldCheck, 
  Activity, 
  PhoneCall, 
  Maximize2, 
  Copy, 
  Check, 
  RefreshCw, 
  ClipboardCheck, 
  Lock
} from 'lucide-react';
import { ViewTab, UserProfile, Affirmation } from '../types';

interface HeroSectionProps {
  onNavigate: (view: ViewTab) => void;
  onOpenBreathingModal: () => void;
  onOpenArtworkModal: () => void;
  user: UserProfile | null;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
}

const AFFIRMATIONS: Affirmation[] = [
  {
    theme: "Somatic Courage",
    quote: "You don’t have to carry every burden at once. You only need to navigate this single present breath.",
    author: "Clinical Mindfulness Insight"
  },
  {
    theme: "Healing Trajectory",
    quote: "Healing is not linear, but every time you choose kindness toward yourself, you are moving forward.",
    author: "Compassion-Focused Therapy"
  },
  {
    theme: "Resilience & Capacity",
    quote: "Your strength isn’t measured by avoiding tears or fear; it is defined by continuing to take gentle breaths anyway.",
    author: "Trauma-Informed Somatics"
  },
  {
    theme: "Mindful Perspective",
    quote: "You are not your thoughts; you are the calm, grounded awareness observing them.",
    author: "Cognitive Mindfulness Principle"
  },
  {
    theme: "Self-Compassion",
    quote: "Even the heaviest storm eventually runs out of rain. Be tender with your heart today.",
    author: "Polyvagal Equilibrium Practice"
  },
  {
    theme: "Rest & Renewal",
    quote: "Rest is not a prize earned by exhaustion. Rest is your body’s birthright and the foundation of healing.",
    author: "Somatic Restorative Care"
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenBreathingModal,
  onOpenArtworkModal,
  user,
  onOpenAuth
}) => {
  const [affirmationIdx, setAffirmationIdx] = useState(0);
  const [isCopied, setIsCopied] = useState(false);
  const [isFistAnimated, setIsFistAnimated] = useState(false);

  const activeAffirmation = AFFIRMATIONS[affirmationIdx];

  const handleCycleAffirmation = () => {
    setIsFistAnimated(true);
    setTimeout(() => setIsFistAnimated(false), 200);
    setAffirmationIdx((prev) => (prev + 1) % AFFIRMATIONS.length);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${activeAffirmation.quote}" — ${activeAffirmation.author}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      
      {/* Hero Header Section */}
      <section className="relative w-full max-w-full overflow-hidden pt-8 pb-14 lg:pt-12 lg:pb-20 bg-gradient-to-b from-stone-50 via-stone-100/70 to-stone-50 border-b border-stone-200">
        {/* Smooth subtle ambient glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-gradient-to-b from-teal-100/30 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          
          {/* Top Pill & Headline */}
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-8">
            {user ? (
              <div 
                onClick={() => onNavigate('routine')}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 shadow-xs text-xs font-medium text-emerald-900 cursor-pointer hover:bg-emerald-100 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Account Connected: <strong>{user.name}</strong> ({user.email})</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-700" />
              </div>
            ) : (
              <button 
                type="button"
                onClick={() => onOpenAuth('signin')}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 shadow-xs text-xs font-medium text-teal-800 cursor-pointer hover:bg-teal-100 transition-colors"
              >
                <Lock className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Sign in or create account required before clinical assessment, chat & daily routines</span>
                <ArrowRight className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              </button>
            )}

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-[1.12]">
              You Don’t Have to Carry It Alone.{' '}
              <span className="italic font-normal text-teal-800 block sm:inline">
                Reconnect With Your Grounding.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-stone-600 font-sans leading-relaxed max-w-2xl mx-auto">
              A safe, non-judgmental space offering clinical symptom evaluation, compassionate AI therapy conversations, evidence-based somatic exercises, and a structured daily routine to rebuild your peace.
            </p>
          </div>

          {/* Large Hero Card with Sacred Polygon Unity Hands Image & Affirmation Fist */}
          <div className="w-full max-w-5xl mx-auto mb-10">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-white">
              
              {/* Unity Image Banner */}
              <div 
                onClick={onOpenArtworkModal}
                className="aspect-[16/9] sm:aspect-[21/9] w-full min-h-[220px] sm:min-h-[340px] relative bg-stone-200 overflow-hidden cursor-pointer group"
                title="Click to view full image and meditation details"
              >
                <img 
                  src="/therapy_hero_unity.jpg" 
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.includes('therapy_hero_unity.jpg')) {
                      target.src = '/assets/therapy_hero_unity_1791733846958-C1e4Lq0W.jpg';
                    }
                  }}
                  alt="Community unity hands joined in a sacred polygon circle representing mutual mental health support"
                  decoding="async"
                  loading="eager"
                  className="w-full h-full object-cover object-center filter saturate-[0.98] contrast-[1.02] transition-transform duration-500 group-hover:scale-[1.02] block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

                {/* Badge Top Left */}
                <div className="absolute top-4 left-4 sm:top-6 sm:left-6 bg-stone-900/85 backdrop-blur-xs text-white px-4 py-2 rounded-xl border border-white/20 text-xs sm:text-sm font-medium flex items-center gap-2 shadow-md">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>The Circle of Healing • You Are Held</span>
                </div>

                {/* Enlarge Top Right */}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-black/75 hover:bg-teal-700 text-white text-[11px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Enlarge Artwork</span>
                </div>

                {/* Bottom Quote */}
                <div className="absolute bottom-3 left-4 sm:bottom-4 sm:left-6 text-white text-xs sm:text-sm font-light tracking-wide drop-shadow pointer-events-none">
                  &ldquo;Every hand joined signifies that courage begins when we lean on one another.&rdquo;
                </div>
              </div>

              {/* Lower Section: Tap the Fist for Strength Affirmation */}
              <div className="p-5 sm:p-7 bg-stone-900 text-white relative">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  
                  {/* Left: Fist Action */}
                  <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center gap-4 text-center sm:text-left lg:text-center border-b lg:border-b-0 lg:border-r border-stone-800 pb-5 lg:pb-0 lg:pr-6">
                    <button
                      type="button"
                      onClick={handleCycleAffirmation}
                      title="Click the fist to channel strength and cycle uplifting affirmations"
                      className="relative cursor-pointer focus:outline-none rounded-2xl"
                    >
                      <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-400 to-teal-400 p-[2px] shadow-md transition-transform duration-150 ${isFistAnimated ? 'scale-90 rotate-[-12deg]' : 'hover:scale-105'}`}>
                        <div className="w-full h-full bg-stone-900 rounded-[14px] flex flex-col items-center justify-center p-2 relative overflow-hidden">
                          <span className="text-3xl sm:text-4xl select-none">✊</span>
                          <span className="text-[10px] font-bold tracking-wider uppercase text-amber-300 mt-0.5">Inner Strength</span>
                        </div>
                      </div>
                    </button>

                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white">Tap the Fist for Strength</h3>
                      <p className="text-xs text-stone-400 max-w-xs mt-0.5">
                        Click the fist to summon an uplifting affirmation and reset your mindset.
                      </p>
                      <button
                        type="button"
                        onClick={handleCycleAffirmation}
                        className="mt-2 inline-flex items-center gap-1 text-xs text-teal-300 hover:text-teal-200 font-medium transition-colors cursor-pointer"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Cycle Affirmations</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Dynamic Affirmation Quote */}
                  <div className="lg:col-span-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 bg-amber-400/15 px-2.5 py-0.5 rounded-full border border-amber-400/30">
                        {activeAffirmation.theme}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="text-stone-400 hover:text-white p-1 rounded-sm cursor-pointer transition-colors"
                          title="Copy affirmation text"
                        >
                          {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={handleCycleAffirmation}
                          className="text-stone-400 hover:text-white p-1 rounded-sm cursor-pointer transition-colors"
                          title="Next affirmation"
                        >
                          <RefreshCw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <blockquote className="font-serif text-lg sm:text-xl lg:text-2xl text-stone-100 font-normal italic leading-snug my-2">
                      &ldquo;{activeAffirmation.quote}&rdquo;
                    </blockquote>

                    <div className="text-xs text-stone-400 font-sans tracking-wide">
                      — {activeAffirmation.author}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Main Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
            <button
              type="button"
              onClick={() => onNavigate('assessment')}
              className="px-6 py-3.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-medium shadow-md shadow-teal-900/15 hover:shadow-lg transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>Begin Free Clinical Assessment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Talk to Aura (AI Therapist) */}
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 font-medium shadow-xs hover:shadow-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4 text-teal-700" />
              <span>Talk to Aura (AI Therapist)</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('routine')}
              className="px-5 py-3.5 rounded-xl bg-stone-200/70 hover:bg-stone-200 text-stone-700 font-medium text-sm transition-all flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-stone-600" />
              <span>Daily Routine & Progress</span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-stone-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
              <span>100% Client-Side Private (Zero Tracking)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-teal-700" />
              <span>Clinically-Informed CBT & Somatics</span>
            </span>
            <span className="flex items-center gap-1.5">
              <PhoneCall className="w-3.5 h-3.5 text-teal-700" />
              <span>Immediate Urgency Triage & 988 Links</span>
            </span>
          </div>
        </div>
      </section>

      {/* 60s Box Breathing Immediate Relief Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-900 via-stone-900 to-teal-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-teal-800/40">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-teal-300">
              Immediate Nervous System Relief
            </span>
            <h3 className="text-2xl font-serif font-bold text-white">
              Feeling Overwhelmed Right Now?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
              Take 60 seconds with our interactive 4-4-4-4 Box Breathing visual pacer. Stimulates the parasympathetic vagus nerve to slow down racing pulses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBreathingModal}
              className="px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-stone-950 font-bold text-xs transition-colors cursor-pointer shadow-md"
            >
              Start 60s Box Breathing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('assessment')}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Clinical Assessment
            </button>
          </div>
        </div>
      </section>

      {/* Three Core Clinical Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-1">
            Evidence-Based Care Pathways
          </p>
          <h2 className="text-3xl font-serif font-bold text-stone-900">
            Comprehensive Mental Support
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Clinical Symptom Evaluation */}
          <div
            onClick={() => onNavigate('assessment')}
            className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-teal-400 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <ClipboardCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-900 mb-2">
              Clinical Symptom Evaluation
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              Clinically structured diagnostic intake covering mood, autonomic hyperarousal, insomnia, and allostatic load with personalized routine generation.
            </p>
            <span className="text-xs font-semibold text-teal-800 flex items-center gap-1 group-hover:gap-2 transition-all">
              <span>Take Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 2: Aura AI Therapist Chat */}
          <div
            onClick={() => onNavigate('chat')}
            className="p-6 bg-white rounded-2xl border-2 border-emerald-500/40 hover:border-emerald-500 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-900 mb-2 flex items-center justify-between">
              <span>Aura AI Therapist Chat</span>
              <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Live 24/7
              </span>
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              Confidential, trauma-informed conversational support with empathetic tone options, voice speech synthesis, and integrated somatic exercises.
            </p>
            <span className="text-xs font-semibold text-teal-800 flex items-center gap-1 group-hover:gap-2 transition-all">
              <span>Open Confidential Chat</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Card 3: Daily Routines & Streaks */}
          <div
            onClick={() => onNavigate('routine')}
            className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-teal-400 shadow-sm hover:shadow-md transition-all cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-serif font-bold text-stone-900 mb-2">
              Daily Routines & Streaks
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed mb-4">
              Morning, afternoon, and evening nervous system regulation habits with streak tracking and mood trend trajectory dashboard.
            </p>
            <span className="text-xs font-semibold text-teal-800 flex items-center gap-1 group-hover:gap-2 transition-all">
              <span>View Today&apos;s Routine</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
