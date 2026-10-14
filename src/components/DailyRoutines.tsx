import React, { useState } from 'react';
import { 
  Sun, 
  CloudSun, 
  Moon, 
  Flame, 
  CheckCircle2, 
  Circle, 
  Bot, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { ViewTab } from '../types';

interface DailyRoutinesProps {
  onNavigate: (view: ViewTab) => void;
}

interface RoutineItem {
  id: string;
  period: 'morning' | 'afternoon' | 'evening';
  title: string;
  desc: string;
  time: string;
  completed: boolean;
}

const DEFAULT_ROUTINES: RoutineItem[] = [
  {
    id: 'r1',
    period: 'morning',
    title: 'Natural Light & Hydration',
    desc: 'Drink 300ml water and view direct morning sunlight for 5–10 minutes to set your circadian cortisol rhythm.',
    time: '8:00 AM',
    completed: true
  },
  {
    id: 'r2',
    period: 'morning',
    title: '3-Minute Box Breathing Reset',
    desc: 'Perform 4 cycles of 4-4-4-4 Box Breathing before opening email notifications or checking social media.',
    time: '8:15 AM',
    completed: true
  },
  {
    id: 'r3',
    period: 'afternoon',
    title: 'Midday Shoulder Drop & Somatic Walk',
    desc: 'Step away from screens. Exhale deeply, drop shoulders away from ears, and walk 5 minutes at an easy unhurried pace.',
    time: '1:30 PM',
    completed: false
  },
  {
    id: 'r4',
    period: 'afternoon',
    title: '5-4-3-2-1 Sensory Grounding',
    desc: 'Identify 5 objects, 4 physical textures, 3 ambient sounds to recalibrate nervous hyperarousal.',
    time: '4:00 PM',
    completed: false
  },
  {
    id: 'r5',
    period: 'evening',
    title: 'Digital Sunset & Blue Light Reduction',
    desc: 'Dim overhead lighting. Switch mobile displays to warm night mode 60 minutes prior to intended sleep.',
    time: '9:30 PM',
    completed: false
  },
  {
    id: 'r6',
    period: 'evening',
    title: 'Gratitude Reflection & 4-7-8 Breath',
    desc: 'Acknowledge 3 moments of relief today. Complete 4 rounds of relaxing 4-7-8 breathing in bed.',
    time: '10:30 PM',
    completed: false
  }
];

export const DailyRoutines: React.FC<DailyRoutinesProps> = ({ onNavigate }) => {
  const [routines, setRoutines] = useState<RoutineItem[]>(DEFAULT_ROUTINES);
  const [streak, setStreak] = useState(4);

  const toggleItem = (id: string) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const completedCount = routines.filter(r => r.completed).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
          Nervous System Calibration
        </span>
        <h2 className="text-3xl font-serif font-bold text-stone-900">
          Daily Regulation Routine
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 font-sans">
          Small, repeated signals of biological safety calm down chronic cortisol and rewire baseline resilience.
        </p>
      </div>

      {/* Streak and Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-lg">
            <Flame className="w-5 h-5 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <div className="text-xs text-stone-500 font-medium">Regulation Streak</div>
            <div className="text-lg font-bold text-stone-900 font-serif">{streak} Days Consistent</div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-800 flex items-center justify-center font-bold text-lg">
            <CheckCircle2 className="w-5 h-5 text-teal-700" />
          </div>
          <div>
            <div className="text-xs text-stone-500 font-medium">Today&apos;s Habits</div>
            <div className="text-lg font-bold text-stone-900 font-serif">{completedCount} of {routines.length} Done</div>
          </div>
        </div>

        <div className="p-4 bg-white rounded-2xl border border-stone-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-lg">
            <Sparkles className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="text-xs text-stone-500 font-medium">Vagal Tone State</div>
            <div className="text-lg font-bold text-emerald-800 font-serif">Equilibrium</div>
          </div>
        </div>
      </div>

      {/* Routine Cards List */}
      <div className="space-y-3">
        {routines.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
              item.completed 
                ? 'bg-emerald-50/40 border-emerald-200/80' 
                : 'bg-white border-stone-200 hover:border-teal-400 shadow-2xs'
            }`}
          >
            <button
              type="button"
              className="mt-0.5 text-stone-400 shrink-0 cursor-pointer"
            >
              {item.completed ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-100" />
              ) : (
                <Circle className="w-6 h-6 hover:text-teal-700" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                    item.period === 'morning' ? 'bg-amber-100 text-amber-900' :
                    item.period === 'afternoon' ? 'bg-sky-100 text-sky-900' :
                    'bg-indigo-100 text-indigo-900'
                  }`}>
                    {item.period}
                  </span>
                  <h4 className={`text-sm sm:text-base font-bold ${item.completed ? 'line-through text-stone-400' : 'text-stone-900'}`}>
                    {item.title}
                  </h4>
                </div>
                <span className="text-xs text-stone-400 font-mono shrink-0">
                  {item.time}
                </span>
              </div>
              <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${item.completed ? 'text-stone-400' : 'text-stone-600'}`}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA to talk to AI Therapist */}
      <div className="bg-gradient-to-r from-teal-900 via-stone-850 to-teal-950 text-white rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1 text-center sm:text-left">
          <h4 className="font-serif font-bold text-lg text-white">
            Need adjustments to your routine?
          </h4>
          <p className="text-xs text-stone-300">
            Talk to Aura AI Therapist to customize exercises for your specific autonomic nervous system profile.
          </p>
        </div>
        <button
          onClick={() => onNavigate('chat')}
          className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold rounded-xl text-xs transition cursor-pointer flex items-center gap-1.5 shrink-0"
        >
          <Bot className="w-4 h-4" />
          <span>Consult Aura AI Therapist</span>
        </button>
      </div>
    </div>
  );
};
