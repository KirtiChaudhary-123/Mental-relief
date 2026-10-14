import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  QrCode,
  BellRing
} from 'lucide-react';
import { ViewTab } from '../types';
import { PremiumPaymentModal } from './PremiumPaymentModal';
import { PaytmQRModal } from './PaytmQRModal';

interface PlansPageProps {
  onNavigate: (view: ViewTab) => void;
  userEmail?: string;
  onPlanActivated?: () => void;
}

export const PlansPage: React.FC<PlansPageProps> = ({ 
  onNavigate,
  userEmail,
  onPlanActivated
}) => {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [isPaytmQROpen, setIsPaytmQROpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return localStorage.getItem('mental_relief_pro_unlocked') === 'true';
  });

  const handlePaymentSuccess = () => {
    setIsUnlocked(true);
    localStorage.setItem('mental_relief_pro_unlocked', 'true');
    setIsPaymentOpen(false);
    setIsPaytmQROpen(false);

    // Update user plan in localStorage if logged in
    try {
      const stored = localStorage.getItem('mental_relief_user');
      if (stored) {
        const u = JSON.parse(stored);
        u.plan = 'pro_3_months_offer';
        u.planStatus = 'active';
        localStorage.setItem('mental_relief_user', JSON.stringify(u));
        localStorage.setItem(`aura_email_pro_active_${encodeURIComponent(u.email || 'guest')}`, 'true');
      }
    } catch {
      // ignore
    }

    if (onPlanActivated) {
      onPlanActivated();
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12 w-full animate-fade-in">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-100/80 px-3 py-1 rounded-full border border-teal-200">
          Compassionate &amp; Accessible Care
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight">
          Mental Health Plans
        </h1>
        <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-sans">
          Start with our free tools and 5-minute AI clinical chat, or connect directly to <strong>Plan ₹150 for 3 Months</strong> via instant Paytm QR payment.
        </p>
      </div>

      {/* 2 Clean Tiers: Free Plan vs Plan ₹150 for 3 Months */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto pt-4">
        
        {/* Tier 1: Free Plan */}
        <div className="rounded-3xl bg-white border border-stone-200 p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow relative">
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                Foundational Tools
              </span>
              <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">
                Free Plan
              </h3>
              <p className="text-xs text-stone-500 mt-1.5 leading-relaxed">
                Essential somatic grounding exercises, clinical assessment, and 5-minute consultation trial.
              </p>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-serif font-bold text-stone-900">₹0</span>
              <span className="text-xs text-stone-500">/ forever free</span>
            </div>

            <div className="pt-4 border-t border-stone-100 space-y-3 text-xs text-stone-700">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>5 Minutes Free AI Chat</strong> consultation per session</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span><strong>Clinical Symptom Intake</strong> (GAD-7 &amp; Somatics)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Interactive Box Breathing pacer &amp; grounding</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Emergency 24/7 Crisis helpline contacts</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('home')}
            className="w-full mt-8 py-3 rounded-2xl border border-stone-300 hover:bg-stone-100 text-stone-800 font-bold text-xs transition cursor-pointer"
          >
            Explore Free Features
          </button>
        </div>

        {/* Tier 2: Plan ₹150 for 3 Months (Connected to Paytm QR) */}
        <div className="rounded-3xl bg-gradient-to-b from-[#002E6E] via-teal-950 to-stone-900 text-white p-8 flex flex-col justify-between shadow-2xl relative border-2 border-[#00BAF2]">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 bg-gradient-to-r from-amber-400 to-[#00BAF2] text-stone-950 text-[10px] font-black uppercase tracking-wider rounded-full shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 fill-current" />
            <span>Featured Offer • 3 Months Access</span>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#00BAF2]">
                  Paytm QR Payment
                </span>
                <span className="px-2 py-0.5 bg-white text-[#002E6E] text-[10px] font-black rounded-md tracking-tight">
                  UPI Accepted
                </span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mt-1">
                Plan ₹150 (3 Months Full Access)
              </h3>
              <p className="text-xs text-teal-100/80 mt-1.5 leading-relaxed">
                Complete 90-day therapeutic continuity. Unlimited AI therapist consultations, zero time limits, and real-time notification alerts.
              </p>
            </div>

            <div className="flex items-baseline gap-1.5 bg-black/30 p-3 rounded-2xl border border-teal-500/30">
              <span className="text-4xl font-serif font-black text-white">₹150</span>
              <span className="text-xs text-[#00BAF2] font-bold">for 3 full months (~₹50/month)</span>
            </div>

            <div className="pt-2 border-t border-teal-800/80 space-y-3 text-xs text-teal-100">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-300 shrink-0" />
                <span><strong>3 Months Unlimited 24/7 AI Therapist</strong> (Starts fresh each login)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Removes 5-minute timer limit permanently for 90 days</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Instant QR scan payment with Paytm, GPay, PhonePe</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="flex items-center gap-1">
                  <BellRing className="w-3.5 h-3.5 text-amber-400" />
                  <strong>Real notifications dispatched</strong> upon payment
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-8">
            <button
              onClick={() => setIsPaytmQROpen(true)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#00BAF2] via-teal-400 to-emerald-400 hover:opacity-95 text-stone-950 font-black text-sm transition shadow-lg flex items-center justify-center gap-2 cursor-pointer transform hover:scale-102"
            >
              <QrCode className="w-4 h-4 text-[#002E6E]" />
              <span>{isUnlocked ? 'Plan ₹150 Active (Open QR)' : 'Pay ₹150 via Paytm QR (3 Months)'}</span>
            </button>

            <button
              onClick={() => setIsPaymentOpen(true)}
              className="w-full py-2 text-[11px] text-teal-200 hover:text-white text-center underline cursor-pointer"
            >
              Other payment methods (Cards / NetBanking)
            </button>
          </div>
        </div>
      </div>

      {/* Paytm QR Modal (Connected with Plan 150 for 3 Months) */}
      <PaytmQRModal
        isOpen={isPaytmQROpen}
        onClose={() => setIsPaytmQROpen(false)}
        onSuccess={handlePaymentSuccess}
        userEmail={userEmail}
        amount={150}
        planName="Plan ₹150 for 3 Months"
      />

      {/* Fallback Gateway Modal */}
      <PremiumPaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};
