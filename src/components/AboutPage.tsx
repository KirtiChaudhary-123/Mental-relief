import React from 'react';
import { Heart, ShieldCheck, Activity, Bot, ArrowRight } from 'lucide-react';
import { ViewTab } from '../types';

interface AboutPageProps {
  onNavigate: (view: ViewTab) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 w-full animate-fade-in">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold">
          <Heart className="w-3.5 h-3.5 text-teal-700" />
          <span>Our Clinical Mission & Ethics</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
          Democratizing Compassionate Mental Health & Somatic Care
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-sans max-w-2xl mx-auto">
          Mental Relief was created to bridge the critical gap between overwhelming mental distress and accessible, high-fidelity therapeutic care. We believe evidence-based cognitive and nervous system tools should be immediate, confidential, and accessible to everyone.
        </p>
      </div>

      {/* Core Philosophy Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold">
            <Activity className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900">
            Somatic Regulation
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Grounding begins in the physical body. Grounded in Polyvagal Theory, our exercises engage the vagus nerve to down-regulate acute adrenaline and bring the autonomic nervous system back to baseline.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
            <Bot className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900">
            Trauma-Informed AI
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Our Aura AI Therapist is programmed with empathetic non-violent communication and Cognitive Behavioral Therapy tenets, offering unconditional positive regard without judgment.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-serif font-bold text-stone-900">
            Client-Side Privacy
          </h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Your assessments, emotional notes, and clinical evaluations remain your sovereign property. We deploy client-side encryption and never sell health data to third-party ad networks.
          </p>
        </div>
      </div>

      {/* Action banner */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-teal-900 via-stone-900 to-teal-950 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-xl font-serif font-bold text-white">
            Ready to reconnect with your calm?
          </h3>
          <p className="text-xs text-stone-300">
            Begin with a free clinical assessment or talk directly to Aura AI Therapist.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigate('chat')}
            className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold rounded-xl text-xs transition cursor-pointer flex items-center gap-2"
          >
            <Bot className="w-4 h-4" />
            <span>Talk to Aura</span>
          </button>
        </div>
      </div>
    </div>
  );
};
