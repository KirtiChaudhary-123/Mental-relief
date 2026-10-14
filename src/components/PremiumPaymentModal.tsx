import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Zap, 
  CreditCard, 
  Smartphone, 
  QrCode, 
  Lock,
  ArrowRight,
  Heart
} from 'lucide-react';

interface PremiumPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type PaymentMethod = 'upi' | 'qr' | 'card';

export const PremiumPaymentModal: React.FC<PremiumPaymentModalProps> = ({
  isOpen,
  onClose,
  onSuccess
}) => {
  const [method, setMethod] = useState<PaymentMethod>('qr');
  const [upiId, setUpiId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setIsCompleted(false);
      }, 1500);
    }, 1800);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA' || promoCode.trim().toUpperCase() === 'FREE' || promoCode.trim().toUpperCase() === 'AURA150') {
      setIsCompleted(true);
      setTimeout(() => {
        onSuccess();
        onClose();
        setIsCompleted(false);
      }, 1200);
    } else {
      setPromoError('Invalid code. Try "AURA150" or pay ₹150.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col relative">
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-teal-200 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Plan ₹150 (3 Months Special Offer)</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
            Plan ₹150 for 3 Months Full Access
          </h2>
          <p className="text-xs text-teal-100/90 mt-1">
            Unlimited 24/7 AI Therapist consultations with zero ad breaks. Starts fresh anytime.
          </p>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-white">₹150</span>
            <span className="text-xs text-teal-200 uppercase tracking-wider font-semibold">
              3 Months Full Access • ~₹50/month
            </span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh]">
          {isCompleted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-inner animate-in zoom-in-75">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Payment Successful!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Aura SafeSpace Premium is activated. Enjoy unlimited, uninterrupted chatting!
              </p>
            </div>
          ) : isProcessing ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-14 h-14 border-4 border-teal-600/20 border-t-teal-600 rounded-full animate-spin mx-auto" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                Processing Secure Payment of ₹150...
              </p>
              <p className="text-xs text-slate-400">Connecting with bank gateway & activating lifetime access</p>
            </div>
          ) : (
            <>
              {/* Feature Highlights */}
              <div className="bg-teal-50/70 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/40 rounded-2xl p-3.5 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Unlimited 24/7 emotional support without time limits</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>No subscriptions, no recurring bills — just ₹150 once</span>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>100% confidential and private conversation space</span>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Choose Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setMethod('upi')}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      method === 'upi'
                        ? 'border-teal-600 bg-teal-50/60 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/20 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-teal-600" />
                    <span className="text-xs">UPI Apps</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('qr')}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      method === 'qr'
                        ? 'border-teal-600 bg-teal-50/60 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/20 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-teal-600" />
                    <span className="text-xs">Scan QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMethod('card')}
                    className={`p-3 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-1.5 ${
                      method === 'card'
                        ? 'border-teal-600 bg-teal-50/60 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 ring-2 ring-teal-500/20 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-teal-600" />
                    <span className="text-xs">Card / NetBanking</span>
                  </button>
                </div>
              </div>

              {/* Method Specific UI */}
              {method === 'upi' && (
                <div className="space-y-3 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                    <span>Pay with supported apps:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">GPay • PhonePe • Paytm</span>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="Enter UPI ID (e.g. mobile@upi)"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                    />
                  </div>
                </div>
              )}

              {method === 'qr' && (
                <div className="flex flex-col items-center justify-center p-4 bg-gradient-to-b from-cyan-50/50 to-slate-50 dark:from-cyan-950/20 dark:to-slate-800/50 rounded-2xl border-2 border-[#00BAF2]/40 text-center space-y-2">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-black text-xs text-[#002E6E] dark:text-cyan-300">Paytm</span>
                    <span className="text-[10px] font-bold text-[#00BAF2] uppercase tracking-wider">UPI Accepted</span>
                  </div>
                  <div className="p-2.5 bg-white rounded-2xl border-2 border-[#002E6E] shadow-md">
                    {/* Paytm QR SVG Graphic */}
                    <svg 
                      viewBox="0 0 160 160" 
                      className="w-36 h-36"
                      aria-label="Paytm UPI QR"
                    >
                      <rect width="160" height="160" fill="#ffffff" rx="6" />
                      {/* Top-Left Finder */}
                      <rect x="12" y="12" width="36" height="36" fill="#002E6E" rx="3" />
                      <rect x="18" y="18" width="24" height="24" fill="#ffffff" rx="1.5" />
                      <rect x="23" y="23" width="14" height="14" fill="#002E6E" rx="1" />
                      {/* Top-Right Finder */}
                      <rect x="112" y="12" width="36" height="36" fill="#002E6E" rx="3" />
                      <rect x="118" y="18" width="24" height="24" fill="#ffffff" rx="1.5" />
                      <rect x="123" y="23" width="14" height="14" fill="#002E6E" rx="1" />
                      {/* Bottom-Left Finder */}
                      <rect x="12" y="112" width="36" height="36" fill="#002E6E" rx="3" />
                      <rect x="18" y="118" width="24" height="24" fill="#ffffff" rx="1.5" />
                      <rect x="23" y="123" width="14" height="14" fill="#002E6E" rx="1" />
                      {/* Center Brand Monogram */}
                      <rect x="62" y="62" width="36" height="36" fill="#002E6E" rx="6" />
                      <text x="80" y="84" fill="#00BAF2" fontSize="10" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">Paytm</text>
                      {/* Data dots */}
                      {[
                        [56, 16], [68, 16], [80, 16], [92, 16],
                        [56, 28], [74, 28], [86, 28],
                        [56, 40], [68, 40], [92, 40],
                        [16, 56], [28, 56], [40, 56], [120, 56], [132, 56],
                        [22, 68], [34, 68], [114, 68], [126, 68], [138, 68],
                        [16, 80], [40, 80], [120, 80], [132, 80],
                        [22, 92], [34, 92], [114, 92], [126, 92], [138, 92],
                        [56, 114], [72, 114], [88, 114], [104, 114],
                        [64, 126], [80, 126], [96, 126], [120, 126], [132, 126],
                        [56, 138], [72, 138], [88, 138], [104, 138], [120, 138]
                      ].map(([x, y], idx) => (
                        <rect key={idx} x={x} y={y} width="4" height="4" fill="#002E6E" rx="0.5" />
                      ))}
                    </svg>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">
                    Scan with Paytm, Google Pay, PhonePe or any UPI app
                  </p>
                </div>
              )}

              {method === 'card' && (
                <div className="space-y-2.5 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
                  <input
                    type="text"
                    placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                    defaultValue="4111 2222 3333 4444"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      defaultValue="12/28"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="password"
                      placeholder="CVV"
                      defaultValue="123"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              )}

              {/* Pay Button */}
              <button
                type="button"
                onClick={handlePay}
                className="w-full py-3.5 bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-800 hover:to-emerald-800 text-white font-bold rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-sm transform hover:-translate-y-0.5"
              >
                <Lock className="w-4 h-4" />
                <span>Pay ₹150 & Unlock Lifetime Premium</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Promo Code or Quick Unlock */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                    placeholder="Have a voucher code? (e.g. AURA150)"
                    className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-300"
                  >
                    Apply
                  </button>
                </form>
                {promoError && (
                  <p className="text-[11px] text-rose-500 font-medium">{promoError}</p>
                )}
              </div>

              <div className="flex items-center justify-center gap-4 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                  256-bit Encrypted
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Heart className="w-3.5 h-3.5 text-rose-500" />
                  Safe & Non-Judgmental
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
