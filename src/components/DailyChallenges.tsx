import React, { useState, useEffect } from 'react';
import { Award, CheckCircle2, Circle, Flame, Sparkles, RefreshCw, Heart } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';
import { Challenge } from '../types';

const CHALLENGE_POOL: Omit<Challenge, 'id' | 'completed'>[] = [
  {
    category: 'breathing',
    title: 'Morning Breath Reset',
    description: 'Complete 3 uninterrupted cycles of Box Breathing before looking at your phone notifications.',
    durationMinutes: 2
  },
  {
    category: 'mindfulness',
    title: 'Sensory Micro-Pause',
    description: 'Step near a window or door. Feel the exact temperature of the air on your hands for 60 seconds.',
    durationMinutes: 1
  },
  {
    category: 'gratitude',
    title: 'Unsung Hero Appreciation',
    description: 'Think of one quiet object or person that made your life easier today (like your bed, hot water, or a postal worker) and say thank you in your mind.',
    durationMinutes: 2
  },
  {
    category: 'self-care',
    title: 'Shoulder Drop Practice',
    description: 'Set a reminder to check your shoulders 3 times today. If they are hunched, exhale and release them.',
    durationMinutes: 1
  },
  {
    category: 'movement',
    title: 'Gentle Spine Unfurl',
    description: 'Stand up, reach both arms gently overhead toward the ceiling, inhale deeply, and fold forward gently.',
    durationMinutes: 3
  },
  {
    category: 'mindfulness',
    title: 'Mindful Sip of Water',
    description: 'Drink a glass of cool water slowly, feeling the hydration soothe your throat and chest without rushing.',
    durationMinutes: 2
  }
];

const STORAGE_KEY = 'mental_relief_challenges_v1';
const STREAK_KEY = 'mental_relief_streak_v1';

export const DailyChallenges: React.FC = () => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [streak, setStreak] = useState<number>(3);
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const storedStreak = localStorage.getItem(STREAK_KEY);
      if (storedStreak) setStreak(Number(storedStreak));

      if (stored) {
        setChallenges(JSON.parse(stored));
      } else {
        // Pick 3 fresh challenges
        const selected: Challenge[] = CHALLENGE_POOL.slice(0, 3).map((c, i) => ({
          ...c,
          id: `c-${i}`,
          completed: i === 0 // 1 precompleted for encouragement
        }));
        setChallenges(selected);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(selected));
      }
    } catch {
      // fallback
    }
  }, []);

  const saveChallenges = (updated: Challenge[]) => {
    setChallenges(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleToggle = (id: string) => {
    const updated = challenges.map(c => {
      if (c.id === id) {
        const nextState = !c.completed;
        if (nextState) {
          soundSynth.playBell(528, 2.5);
        }
        return { ...c, completed: nextState, completedAt: nextState ? new Date().toISOString() : undefined };
      }
      return c;
    });

    saveChallenges(updated);

    // If all completed, celebrate
    if (updated.every(c => c.completed)) {
      setShowCelebration(true);
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem(STREAK_KEY, newStreak.toString());
      setTimeout(() => setShowCelebration(false), 4000);
    }
  };

  const handleRefreshChallenges = () => {
    // Pick 3 random
    const shuffled = [...CHALLENGE_POOL].sort(() => 0.5 - Math.random());
    const selected: Challenge[] = shuffled.slice(0, 3).map((c, i) => ({
      ...c,
      id: `c-${Date.now()}-${i}`,
      completed: false
    }));
    saveChallenges(selected);
  };

  const completedCount = challenges.filter(c => c.completed).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Daily Self-Care Micro-Steps
            </span>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
              Today&apos;s Gentle Wellness Challenges
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Micro-actions create safe habits without demanding perfection.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-amber-800 dark:text-amber-300 text-xs font-bold">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>{streak} Day Streak</span>
            </div>

            <button
              onClick={handleRefreshChallenges}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition text-xs"
              title="Get new challenges"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
            <span>Completed Today: {completedCount} of {challenges.length}</span>
            <span>{Math.round((completedCount / (challenges.length || 1)) * 100)}%</span>
          </div>
          <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / (challenges.length || 1)) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Celebration Banner */}
      {showCelebration && (
        <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 rounded-2xl shadow-lg flex items-center justify-between animate-in zoom-in-95 duration-300">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-amber-300" />
            <div>
              <p className="font-bold text-sm">All Daily Challenges Accomplished!</p>
              <p className="text-xs text-emerald-100">You prioritized your nervous system today. Be deeply proud of yourself.</p>
            </div>
          </div>
          <Award className="w-7 h-7 text-amber-300" />
        </div>
      )}

      {/* Challenge Cards */}
      <div className="space-y-3">
        {challenges.map((c) => (
          <div
            key={c.id}
            onClick={() => handleToggle(c.id)}
            className={`cursor-pointer border rounded-2xl p-5 transition-all flex items-start gap-4 select-none ${
              c.completed
                ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/80 shadow-xs'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-teal-400 shadow-sm'
            }`}
          >
            <button
              type="button"
              className={`shrink-0 mt-0.5 transition ${
                c.completed
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-slate-300 dark:text-slate-600 hover:text-slate-400'
              }`}
            >
              {c.completed ? (
                <CheckCircle2 className="w-6 h-6 fill-emerald-100 dark:fill-emerald-950/60" />
              ) : (
                <Circle className="w-6 h-6" />
              )}
            </button>

            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className={`text-sm sm:text-base font-bold ${
                  c.completed
                    ? 'line-through text-slate-500 dark:text-slate-400'
                    : 'text-slate-800 dark:text-white'
                }`}>
                  {c.title}
                </h3>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 capitalize shrink-0">
                  {c.category} • ~{c.durationMinutes}m
                </span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                c.completed ? 'text-slate-400 dark:text-slate-500' : 'text-slate-600 dark:text-slate-300'
              }`}>
                {c.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center text-xs text-slate-400 flex items-center justify-center gap-1.5 pt-2">
        <Heart className="w-3.5 h-3.5 text-rose-400" />
        <span>Consistency over intensity. One gentle choice at a time.</span>
      </div>
    </div>
  );
};
