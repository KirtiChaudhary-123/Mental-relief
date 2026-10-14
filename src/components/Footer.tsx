import React from 'react';
import { Heart, ShieldCheck, Lock, ExternalLink, Bot, PhoneCall } from 'lucide-react';
import { ViewTab } from '../types';
import { BOTPRESS_CHATBOT_URL } from './AuraChatbot';

interface FooterProps {
  onNavigate: (view: ViewTab) => void;
  onOpenCrisis: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCrisis }) => {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white text-stone-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-teal-800 text-white flex items-center justify-center font-bold">
                <Heart className="w-4 h-4 fill-white/20" />
              </div>
              <span className="font-serif font-bold text-lg text-stone-900">
                Mental Relief
              </span>
              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200/50">
                Care
              </span>
            </div>
            <p className="text-stone-500 text-xs leading-relaxed max-w-md font-sans">
              Compassionate mental health platform featuring clinical assessments, 24/7 AI therapist consultation, personalized daily routines, recovery tracking, and evidence-based somatic regulation.
            </p>
            <div className="flex items-center gap-4 text-[11px] text-stone-400 pt-1">
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-teal-700" />
                Zero Tracking or Ads
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Local Storage Encryption
              </span>
            </div>
          </div>

          {/* Clinical Navigation */}
          <div className="space-y-2">
            <h4 className="font-bold uppercase tracking-wider text-[11px] text-stone-800">
              Clinical Services
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <button
                  onClick={() => onNavigate('assessment')}
                  className="hover:text-teal-800 transition cursor-pointer"
                >
                  Clinical Assessment (GAD-7)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('chat')}
                  className="hover:text-teal-800 transition flex items-center gap-1 text-teal-800 font-semibold cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5 text-teal-700" />
                  <span>AI Therapist (Aura Chatbot)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('routine')}
                  className="hover:text-teal-800 transition cursor-pointer"
                >
                  Daily Regulation Routines
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('plans')}
                  className="hover:text-teal-800 transition cursor-pointer"
                >
                  Care Plans (₹150 Offer)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-teal-800 transition cursor-pointer"
                >
                  Our Clinical Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Emergency Lifeline */}
          <div className="space-y-2">
            <h4 className="font-bold uppercase tracking-wider text-[11px] text-stone-800">
              Emergency & Crisis
            </h4>
            <p className="text-[11px] leading-relaxed text-stone-500 font-sans">
              Mental Relief is an adjunct wellness platform and not a replacement for acute emergency clinical hospitalization.
            </p>
            <div className="pt-2 space-y-1">
              <button
                onClick={onOpenCrisis}
                className="text-xs font-bold text-rose-700 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call or Text 988 Lifeline</span>
              </button>
              <a
                href={BOTPRESS_CHATBOT_URL}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-teal-800 hover:underline flex items-center gap-1 mt-1 font-medium"
              >
                <span>Direct Botpress Chat Window</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-stone-200 text-[11px] text-stone-400 flex flex-wrap items-center justify-between gap-3 font-sans">
          <span>&copy; {new Date().getFullYear()} Mental Relief. Psychotherapy & Somatic Wellness. All rights reserved.</span>
          <span>Breathe gently. One breath, one step at a time.</span>
        </div>
      </div>
    </footer>
  );
};
