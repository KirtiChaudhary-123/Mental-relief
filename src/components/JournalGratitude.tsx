import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Heart, Trash2, Download, Plus, Check } from 'lucide-react';
import { JournalEntry } from '../types';

const PROMPTS = [
  "What is something small that brought a moment of peace today?",
  "What is a heavy expectation you can give yourself permission to drop?",
  "Who is someone you appreciate having in your corner, and why?",
  "Name a physical sensation you feel right now without labeling it good or bad.",
  "Write a note of unconditional compassion to yourself as if to a dear friend."
];

const STORAGE_KEY = 'mental_relief_journal_entries_v1';

export const JournalGratitude: React.FC = () => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [mode, setMode] = useState<'gratitude' | 'reflection'>('gratitude');
  const [activeFilter, setActiveFilter] = useState<'all' | 'gratitude' | 'reflection'>('all');

  // Gratitude state
  const [g1, setG1] = useState('');
  const [g2, setG2] = useState('');
  const [g3, setG3] = useState('');

  // Reflection state
  const [reflectionTitle, setReflectionTitle] = useState('');
  const [reflectionBody, setReflectionBody] = useState('');
  const [currentPrompt, setCurrentPrompt] = useState(PROMPTS[0]);

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setEntries(JSON.parse(stored));
      } else {
        const sample: JournalEntry[] = [
          {
            id: 'j1',
            timestamp: new Date(Date.now() - 86400000).toISOString(),
            type: 'gratitude',
            content: 'Three moments of light today',
            gratitudes: [
              'The smell of fresh morning coffee brewing',
              'A reassuring text message from a close friend',
              'Sitting quietly for 5 minutes during box breathing'
            ]
          },
          {
            id: 'j2',
            timestamp: new Date().toISOString(),
            type: 'reflection',
            title: 'Releasing the need to rush',
            content: 'I realized today that racing against imaginary deadlines only fuels panic. When I pause and breathe, everything unfolds with more clarity.'
          }
        ];
        setEntries(sample);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
      }
    } catch {
      // ignore
    }
  }, []);

  const saveToStorage = (updated: JournalEntry[]) => {
    setEntries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleSaveGratitude = (e: React.FormEvent) => {
    e.preventDefault();
    if (!g1.trim() && !g2.trim() && !g3.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      type: 'gratitude',
      content: 'Three Good Things Today',
      gratitudes: [g1.trim() || 'A peaceful moment', g2.trim() || 'Comfortable breath', g3.trim() || 'Safe shelter']
    };

    saveToStorage([newEntry, ...entries]);
    setG1('');
    setG2('');
    setG3('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflectionBody.trim()) return;

    const newEntry: JournalEntry = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      type: 'reflection',
      title: reflectionTitle.trim() || 'Mindful Reflection',
      content: reflectionBody.trim()
    };

    saveToStorage([newEntry, ...entries]);
    setReflectionTitle('');
    setReflectionBody('');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleDelete = (id: string) => {
    saveToStorage(entries.filter(e => e.id !== id));
  };

  const handleExport = () => {
    const textContent = entries.map(e => {
      const date = new Date(e.timestamp).toLocaleDateString();
      if (e.type === 'gratitude' && e.gratitudes) {
        return `[${date}] GRATITUDE (3 Good Things):\n1. ${e.gratitudes[0]}\n2. ${e.gratitudes[1]}\n3. ${e.gratitudes[2]}\n\n`;
      }
      return `[${date}] REFLECTION: ${e.title || 'Untitled'}\n${e.content}\n\n`;
    }).join('-----------------------------------------\n');

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mental-relief-journal-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredEntries = entries.filter(e => {
    if (activeFilter === 'all') return true;
    return e.type === activeFilter;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header and Toggle */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              Private Journal & Gratitude
            </span>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
              Unpack Your Thoughts & Ground Your Mind
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              All entries are kept strictly in your local browser storage. No accounts required.
            </p>
          </div>

          {/* Mode Switch */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl">
            <button
              onClick={() => setMode('gratitude')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                mode === 'gratitude'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Three Good Things
            </button>
            <button
              onClick={() => setMode('reflection')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                mode === 'reflection'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Reflective Writing
            </button>
          </div>
        </div>

        {/* Input Form based on mode */}
        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
          {mode === 'gratitude' ? (
            <form onSubmit={handleSaveGratitude} className="space-y-4">
              <div className="bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 rounded-2xl p-4 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <Heart className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Research demonstrates that recording 3 specific good things each day physically trains the brain to notice safety and delight.
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 flex items-center justify-center text-xs font-bold shrink-0">1</span>
                  <input
                    type="text"
                    required
                    value={g1}
                    onChange={(e) => setG1(e.target.value)}
                    placeholder="One small thing that made you smile or feel relieved today..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 flex items-center justify-center text-xs font-bold shrink-0">2</span>
                  <input
                    type="text"
                    value={g2}
                    onChange={(e) => setG2(e.target.value)}
                    placeholder="A person, creature, or comforting element in your space..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-900/60 text-teal-800 dark:text-teal-300 flex items-center justify-center text-xs font-bold shrink-0">3</span>
                  <input
                    type="text"
                    value={g3}
                    onChange={(e) => setG3(e.target.value)}
                    placeholder="Something you appreciate about your own resilience today..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedSuccess && (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 animate-in fade-in">
                    <Check className="w-4 h-4" /> Saved to your gratitude journal!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl text-sm transition shadow-md"
                >
                  Save Gratitude Entry
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSaveReflection} className="space-y-4">
              {/* Prompt box */}
              <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-2xl p-4 flex items-start justify-between gap-3 text-xs sm:text-sm text-teal-900 dark:text-teal-200">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold block mb-0.5">Gentle Thought Prompt:</span>
                    <span className="font-serif-accent italic">&ldquo;{currentPrompt}&rdquo;</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const next = PROMPTS[(PROMPTS.indexOf(currentPrompt) + 1) % PROMPTS.length];
                    setCurrentPrompt(next);
                  }}
                  className="shrink-0 px-2.5 py-1 bg-white dark:bg-slate-800 border border-teal-200 dark:border-teal-700 rounded-lg text-xs font-medium text-teal-700 dark:text-teal-300 hover:bg-teal-100"
                >
                  New Prompt
                </button>
              </div>

              <div>
                <input
                  type="text"
                  value={reflectionTitle}
                  onChange={(e) => setReflectionTitle(e.target.value)}
                  placeholder="Title or focus of this reflection..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 mb-3"
                />
                <textarea
                  rows={4}
                  required
                  value={reflectionBody}
                  onChange={(e) => setReflectionBody(e.target.value)}
                  placeholder="Pour your thoughts freely without filtering. Let whatever wants to be written flow..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedSuccess && (
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 animate-in fade-in">
                    <Check className="w-4 h-4" /> Reflection stored privately!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-xl text-sm transition shadow-md"
                >
                  Save Reflection
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Entries List */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-teal-600" />
            <h3 className="font-bold text-lg text-slate-800 dark:text-white">
              Past Journal Entries ({filteredEntries.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            {/* Filter */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
              {(['all', 'gratitude', 'reflection'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1 rounded-lg capitalize transition ${
                    activeFilter === f
                      ? 'bg-teal-700 text-white font-medium shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {entries.length > 0 && (
              <button
                onClick={handleExport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                title="Download your entries as .txt file"
              >
                <Download className="w-3.5 h-3.5" />
                Export
              </button>
            )}
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-400">
            No entries found for this filter. Write your thoughts above!
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEntries.map(entry => {
              const dateStr = new Date(entry.timestamp).toLocaleDateString(undefined, {
                weekday: 'long',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              });
              return (
                <div
                  key={entry.id}
                  className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs border-b border-slate-200/60 dark:border-slate-700/60 pb-2">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                        entry.type === 'gratitude'
                          ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                          : 'bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                      }`}>
                        {entry.type}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-medium">{dateStr}</span>
                    </div>

                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {entry.type === 'gratitude' && entry.gratitudes ? (
                    <div className="space-y-1.5 pl-1">
                      {entry.gratitudes.map((g: string, idx: number) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                          <span className="text-teal-600 dark:text-teal-400 font-bold">•</span>
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      {entry.title && (
                        <h4 className="font-semibold text-sm text-slate-800 dark:text-white mb-1">
                          {entry.title}
                        </h4>
                      )}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                        {entry.content}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
