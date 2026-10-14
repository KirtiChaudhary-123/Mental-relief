import React from 'react';
import { 
  Lock, 
  ArrowRight, 
  ShieldCheck, 
  UserCheck, 
  ArrowLeft, 
  Bot, 
  ClipboardCheck, 
  Calendar, 
  Activity, 
  QrCode,
  Sparkles 
} from 'lucide-react';
import { ViewTab } from '../types';

interface AuthRequiredCardProps {
  service: ViewTab;
  onOpenAuth: (mode?: 'signin' | 'signup') => void;
  onNavigateHome: () => void;
}

export const AuthRequiredCard: React.FC<AuthRequiredCardProps> = ({
  service,
  onOpenAuth,
  onNavigateHome
}) => {
  const getServiceDetails = () => {
    switch (service) {
      case 'chat':
        return {
          icon: <Bot className="w-7 h-7 text-emerald-700" />,
          title: "Sign In to Access Aura AI Therapist",
          subtitle: "Clinical Privacy & Fresh Consultation",
          description: "Sign in to enter your confidential Aura AI Therapist room. The chatbot starts fresh from the beginning with an encrypted private session."
        };
      case 'assessment':
        return {
          icon: <ClipboardCheck className="w-7 h-7 text-teal-700" />,
          title: "Sign In to Begin Clinical Assessment",
          subtitle: "Standardized GAD-7 & Somatic Intake",
          description: "To evaluate clinical symptoms, calculate your nervous system triage score, and protect your diagnostic privacy, please sign in to your account."
        };
      case 'routine':
        return {
          icon: <Calendar className="w-7 h-7 text-amber-700" />,
          title: "Sign In to Access Daily Routines",
          subtitle: "Nervous System Regulation & Habits",
          description: "To track daily morning, afternoon, and evening somatic routines, build regulation streaks, and personalize habit intervals, sign in to your account."
        };
      case 'dashboard':
      default:
        return {
          icon: <Activity className="w-7 h-7 text-teal-700" />,
          title: "Sign In to View Health Trajectory",
          subtitle: "Encrypted Patient Clinical Records",
          description: "To review encrypted anxiety metrics, symptom trends, and longitudinal recovery progress, please sign in to your account."
        };
    }
  };

  const details = getServiceDetails();

  return (
    <div className="max-w-md mx-auto my-10 sm:my-14 px-4 animate-fade-in">
      <div className="p-7 sm:p-8 text-center bg-white rounded-3xl border border-stone-200 shadow-xl space-y-6">
        
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-teal-50 border border-teal-200/80 text-teal-800 flex items-center justify-center mx-auto shadow-xs">
          {details.icon}
        </div>

        {/* Headings */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-teal-800 bg-teal-100/70 px-3 py-0.5 rounded-full border border-teal-200/60 inline-flex items-center gap-1.5">
            <Lock className="w-3 h-3 text-teal-700" />
            <span>Authentication Required</span>
          </span>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
            {details.title}
          </h3>

          <p className="text-xs text-stone-600 leading-relaxed max-w-sm mx-auto">
            {details.description}
          </p>
        </div>

        {/* Standard Authentication Options */}
        <div className="space-y-2 pt-1">
          <button
            onClick={() => onOpenAuth('signin')}
            className="w-full py-3 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs cursor-pointer shadow-md transition flex items-center justify-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>Sign In to Existing Account</span>
          </button>

          <button
            onClick={() => onOpenAuth('signup')}
            className="w-full py-2.5 rounded-xl border border-stone-300 hover:bg-stone-50 text-stone-700 font-semibold text-xs cursor-pointer transition flex items-center justify-center gap-2"
          >
            <span>Create Free Account (Sign Up)</span>
          </button>

          <button
            onClick={onNavigateHome}
            className="w-full py-2 text-stone-500 hover:text-stone-800 text-xs font-medium cursor-pointer transition flex items-center justify-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </button>
        </div>

        {/* Security badge */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Chatbot starts fresh from the beginning after signing in</span>
        </div>
      </div>
    </div>
  );
};
