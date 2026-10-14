import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Heart, 
  ExternalLink,
  Award
} from 'lucide-react';

interface AdRevenueModalProps {
  isOpen: boolean;
  onAdCompleted: () => void;
  onExplorePlans?: () => void;
  userEmail?: string;
}

interface SponsorAd {
  brand: string;
  tagline: string;
  description: string;
  badge: string;
  bgGradient: string;
  ctaText: string;
  accentColor: string;
  rewardValue: string;
}

const SPONSOR_ADS: SponsorAd[] = [
  {
    brand: "CalmMind Wellness",
    tagline: "Science-Backed Nervous System Regulation",
    description: "Discover 3-minute nervous system resets guided by clinical psychologists. Over 2 million people use CalmMind to soothe racing thoughts before sleep.",
    badge: "Official Wellness Sponsor",
    bgGradient: "from-teal-800 via-emerald-800 to-teal-950",
    ctaText: "Explore CalmMind Free",
    accentColor: "text-emerald-300",
    rewardValue: "₹12.50"
  },
  {
    brand: "DeepRest Soundscapes",
    tagline: "432Hz Binaural Beats for Restful Sleep",
    description: "Scientifically calibrated ambient frequencies to shift brainwaves from beta to delta in under 8 minutes. Sleep deeper without medication.",
    badge: "Sleep & Health Partner",
    bgGradient: "from-indigo-900 via-purple-900 to-slate-950",
    ctaText: "Listen to 432Hz Audio",
    accentColor: "text-indigo-300",
    rewardValue: "₹15.00"
  },
  {
    brand: "InnerBalance Therapy",
    tagline: "Affordable Mental Healthcare Everywhere",
    description: "Licensed therapists available through video, audio, or text sessions. Start your healing journey with compassionate, verified professionals.",
    badge: "Clinical Care Network",
    bgGradient: "from-blue-900 via-teal-900 to-slate-950",
    ctaText: "View Licensed Doctors",
    accentColor: "text-cyan-300",
    rewardValue: "₹18.00"
  }
];

export const AdRevenueModal: React.FC<AdRevenueModalProps> = ({
  isOpen,
  onAdCompleted,
  onExplorePlans,
  userEmail = ''
}) => {
  const [countdown, setCountdown] = useState<number>(5);
  const [canSkip, setCanSkip] = useState<boolean>(false);
  const [currentAdIndex, setCurrentAdIndex] = useState<number>(0);
  const [totalAdsWatched, setTotalAdsWatched] = useState<number>(() => {
    try {
      const stats = localStorage.getItem(`mental_relief_ads_watched_${userEmail}`);
      return stats ? parseInt(stats, 10) : 0;
    } catch {
      return 0;
    }
  });

  // Pick ad randomly or rotate
  useEffect(() => {
    if (isOpen) {
      setCountdown(5);
      setCanSkip(false);
      setCurrentAdIndex(Math.floor(Math.random() * SPONSOR_ADS.length));
    }
  }, [isOpen]);

  // Countdown timer for ad viewing (5 seconds)
  useEffect(() => {
    if (!isOpen) return;
    if (countdown <= 0) {
      setCanSkip(true);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanSkip(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen, countdown]);

  if (!isOpen) return null;

  const currentAd = SPONSOR_ADS[currentAdIndex];

  const handleResumeChat = () => {
    const newCount = totalAdsWatched + 1;
    setTotalAdsWatched(newCount);
    try {
      localStorage.setItem(`mental_relief_ads_watched_${userEmail}`, newCount.toString());
    } catch {
      // ignore
    }
    onAdCompleted();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl flex flex-col relative">
        
        {/* Ad Video / Creative Card Container */}
        <div className={`p-6 sm:p-8 bg-gradient-to-br ${currentAd.bgGradient} text-white relative flex flex-col justify-between min-h-[260px] overflow-hidden`}>
          
          {/* Subtle Ambient Backing Glow */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          
          {/* Header Row: Sponsor Tag & Timer Badge */}
          <div className="flex items-center justify-between gap-2 z-10">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 shadow-xs">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Sponsored Ad Break</span>
              </span>
              <span className="text-[10px] text-white/70 hidden sm:inline">
                {currentAd.badge}
              </span>
            </div>

            {/* Countdown Badge */}
            <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-xs font-mono font-bold text-white flex items-center gap-1.5 shadow-xs">
              <Clock className="w-3.5 h-3.5 text-amber-300 animate-spin" />
              <span>{canSkip ? 'Ad Ready' : `${countdown}s`}</span>
            </div>
          </div>

          {/* Sponsor Main Content */}
          <div className="my-auto py-4 z-10 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              {currentAd.brand}
            </h3>
            <p className={`text-xs sm:text-sm font-semibold ${currentAd.accentColor}`}>
              {currentAd.tagline}
            </p>
            <p className="text-xs text-white/80 leading-relaxed max-w-md pt-1">
              {currentAd.description}
            </p>
          </div>

          {/* Ad Sponsor Call to Action Link */}
          <div className="z-10 flex items-center justify-between pt-2 border-t border-white/15 text-xs">
            <a
              href="#learn-more"
              onClick={(e) => {
                e.preventDefault();
                alert(`Redirecting to ${currentAd.brand} partner portal...`);
              }}
              className="inline-flex items-center gap-1 font-bold text-white hover:underline text-xs"
            >
              <span>{currentAd.ctaText}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="text-[11px] text-white/70 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              <span>Free session grant</span>
            </div>
          </div>
        </div>

        {/* Modal Controls Body */}
        <div className="p-5 sm:p-6 space-y-4">
          
          {/* Progress bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full transition-all duration-1000 ease-linear rounded-full"
              style={{ width: `${((5 - countdown) / 5) * 100}%` }}
            />
          </div>

          {/* Action Row */}
          <div className="space-y-2.5">
            <button
              type="button"
              disabled={!canSkip}
              onClick={handleResumeChat}
              className={`w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm transition shadow-md flex items-center justify-center gap-2 ${
                canSkip
                  ? 'bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white cursor-pointer ring-2 ring-emerald-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700'
              }`}
            >
              {canSkip ? (
                <>
                  <span>Resume Free Conversation Now</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 animate-spin text-amber-500" />
                  <span>Resume in {countdown}s...</span>
                </>
              )}
            </button>

            {onExplorePlans && (
              <button
                type="button"
                onClick={onExplorePlans}
                className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1.5"
              >
                <span>Want to avoid ads? Check Plan ₹150 for 3 Months</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Footer Safety Notice */}
          <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 pt-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
              100% Confidential
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Heart className="w-3.5 h-3.5 text-rose-500" />
              Ad revenue supports free therapy
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
