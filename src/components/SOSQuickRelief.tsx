import React, { useState, useEffect } from 'react';
import { HeartPulse, Check, AlertCircle, PhoneCall, Sparkles } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';

interface SOSQuickReliefProps {
  onOpenCrisis: () => void;
}

const AFFIRMATIONS = [
  "You are safe right now in this room.",
  "This is an adrenaline surge. It is uncomfortable, but it cannot harm you.",
  "Your body is strong and knows how to return to calm.",
  "Drop your shoulders. Let your belly soften completely.",
  "You do not have to fight this feeling. Just breathe through it.",
  "The wave is already beginning to crest and fade.",
  "You have survived every anxiety wave before, and you will navigate this one."
];

export const SOSQuickRelief: React.FC<SOSQuickReliefProps> = ({ onOpenCrisis }) => {
  const [isActive, setIsActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [affirmationIndex, setAffirmationIndex] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(prev => {
          if (prev <= 1) {
            setIsActive(false);
            soundSynth.playBell(528, 3.5);
            return 0;
          }
          if (prev % 9 === 0) {
            setAffirmationIndex(ai => (ai + 1) % AFFIRMATIONS.length);
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, secondsLeft]);

  const handleStart = () => {
    setSecondsLeft(60);
    setAffirmationIndex(0);
    setIsActive(true);
    soundSynth.playBell(432, 2.0);
  };

  const handleStop = () => {
    setIsActive(false);
  };

  return (
    <div className="bg-gradient-to-br from-rose-50 via-teal-50 to-emerald-50 dark:from-slate-900 dark:via-teal-950/20 dark:to-slate-900 border border-rose-200/60 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg max-w-xl mx-auto text-center space-y-6">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900">
          <HeartPulse className="w-3.5 h-3.5 animate-pulse" />
          Immediate Panic De-escalation
        </span>
        <button
          onClick={onOpenCrisis}
          className="text-xs text-rose-700 dark:text-rose-300 font-semibold hover:underline flex items-center gap-1"
        >
          <PhoneCall className="w-3 h-3" />
          Crisis Numbers
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white">
          60-Second Anxiety SOS Anchor
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
          When an adrenaline spike hits, look at this pulsing circle. Match its slow rhythm. You are safe.
        </p>
      </div>

      {/* Center Pulse Ring */}
      <div className="relative my-4 flex items-center justify-center h-48 w-48 mx-auto">
        <div
          className={`absolute inset-0 rounded-full bg-rose-400/20 dark:bg-teal-500/10 blur-xl transition-all duration-1000 ${
            isActive ? 'scale-125 opacity-100' : 'scale-95 opacity-30'
          }`}
        />
        <div
          className={`w-36 h-36 rounded-full flex flex-col items-center justify-center text-white shadow-xl transition-all duration-1000 ${
            isActive
              ? 'bg-gradient-to-tr from-teal-600 to-emerald-500 scale-110'
              : 'bg-gradient-to-tr from-rose-500 to-teal-600'
          }`}
        >
          {isActive ? (
            <>
              <span className="text-4xl font-extrabold tracking-tight">{secondsLeft}</span>
              <span className="text-[10px] uppercase font-bold tracking-widest opacity-80 mt-1">Seconds</span>
            </>
          ) : (
            <div className="flex flex-col items-center">
              <Sparkles className="w-7 h-7 mb-1" />
              <span className="text-xs font-bold uppercase tracking-wider">Tap to Begin</span>
            </div>
          )}
        </div>
      </div>

      {/* Dynamic Affirmation */}
      <div className="min-h-[52px] flex items-center justify-center">
        <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-teal-200 transition-all font-serif-accent italic px-4">
          &ldquo;{AFFIRMATIONS[affirmationIndex]}&rdquo;
        </p>
      </div>

      {/* Button Controls */}
      <div className="flex items-center justify-center gap-3">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-2xl shadow-md text-sm transition transform hover:-translate-y-0.5"
          >
            Start 60s Relief Pulse
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="px-6 py-3 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-slate-700 dark:text-slate-200 font-semibold rounded-2xl text-sm transition"
          >
            Pause Anchor
          </button>
        )}
      </div>

      {secondsLeft === 0 && !isActive && (
        <div className="p-3 bg-emerald-100/80 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 text-xs rounded-xl flex items-center justify-center gap-2">
          <Check className="w-4 h-4" />
          <span>Well done. Take a gentle sip of water and notice your shoulders relaxing.</span>
        </div>
      )}
    </div>
  );
};
