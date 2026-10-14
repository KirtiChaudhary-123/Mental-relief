import React, { useState, useEffect, useRef } from 'react';
import { 
  RotateCw, 
  Plus, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  PhoneCall, 
  MessageSquare, 
  Send,
  Bot, 
  ExternalLink, 
  LogOut, 
  QrCode, 
  Lock, 
  ArrowRight,
  User,
  Heart,
  Volume2
} from 'lucide-react';
import { UserProfile } from '../types';
import { PaytmQRModal } from './PaytmQRModal';

export const BOTPRESS_CONFIG_URL = "https://files.bpcontent.cloud/2026/10/14/06/20261014061948-YUYDXD00.json";
export const BOTPRESS_CHATBOT_URL = 
  `https://cdn.botpress.cloud/webchat/v5.0/shareable.html?configUrl=${encodeURIComponent(BOTPRESS_CONFIG_URL)}`;

interface ChatMessage {
  id: string;
  sender: 'aura' | 'user';
  text: string;
  timestamp: string;
  isCrisis?: boolean;
}

interface AuraChatbotProps {
  user: UserProfile;
  onOpenCrisis: () => void;
  onNavigateHome: () => void;
  onNavigatePlans?: () => void;
}

// 5 Minutes free trial duration (300 seconds)
const FREE_TRIAL_DURATION = 300; 

const STARTER_PROMPTS = [
  "How can I stop overthinking and calm racing thoughts?",
  "I'm feeling intense anxiety and pressure right now",
  "Guide me through a 60-second somatic breathing exercise",
  "I'm feeling burned out and drained from work",
  "Can you help me reframe an intrusive worst-case scenario?",
  "I'm having trouble sleeping tonight, what can I do?"
];

// Context-Aware, Non-Repetitive Dynamic Therapeutic Response Generator
interface ConversationMemory {
  turnCount: number;
  lastTopic: string;
  usedTechniques: Set<string>;
}

function generateDynamicTherapistResponse(
  userText: string, 
  userName: string,
  memory: ConversationMemory
): { text: string; isCrisis: boolean } {
  const lower = userText.toLowerCase().trim();
  memory.turnCount += 1;

  // 1. Crisis Detection (Top Priority)
  if (
    lower.includes('suicide') || 
    lower.includes('kill myself') || 
    lower.includes('end my life') || 
    lower.includes('hurt myself') || 
    lower.includes('want to die')
  ) {
    return {
      isCrisis: true,
      text: `${userName ? userName + ', please' : 'Please'} know that your life has tremendous value and you do not have to carry this overwhelming pain alone.\n\nIf you are in immediate danger or having thoughts of self-harm, please reach out right now:\n\n• Call or text 988 (Suicide & Crisis Lifeline - 24/7, free, confidential)\n• Tele-MANAS (India): 14416 or 1800-891-4416\n• Emergency Helpline: 112 / 911\n\nI am right here with you. Please take a gentle, slow breath and let a professional or trusted loved one support you tonight.`
    };
  }

  // 2. Identify Primary Clinical Themes
  const isAnxious = lower.includes('anxi') || lower.includes('panic') || lower.includes('scared') || lower.includes('fear') || lower.includes('nervous') || lower.includes('racing');
  const isOverthinking = lower.includes('overthink') || lower.includes('loop') || lower.includes('spiral') || lower.includes('mind') || lower.includes('thoughts') || lower.includes('worry');
  const isBurnout = lower.includes('burnout') || lower.includes('work') || lower.includes('job') || lower.includes('exhausted') || lower.includes('tired') || lower.includes('drain');
  const isSad = lower.includes('sad') || lower.includes('depress') || lower.includes('crying') || lower.includes('lonel') || lower.includes('empty') || lower.includes('hopeless');
  const isRelationship = lower.includes('partner') || lower.includes('friend') || lower.includes('parent') || lower.includes('family') || lower.includes('breakup') || lower.includes('fight');
  const isSleep = lower.includes('sleep') || lower.includes('insomnia') || lower.includes('night') || lower.includes('awake') || lower.includes('bed');
  const isBreathing = lower.includes('breath') || lower.includes('somatic') || lower.includes('calm') || lower.includes('exercise') || lower.includes('relax');

  // Extract snippet of user phrase for tailored reflection
  const words = userText.split(' ');
  const keySnippet = words.length > 8 ? words.slice(0, 7).join(' ') + '...' : userText;

  // 3. Multi-Turn Varying Strategies
  // Turn 1 / Anxiety
  if (isAnxious) {
    if (!memory.usedTechniques.has('anxiety_grounding')) {
      memory.usedTechniques.add('anxiety_grounding');
      return {
        isCrisis: false,
        text: `I hear how heavy and rapid everything feels right now, ${userName}. When anxiety floods the nervous system, your body enters a survival surge, even when the environment is physically safe.\n\nLet's do the **Physiological Sigh** together—it is the fastest biological way to reset your autonomic nervous system:\n\n1. Take two deep inhales through your nose: one long breath, followed immediately by a sharp second top-up sniff.\n2. Open your mouth and exhale all the air out very slowly with a gentle "sigh".\n3. Do this three times.\n\nNotice the physical sensation in your chest as you exhale. What is the main worry demanding your attention right now?`
      };
    } else {
      return {
        isCrisis: false,
        text: `Thank you for staying present with this feeling, ${userName}. Notice that even though the anxiety feels uncomfortable, you are safely here with me right now.\n\nIn Cognitive Behavioral Therapy, we examine the fear: *"Is my mind predicting a catastrophe, or is it reporting real facts?"*\n\nIf the absolute worst-case thought happened, what is one coping resource or strength you would actually rely on? Let's dismantle the fear together.`
      };
    }
  }

  // Overthinking / Rumination
  if (isOverthinking) {
    if (!memory.usedTechniques.has('overthinking_defusion')) {
      memory.usedTechniques.add('overthinking_defusion');
      return {
        isCrisis: false,
        text: `Rumination is like having 20 browser tabs open in your mind all playing loud audio at once, ${userName}.\n\nHere is a therapeutic shift: You do not need to figure everything out right this second. Rumination trick us into believing that "if I just think about this harder, I'll solve it."\n\nInstead, let's practice **Cognitive Defusion**:\nSilently repeat: *"My mind is offering me thoughts about '${keySnippet}'. I can thank my mind for trying to protect me, and let the thought float by like a leaf on a stream."*\n\nWhat is one small physical thing you can look at or touch right in your room right now?`
      };
    } else {
      return {
        isCrisis: false,
        text: `Notice how the mind tries to jump straight to the next "what if", ${userName}. That is just habitual mental chatter.\n\nAsk yourself this grounding question:\n*"Does having this thought right now move me closer to peace, or is it draining my energy?"*\n\nWhat would your kindest, wisest friend say to you about this situation?`
      };
    }
  }

  // Burnout / Work
  if (isBurnout) {
    if (!memory.usedTechniques.has('burnout_permission')) {
      memory.usedTechniques.add('burnout_permission');
      return {
        isCrisis: false,
        text: `Your nervous system is telling you that the current output demands have exceeded your restoration capacity, ${userName}. Burnout is never a character defect—it is biology signaling an imbalance.\n\nRight now, give yourself radical permission to set down invisible expectations. You are allowed to take up space without being constantly productive.\n\nWhat is one boundary or pause you can give yourself today, even if it's just 10 minutes of lying down without screens?`
      };
    } else {
      return {
        isCrisis: false,
        text: `I'm listening closely, ${userName}. When we are drained, even small everyday decisions feel like climbing a mountain.\n\nLet's break things down into the smallest possible micro-step. What is the single tiny action you need to take next—not the entire week's to-do list, just the next 15 minutes?`
      };
    }
  }

  // Sadness / Loneliness
  if (isSad) {
    if (!memory.usedTechniques.has('sadness_validation')) {
      memory.usedTechniques.add('sadness_validation');
      return {
        isCrisis: false,
        text: `I hear the sorrow and weight in what you're sharing, ${userName}. It takes vulnerability to voice this, and I want you to know you are heard and deeply accepted here.\n\nSadness often arrives when something meaningful was lost, unacknowledged, or when we have been strong for far too long. You don't have to fix anything this moment.\n\nIf this feeling had a color or a physical location in your body, where do you feel it most right now?`
      };
    } else {
      return {
        isCrisis: false,
        text: `I'm right here with you, ${userName}. Be gentle with yourself today. When we feel down, our inner critic often compounds the pain with harsh self-judgment.\n\nPlace a gentle hand over your heart or on your shoulder right now. Feel the warmth of your own palm. Say to yourself: *"This is a moment of suffering, and suffering is part of human life. May I be kind to myself right now."*\n\nHow did that touch feel?`
      };
    }
  }

  // Sleep
  if (isSleep) {
    return {
      isCrisis: false,
      text: `When it's night and the world is quiet, our unresolved daytime thoughts echo louder, ${userName}.\n\nTry this **Bedtime Progressive Release**:\n1. Let your jaw unclench, dropping your tongue from the roof of your mouth.\n2. Lower your shoulders 2 inches down into the mattress.\n3. Release the tension in your stomach and thighs.\n4. Tell your mind: *"Everything else can wait until 9:00 AM tomorrow. Tonight is solely for healing and rest."*\n\nWould you like me to walk you through a gentle 2-minute visual story to guide you into calm?`
    };
  }

  // Breathing & Somatics
  if (isBreathing) {
    return {
      isCrisis: false,
      text: `Let's sync up our breathing right now, ${userName}:\n\n🌬️ **Inhale** slowly through your nose for 4 seconds... (1... 2... 3... 4)\n⏸️ **Hold** gently at the peak for 4 seconds... (1... 2... 3... 4)\n💨 **Exhale** smoothly through parted lips for 6 seconds... (1... 2... 3... 4... 5... 6)\n\nFeel your heart rate decelerating during that prolonged exhale. How does your chest and throat feel right now?`
    };
  }

  // General Adaptive Responses (Changes on every turn)
  const generalReflections = [
    `I hear you, ${userName}. When you reflect on "${keySnippet}", what is the primary emotion underneath? Is it fear of the unknown, fatigue, frustration, or seeking safety? Take your time—there is no right or wrong answer here.`,
    `That is a very meaningful realization, ${userName}. In psychotherapy, recognizing these patterns is already 50% of healing. How long have you felt like you had to carry this alone?`,
    `Thank you for sharing that with me so honestly. What would make you feel even 5% lighter or more supported right now?`,
    `I'm listening with care, ${userName}. Sometimes our brain creates elaborate stories to protect us from feeling vulnerable. If we strip away the self-judgment, what is the core truth you need to hear today?`,
    `That makes total sense given what you are navigating. Let's take one mindful breath together right now. What is one thing you can do for yourself today that is purely kind and nourishing?`
  ];

  const chosenReflection = generalReflections[memory.turnCount % generalReflections.length];
  return {
    isCrisis: false,
    text: chosenReflection
  };
}

export const AuraChatbot: React.FC<AuraChatbotProps> = ({ 
  user,
  onOpenCrisis,
  onNavigateHome: _onNavigateHome,
  onNavigatePlans: _onNavigatePlans
}) => {
  const userEmail = (user.email || user.uid || 'guest').toLowerCase().trim();
  const userName = user.name ? user.name.split(' ')[0] : 'there';
  const timerKey = `aura_email_timer_5min_${encodeURIComponent(userEmail)}`;
  const proKey = `aura_email_pro_active_${encodeURIComponent(userEmail)}`;

  // Premium / Pro Status for this user
  const [isPro, setIsPro] = useState<boolean>(() => {
    return user.plan === 'pro_3_months_offer' || 
           user.planStatus === 'active' || 
           localStorage.getItem(proKey) === 'true';
  });

  // 5-Minute Countdown Timer (300 seconds)
  const [secondsRemaining, setSecondsRemaining] = useState<number>(() => {
    if (user.plan === 'pro_3_months_offer' || user.planStatus === 'active' || localStorage.getItem(proKey) === 'true') {
      return FREE_TRIAL_DURATION;
    }
    const saved = localStorage.getItem(timerKey);
    return saved !== null ? Math.max(0, parseInt(saved, 10)) : FREE_TRIAL_DURATION;
  });

  // Payment QR Modal
  const [isPaytmOpen, setIsPaytmOpen] = useState<boolean>(false);

  // Dynamic conversation memory for non-repeating answers
  const memoryRef = useRef<ConversationMemory>({
    turnCount: 0,
    lastTopic: '',
    usedTechniques: new Set()
  });

  // Native Chat Messages State: Always starts fresh from the beginning when user logs in!
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: `msg_welcome_${Date.now()}`,
      sender: 'aura',
      text: `Hello ${userName}! I am Aura, your clinical AI therapist. I provide a calm, confidential, and safe space for you to express whatever is on your mind today.\n\nHow are you feeling right now?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'aura' | 'botpress'>('aura');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // CRITICAL: When user logs in or user email changes, ALWAYS start a fresh new chat from the beginning!
  useEffect(() => {
    const freshUserEmail = (user.email || user.uid || 'guest').toLowerCase().trim();
    const freshProKey = `aura_email_pro_active_${encodeURIComponent(freshUserEmail)}`;
    const freshTimerKey = `aura_email_timer_5min_${encodeURIComponent(freshUserEmail)}`;
    const currentName = user.name ? user.name.split(' ')[0] : 'there';

    const isUserPro = user.plan === 'pro_3_months_offer' || 
                      user.planStatus === 'active' || 
                      localStorage.getItem(freshProKey) === 'true';
    setIsPro(isUserPro);

    // Initialize 5-minute timer fresh for the consultation
    const savedTimer = localStorage.getItem(freshTimerKey);
    setSecondsRemaining(savedTimer !== null ? Math.max(0, parseInt(savedTimer, 10)) : FREE_TRIAL_DURATION);

    // Reset memory for non-repeating dialogue
    memoryRef.current = {
      turnCount: 0,
      lastTopic: '',
      usedTechniques: new Set()
    };

    // Re-initialize conversation from the beginning with a fresh welcome message!
    setMessages([
      {
        id: `msg_welcome_${Date.now()}`,
        sender: 'aura',
        text: `Hello ${currentName}! I am Aura, your clinical AI therapist. I provide a calm, confidential, and safe space for you to express whatever is on your mind today.\n\nHow are you feeling right now?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setInputMessage('');
    setIsTyping(false);
  }, [user.email, user.uid, user.name]);

  // 5-Minute Free Consultation Countdown Timer (300 seconds)
  useEffect(() => {
    if (isPro) return;
    if (secondsRemaining <= 0) return;

    const interval = setInterval(() => {
      setSecondsRemaining(prev => {
        const next = Math.max(0, prev - 1);
        localStorage.setItem(timerKey, next.toString());
        if (next === 0) {
          // 5 minutes reached: Direct to pay the money via Paytm QR!
          setIsPaytmOpen(true);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPro, secondsRemaining, timerKey]);

  // When payment succeeds
  const handlePaymentSuccess = () => {
    setIsPro(true);
    localStorage.setItem(proKey, 'true');
    setSecondsRemaining(FREE_TRIAL_DURATION);
    setIsPaytmOpen(false);
  };

  // Start a fresh new chat from the beginning manually
  const handleStartNewChat = () => {
    memoryRef.current = {
      turnCount: 0,
      lastTopic: '',
      usedTechniques: new Set()
    };
    setMessages([
      {
        id: `msg_welcome_${Date.now()}`,
        sender: 'aura',
        text: `Hello ${userName}! We are starting a brand new consultation session from the beginning. Take a deep, gentle breath. What would you like to focus on today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setInputMessage('');
    setIsTyping(false);
  };

  // Handle sending a message with dynamic AI reflection
  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isTyping) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsTyping(true);

    // Generate non-repetitive dynamic therapeutic reflection
    setTimeout(() => {
      const response = generateDynamicTherapistResponse(text, userName, memoryRef.current);
      const botMsg: ChatMessage = {
        id: `aura_${Date.now()}`,
        sender: 'aura',
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isCrisis: response.isCrisis
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const isTrialExpired = !isPro && secondsRemaining <= 0;

  return (
    <div className="w-full flex flex-col items-center justify-center space-y-4 animate-fade-in">
      <div className="w-full max-w-4xl space-y-3">
        
        {/* Top Status & 5-Minute Timer Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-1">
          {isPro ? (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-semibold shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>Unlimited 3-Month Clinical Consultation Active</span>
            </div>
          ) : (
            <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border shadow-2xs ${
              isTrialExpired 
                ? 'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/40 dark:text-rose-200' 
                : 'bg-amber-500/10 text-amber-900 dark:text-amber-200 border-amber-500/30'
            }`}>
              <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-pulse" />
              <span>
                Free Consultation: <strong className="font-mono text-amber-950 dark:text-amber-100 font-bold">{formatTime(secondsRemaining)}</strong> remaining
              </span>
              <span className="text-amber-600/70">•</span>
              <span className="text-[11px] text-amber-800 dark:text-amber-300 hidden sm:inline">
                5 min trial
              </span>
            </div>
          )}

          {/* Right Header Badges */}
          <div className="flex items-center gap-2">
            {!isPro && (
              <button
                onClick={() => setIsPaytmOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#002E6E] hover:bg-[#003B8E] text-white shadow-xs transition cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-[#00BAF2]" />
                <span>Pay ₹150 via Paytm QR</span>
              </button>
            )}

            <button
              onClick={onOpenCrisis}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 transition shadow-2xs cursor-pointer"
              title="Crisis Support Lifeline 988"
            >
              <PhoneCall className="w-3 h-3 text-rose-600 dark:text-rose-400" />
              <span>Crisis 988</span>
            </button>
          </div>
        </div>

        {/* Chat Window Container */}
        <div className="w-full bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-3xl shadow-xl overflow-hidden flex flex-col h-[650px] relative transition-all">
          
          {/* Header Bar */}
          <div className="px-5 py-3.5 bg-white/95 dark:bg-slate-900/95 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3 backdrop-blur-sm z-20">
            
            {/* Left: Bot Identity */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-800 to-emerald-700 flex items-center justify-center text-white shadow-sm font-bold text-sm">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    Aura AI Clinical Therapist
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Dynamic adaptive dialogue • Starts fresh from the beginning on login
                </p>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleStartNewChat}
                className="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs transition flex items-center gap-1.5 shadow-2xs cursor-pointer"
                title="Start a fresh consultation from the beginning"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Chat</span>
              </button>

              <button
                onClick={() => setActiveTab(activeTab === 'aura' ? 'botpress' : 'aura')}
                className="px-2.5 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 hover:text-slate-900 dark:hover:text-white transition cursor-pointer text-xs flex items-center gap-1 border border-slate-200 dark:border-slate-700"
                title="Toggle between Aura and Botpress Webchat"
              >
                <RotateCw className="w-3.5 h-3.5 text-teal-600" />
                <span className="text-[11px] font-medium">{activeTab === 'aura' ? 'Botpress View' : 'Aura Native'}</span>
              </button>
            </div>
          </div>

          {/* Chat Messages Body or Expired Lock Screen */}
          <div className="flex-1 w-full h-full relative bg-stone-50/60 dark:bg-slate-950 flex flex-col overflow-hidden">
            {isTrialExpired ? (
              /* Direct to Pay Money Screen when 5 minutes expire */
              <div className="absolute inset-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center space-y-4 animate-in fade-in">
                <div className="w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shadow-inner">
                  <Lock className="w-8 h-8" />
                </div>

                <div className="space-y-2 max-w-md">
                  <h3 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                    5-Minute Free Consultation Completed
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Your 5 minutes of free clinical chat consultation have ended. Continue your care with <strong>Plan ₹150 for 3 Months Full Access</strong> through Paytm QR code.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setIsPaytmOpen(true)}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#002E6E] via-[#003B8E] to-[#00BAF2] hover:opacity-95 text-white font-bold text-xs shadow-lg transition flex items-center justify-center gap-2 cursor-pointer transform hover:scale-102"
                  >
                    <QrCode className="w-4 h-4 text-[#00BAF2]" />
                    <span>Pay ₹150 via Paytm QR (3 Months Access)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[11px] text-slate-400">
                  Instant activation upon scanning the Paytm QR code. Sends real notification confirmation.
                </p>
              </div>
            ) : activeTab === 'botpress' ? (
              /* Optional Botpress Cloud Iframe */
              <div className="w-full h-full relative">
                <iframe
                  src={BOTPRESS_CHATBOT_URL}
                  title="Aura External Webchat"
                  className="w-full h-full border-0"
                  allow="microphone; camera; clipboard-write; autoplay"
                />
              </div>
            ) : (
              /* Native Aura Dynamic Therapist Chat Interface (Always fresh from the beginning) */
              <>
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
                  {messages.map((msg) => (
                    <div 
                      key={msg.id}
                      className={`flex gap-3 max-w-[85%] sm:max-w-[78%] ${
                        msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                      }`}
                    >
                      {/* Avatar */}
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs shadow-xs ${
                        msg.sender === 'user' 
                          ? 'bg-slate-700 dark:bg-slate-600' 
                          : 'bg-teal-700 dark:bg-teal-600'
                      }`}>
                        {msg.sender === 'user' ? (
                          <User className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4" />
                        )}
                      </div>

                      {/* Bubble */}
                      <div className={`rounded-2xl px-4 py-3 shadow-xs space-y-1.5 ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-r from-teal-700 to-teal-800 text-white rounded-tr-xs'
                          : msg.isCrisis
                          ? 'bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-900 text-rose-900 dark:text-rose-100 rounded-tl-xs'
                          : 'bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 rounded-tl-xs'
                      }`}>
                        <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line font-sans">
                          {msg.text}
                        </div>
                        <div className={`text-[10px] text-right ${
                          msg.sender === 'user' ? 'text-teal-200' : 'text-slate-400'
                        }`}>
                          {msg.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <div className="flex gap-3 max-w-[80%] mr-auto items-center">
                      <div className="w-8 h-8 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl px-4 py-2.5 shadow-xs flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce [animation-delay:0.2s]" />
                        <span className="w-2 h-2 rounded-full bg-teal-600 animate-bounce [animation-delay:0.4s]" />
                        <span className="text-[11px] text-slate-500 ml-1.5">Aura is reflecting...</span>
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input Bar */}
                <div className="p-3 sm:p-4 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Share what you are feeling... (Press Enter to send)"
                      className="flex-1 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                      disabled={isTrialExpired}
                    />
                    <button
                      type="button"
                      onClick={() => handleSendMessage()}
                      disabled={!inputMessage.trim() || isTyping || isTrialExpired}
                      className="p-2.5 rounded-2xl bg-teal-700 hover:bg-teal-800 disabled:opacity-50 text-white transition shadow-sm cursor-pointer"
                      title="Send message"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Starter Prompts Carousel */}
        {!isTrialExpired && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-3 shadow-xs">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 block mb-2">
              Suggested Prompts (Click to Send)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {STARTER_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  className="text-xs px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 hover:border-teal-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition text-left cursor-pointer border border-transparent"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Paytm QR Modal connected to Plan 150 for 3 Months */}
      <PaytmQRModal
        isOpen={isPaytmOpen}
        onClose={() => setIsPaytmOpen(false)}
        onSuccess={handlePaymentSuccess}
        userEmail={userEmail}
        amount={150}
        planName="Plan ₹150 for 3 Months"
      />
    </div>
  );
};
