import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  ExternalLink, 
  RotateCw, 
  Maximize2, 
  Minimize2, 
  ShieldCheck, 
  Sparkles, 
  AlertCircle, 
  Copy, 
  Check, 
  HeartHandshake, 
  Lock, 
  Info,
  Clock,
  Zap
} from 'lucide-react';
import { PremiumPaymentModal } from './PremiumPaymentModal';

interface ChatOptionProps {
  onOpenCrisis: () => void;
}

export const BOTPRESS_CHATBOT_URL = 
  "https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=https://files.bpcontent.cloud/2026/10/14/06/20261014061948-YUYDXD00.json&mode=demo&injectConfigUrl=https%3A%2F%2Ffiles.bpcontent.cloud%2F2026%2F10%2F14%2F06%2F20261014061948-V1HY5RRV.js";

const TOTAL_FREE_SECONDS = 120; // 2 minutes free trial

export const ChatOption: React.FC<ChatOptionProps> = ({ onOpenCrisis }) => {
  const [iframeKey, setIframeKey] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [copiedPromptIndex, setCopiedPromptIndex] = useState<number | null>(null);
  const [showInfo, setShowInfo] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Premium & 2-Minute Free Trial State
  const [isPremium, setIsPremium] = useState<boolean>(() => {
    return localStorage.getItem('aura_safespace_premium') === 'true';
  });

  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    if (localStorage.getItem('aura_safespace_premium') === 'true') {
      return TOTAL_FREE_SECONDS;
    }
    const saved = localStorage.getItem('aura_trial_seconds_left');
    return saved !== null ? Math.max(0, parseInt(saved, 10)) : TOTAL_FREE_SECONDS;
  });

  const [isPaymentOpen, setIsPaymentOpen] = useState<boolean>(false);

  // Countdown timer for 2 minutes free trial
  useEffect(() => {
    if (isPremium) return;
    if (secondsRemaining <= 0) return;

    const timer = setInterval(() => {
      setSecondsRemaining(prev => {
        const next = Math.max(0, prev - 1);
        localStorage.setItem('aura_trial_seconds_left', next.toString());
        if (next === 0) {
          setIsPaymentOpen(true);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPremium, secondsRemaining]);

  const handleUnlockPremium = () => {
    setIsPremium(true);
    localStorage.setItem('aura_safespace_premium', 'true');
    setIsPaymentOpen(false);
  };

  const handleResetTrial = () => {
    setIsPremium(false);
    localStorage.removeItem('aura_safespace_premium');
    setSecondsRemaining(TOTAL_FREE_SECONDS);
    localStorage.setItem('aura_trial_seconds_left', TOTAL_FREE_SECONDS.toString());
    setIframeKey(k => k + 1);
  };

  const isLocked = !isPremium && secondsRemaining <= 0;

  const conversationStarters = [
    "I'm feeling intense anxiety right now and need support",
    "Can you guide me through a calming exercise?",
    "I'm overwhelmed by work and need to slow my mind down",
    "Help me challenge and reframe a persistent negative thought",
    "I'm feeling lonely and just need a kind listening ear",
    "What are gentle habits to help me sleep peacefully tonight?"
  ];

  const handleReload = () => {
    setIsLoading(true);
    setIframeKey(prev => prev + 1);
  };

  const handleCopyPrompt = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptIndex(index);
    setTimeout(() => {
      setCopiedPromptIndex(null);
    }, 2000);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className={`space-y-4 transition-all duration-300 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-900/95 backdrop-blur-md p-2 sm:p-6 flex flex-col justify-center' : 'max-w-5xl mx-auto'}`}>
      
      {/* Top Banner: Trial / Premium Status & Crisis Notice */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        
        {/* Trial Status Pill */}
        {isPremium ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-between sm:justify-start gap-2 shadow-xs">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Aura SafeSpace Premium Active (Unlimited Access)</span>
            </span>
            <button
              onClick={handleResetTrial}
              className="text-[10px] text-emerald-700 underline hover:no-underline ml-2"
              title="Reset for testing"
            >
              Test Free Trial
            </button>
          </div>
        ) : (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 px-4 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-600 animate-spin" />
              <span>
                Free Session: <strong className="text-amber-950 dark:text-white font-mono text-sm">{formatTime(secondsRemaining)}</strong> left
              </span>
            </div>
            <button
              onClick={() => setIsPaymentOpen(true)}
              className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-bold transition shadow-xs flex items-center gap-1"
            >
              <Zap className="w-3 h-3 fill-current" />
              <span>Unlock for ₹150</span>
            </button>
          </div>
        )}

        {/* Crisis Warning */}
        <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 rounded-xl px-3.5 py-2 flex items-center justify-between gap-3 text-xs text-rose-900 dark:text-rose-200 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
            <span className="hidden sm:inline">In severe distress?</span>
            <span>24/7 Lifeline</span>
          </div>
          <button
            onClick={onOpenCrisis}
            className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg text-[11px] transition"
          >
            Call / Text 988
          </button>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className={`bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden flex flex-col transition-all relative ${isFullscreen ? 'h-full flex-1 max-w-6xl mx-auto w-full' : 'h-[750px] min-h-[600px]'}`}>
        
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-md z-10">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20 text-white shadow-inner">
                <Bot className="w-5 h-5 text-teal-100" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-teal-800 rounded-full animate-pulse" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-semibold text-base sm:text-lg tracking-tight text-white flex items-center gap-1.5">
                  Aura SafeSpace Chatbot
                  {isPremium ? (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-400/30 text-emerald-200 rounded-full border border-emerald-400/40">
                      Premium Unlimited
                    </span>
                  ) : (
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-teal-500/30 text-teal-200 rounded-full border border-teal-400/30">
                      2-Min Free Trial
                    </span>
                  )}
                </h2>
              </div>
              <p className="text-xs text-teal-100/90 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-300" />
                Safe, confidential & empathetic support
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {!isPremium && (
              <button
                onClick={() => setIsPaymentOpen(true)}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg text-xs transition shadow-sm flex items-center gap-1"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Upgrade ₹150</span>
              </button>
            )}

            <button
              onClick={() => setShowInfo(!showInfo)}
              title="About this chatbot"
              className={`p-2 rounded-lg text-xs font-medium transition flex items-center gap-1 ${
                showInfo ? 'bg-white/30 text-white' : 'bg-white/10 hover:bg-white/20 text-teal-100'
              }`}
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">Info</span>
            </button>

            <button
              onClick={handleReload}
              title="Restart / Reload Chat Session"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-teal-100 text-xs font-medium transition flex items-center gap-1"
            >
              <RotateCw className="w-4 h-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <a
              href={BOTPRESS_CHATBOT_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="Open Chat in Full Dedicated Window"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-teal-100 text-xs font-medium transition flex items-center gap-1"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">Pop Out</span>
            </a>

            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Chat"}
              className="p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition flex items-center gap-1"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Expand'}</span>
            </button>
          </div>
        </div>

        {/* Info Banner Dropdown if toggled */}
        {showInfo && (
          <div className="bg-slate-50 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 px-4 sm:px-6 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-3">
            <Lock className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-medium text-slate-900 dark:text-white">
                Aura SafeSpace AI Chatbot • 2 Minutes Free Trial
              </p>
              <p className="text-slate-600 dark:text-slate-400">
                You receive 2 minutes of free conversation to explore how Aura SafeSpace can calm your mind. To continue chatting with 24/7 unlimited access, take the ₹150 premium upgrade.
              </p>
            </div>
          </div>
        )}

        {/* Embedded Iframe Container / Locked Paywall Screen */}
        <div className="relative flex-1 w-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
          {isLocked ? (
            /* Paywall Screen when 2-minute free trial finishes */
            <div className="absolute inset-0 z-20 bg-slate-950/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-300">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white flex items-center justify-center shadow-xl mb-4">
                <Lock className="w-8 h-8" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
                Trial Expired
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white max-w-md">
                Your 2-Minute Free Trial Has Ended
              </h3>
              <p className="text-sm text-slate-300 max-w-md mt-2 leading-relaxed">
                Continue your heartfelt conversation with <strong>Aura SafeSpace Chatbot</strong>. Unlock unlimited, 24/7 empathetic listening, anxiety reduction & soothing guidance.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setIsPaymentOpen(true)}
                  className="px-8 py-3.5 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 hover:from-teal-600 hover:to-emerald-600 text-white font-extrabold rounded-2xl text-base shadow-xl transition transform hover:scale-105 flex items-center gap-2"
                >
                  <Zap className="w-5 h-5 fill-current" />
                  <span>Unlock Unlimited Access for ₹150</span>
                </button>

                <button
                  onClick={handleResetTrial}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white transition"
                >
                  Restart Free Trial (Demo)
                </button>
              </div>

              <div className="mt-8 flex items-center gap-6 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  One-time ₹150 (No Subscription)
                </span>
                <span>•</span>
                <span>UPI / GPay / PhonePe / Cards</span>
              </div>
            </div>
          ) : (
            <>
              {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-900 z-10 transition-opacity">
                  <div className="w-12 h-12 rounded-full border-3 border-teal-600/20 border-t-teal-600 animate-spin mb-4" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Connecting to Aura SafeSpace Chatbot...
                  </p>
                  <p className="text-xs text-slate-500 mt-1">Preparing your calm, private session</p>
                </div>
              )}

              <iframe
                key={iframeKey}
                src={BOTPRESS_CHATBOT_URL}
                title="Aura SafeSpace Botpress Chatbot"
                className="w-full h-full border-0 rounded-b-2xl bg-white dark:bg-slate-900"
                allow="microphone; camera; clipboard-write; autoplay"
                onLoad={() => setIsLoading(false)}
              />
            </>
          )}
        </div>
      </div>

      {/* Suggested Conversation Starters / Topic Prompts */}
      {!isFullscreen && (
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Helpful Conversation Starters</span>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Click to copy & paste into the chat
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {conversationStarters.map((starter, idx) => {
              const isCopied = copiedPromptIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleCopyPrompt(starter, idx)}
                  className="group text-left p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500 bg-slate-50/70 dark:bg-slate-800/50 hover:bg-teal-50/50 dark:hover:bg-teal-950/30 transition text-xs text-slate-700 dark:text-slate-300 flex items-start justify-between gap-2 shadow-2xs hover:shadow-xs"
                >
                  <span className="line-clamp-2 leading-relaxed">{starter}</span>
                  <span className="shrink-0 text-slate-400 group-hover:text-teal-600 dark:group-hover:text-teal-400 pt-0.5">
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] text-slate-500 dark:text-slate-400 gap-2">
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
              You are never alone. Take deep, unhurried breaths while you chat.
            </span>
            <span className="font-semibold text-teal-700 dark:text-teal-400">
              {isPremium ? '✨ Premium Active' : `⏳ ${formatTime(secondsRemaining)} Trial Left`}
            </span>
          </div>
        </div>
      )}

      {/* Premium Payment Modal (₹150) */}
      <PremiumPaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        onSuccess={handleUnlockPremium}
      />
    </div>
  );
};
