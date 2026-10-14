import React, { useState, useEffect } from 'react';
import { Smile, Frown, Meh, Sparkles, Calendar, Trash2, TrendingUp, Check } from 'lucide-react';
import { MoodEntry } from '../types';

const MOOD_OPTIONS: { label: MoodEntry['moodLabel']; icon: string; score: number; color: string }[] = [
  { label: 'Joyful', icon: '🌟', score: 5, color: 'hover:bg-amber-100 border-amber-300 text-amber-700' },
  { label: 'Calm', icon: '🌿', score: 4.5, color: 'hover:bg-teal-100 border-teal-300 text-teal-700' },
  { label: 'Content', icon: '☀️', score: 4, color: 'hover:bg-emerald-100 border-emerald-300 text-emerald-700' },
  { label: 'Neutral', icon: '🌤️', score: 3, color: 'hover:bg-slate-100 border-slate-300 text-slate-700' },
  { label: 'Tired', icon: '🌙', score: 2.5, color: 'hover:bg-indigo-100 border-indigo-300 text-indigo-700' },
  { label: 'Anxious', icon: '🌊', score: 2, color: 'hover:bg-cyan-100 border-cyan-300 text-cyan-700' },
  { label: 'Overwhelmed', icon: '⚡', score: 1.5, color: 'hover:bg-rose-100 border-rose-300 text-rose-700' },
  { label: 'Sad', icon: '🌧️', score: 1, color: 'hover:bg-blue-100 border-blue-300 text-blue-700' },
];

const TAG_SUGGESTIONS = [
  'Sleep', 'Work', 'Relationships', 'Physical Health', 'Exercise', 'Screen Time', 'Nature', 'Alone Time', 'Nutrition'
];

const STORAGE_KEY = 'mental_relief_mood_history_v1';

export const MoodTracker: React.FC = () => {
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [selectedMood, setSelectedMood] = useState<MoodEntry['moodLabel']>('Calm');
  const [energy, setEnergy] = useState<number>(6);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Sleep']);
  const [note, setNote] = useState<string>('');
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Load from local storage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      } else {
        // Seed initial friendly entries
        const initial: MoodEntry[] = [
          {
            id: 'm1',
            timestamp: new Date(Date.now() - 86400000 * 3).toISOString(),
            rating: 3,
            moodLabel: 'Neutral',
            energy: 5,
            tags: ['Work', 'Sleep'],
            note: 'Busy start to the week, felt a bit drained.'
          },
          {
            id: 'm2',
            timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
            rating: 4.5,
            moodLabel: 'Calm',
            energy: 7,
            tags: ['Exercise', 'Nature'],
            note: 'Took a mindful walk outside and felt centered.'
          },
          {
            id: 'm3',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            rating: 4,
            moodLabel: 'Content',
            energy: 6,
            tags: ['Alone Time'],
            note: 'Relaxing evening reading with soundscapes.'
          }
        ];
        setEntries(initial);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      }
    } catch {
      // fallback
    }
  }, []);

  const saveEntries = (newEntries: MoodEntry[]) => {
    setEntries(newEntries);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
    } catch {
      // ignore
    }
  };

  const handleToggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(prev => prev.filter(t => t !== tag));
    } else {
      setSelectedTags(prev => [...prev, tag]);
    }
  };

  const handleSaveMood = (e: React.FormEvent) => {
    e.preventDefault();
    const moodConfig = MOOD_OPTIONS.find(m => m.label === selectedMood) || MOOD_OPTIONS[1];

    const newEntry: MoodEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      rating: moodConfig.score,
      moodLabel: selectedMood,
      energy,
      tags: selectedTags,
      note: note.trim() || undefined
    };

    const updated = [newEntry, ...entries];
    saveEntries(updated);
    setNote('');
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const handleDeleteEntry = (id: string) => {
    const filtered = entries.filter(e => e.id !== id);
    saveEntries(filtered);
  };

  // Recent 7 days calculation
  const recent7 = entries.slice(0, 7).reverse();
  const avgRating = entries.length > 0 
    ? (entries.reduce((acc, curr) => acc + curr.rating, 0) / entries.length).toFixed(1)
    : '4.0';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Daily Emotional Pulse
            </span>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
              How is your mind feeling right now?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Check in without judgment. Naming emotions activates the prefrontal cortex and reduces emotional reactivity.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 dark:bg-slate-800/80 px-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
            <div>
              <div className="text-slate-400 font-medium">Weekly Average</div>
              <div className="text-lg font-bold text-teal-700 dark:text-teal-300">{avgRating} / 5.0</div>
            </div>
            <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
            <div>
              <div className="text-slate-400 font-medium">Total Check-ins</div>
              <div className="text-lg font-bold text-slate-800 dark:text-white">{entries.length} days</div>
            </div>
          </div>
        </div>

        {/* New Mood Form */}
        <form onSubmit={handleSaveMood} className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 space-y-6">
          {/* Mood Buttons */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Select Your Dominant Emotion
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MOOD_OPTIONS.map((opt) => {
                const isSelected = selectedMood === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => setSelectedMood(opt.label)}
                    className={`p-3 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                      isSelected
                        ? 'bg-teal-50 dark:bg-teal-950/60 border-teal-500 ring-2 ring-teal-500/30 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-white">
                        {opt.label}
                      </div>
                      <div className="text-[11px] text-slate-400 font-medium">
                        Rating: {opt.score}/5
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Energy Slider */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Physical & Mental Energy: <span className="text-teal-700 dark:text-teal-300 font-bold">{energy}/10</span>
              </label>
              <span className="text-slate-400">
                {energy <= 3 ? 'Exhausted' : energy <= 6 ? 'Moderate' : 'Vibrant'}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={energy}
              onChange={(e) => setEnergy(Number(e.target.value))}
              className="w-full accent-teal-600 h-2 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
            />
          </div>

          {/* Context tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Contributing Factors (Tags)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TAG_SUGGESTIONS.map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleToggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                      active
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                    }`}
                  >
                    {active ? `✓ ${tag}` : `+ ${tag}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reflection note */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Gentle Reflection / What is on your mind? (Optional)
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Taking things one step at a time today, feeling a bit rushed this morning..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
            />
          </div>

          <div className="flex items-center justify-between">
            {isSaved && (
              <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 animate-in fade-in">
                <Check className="w-4 h-4" />
                Mood check-in saved to private device storage!
              </span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl text-sm transition shadow-md"
              >
                Log Today&apos;s Mood
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 7-Day Trend Chart & History */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-teal-600" />
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">
              Recent Mood Trajectory
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Last {recent7.length} logged check-ins
          </span>
        </div>

        {/* Visual Bar Graph */}
        <div className="h-40 flex items-end justify-between gap-2 pt-6 pb-2 px-4 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-800">
          {recent7.length === 0 ? (
            <div className="w-full h-full flex items-center justify-center text-xs text-slate-400">
              No entries logged yet. Record your first mood above!
            </div>
          ) : (
            recent7.map((entry) => {
              const heightPercent = Math.max(15, (entry.rating / 5) * 100);
              const dateStr = new Date(entry.timestamp).toLocaleDateString(undefined, { weekday: 'short' });
              const moodOpt = MOOD_OPTIONS.find(m => m.label === entry.moodLabel);
              return (
                <div key={entry.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <span className="text-sm opacity-90 group-hover:scale-125 transition-transform">
                    {moodOpt?.icon || '🌿'}
                  </span>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full max-w-[42px] bg-gradient-to-t from-teal-600 to-emerald-400 rounded-t-xl group-hover:from-teal-500 group-hover:to-emerald-300 transition-all shadow-xs"
                    title={`${entry.moodLabel} (${entry.rating}/5)`}
                  />
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {dateStr}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* History Log */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Check-In Log
          </h4>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 flex items-start justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 dark:text-white">
                      {entry.moodLabel}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-500">
                      {new Date(entry.timestamp).toLocaleDateString()} at{' '}
                      {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-bold">
                      Energy: {entry.energy}/10
                    </span>
                  </div>
                  {entry.note && (
                    <p className="text-slate-600 dark:text-slate-300 italic">
                      &ldquo;{entry.note}&rdquo;
                    </p>
                  )}
                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {entry.tags.map((t: string) => (
                        <span key={t} className="px-2 py-0.5 bg-slate-200/60 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md text-[10px]">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleDeleteEntry(entry.id)}
                  className="text-slate-400 hover:text-rose-600 p-1.5 transition"
                  title="Delete entry"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
