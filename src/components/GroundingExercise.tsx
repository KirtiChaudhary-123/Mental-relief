import React, { useState } from 'react';
import { Eye, Hand, Ear, Wind, Sparkles, CheckCircle2, RotateCcw, ArrowRight, ArrowLeft } from 'lucide-react';

interface StepDetail {
  count: number;
  sense: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  prompt: string;
  placeholder: string;
  suggestions: string[];
}

const STEPS: StepDetail[] = [
  {
    count: 5,
    sense: 'Sight',
    icon: Eye,
    color: 'text-sky-600 dark:text-sky-400',
    bgColor: 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800',
    prompt: 'Look around you right now. Find 5 distinct things you can SEE.',
    placeholder: 'e.g. sunlight on the desk, blue mug, pattern on the rug...',
    suggestions: ['A patch of light', 'The texture of the wall', 'A plant or leaf', 'A shadow on the floor', 'An object with color']
  },
  {
    count: 4,
    sense: 'Touch',
    icon: Hand,
    color: 'text-emerald-600 dark:text-emerald-400',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
    prompt: 'Feel your body in the present moment. Notice 4 things you can physically TOUCH or FEEL.',
    placeholder: 'e.g. feet pressing against the floor, fabric of your shirt...',
    suggestions: ['Feet grounded on floor', 'Texture of your shirt sleeve', 'Cool air on your wrists', 'The back of your chair supporting you']
  },
  {
    count: 3,
    sense: 'Sound',
    icon: Ear,
    color: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-50 dark:bg-violet-950/40 border-violet-200 dark:border-violet-800',
    prompt: 'Close your eyes for 3 seconds if comfortable. Notice 3 sounds you can HEAR in this environment.',
    placeholder: 'e.g. a distant bird, the soft hum of the laptop fan...',
    suggestions: ['Distant traffic or wind', 'The rhythm of your breath', 'Hum of electronics or AC']
  },
  {
    count: 2,
    sense: 'Smell',
    icon: Wind,
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
    prompt: 'Gently breathe in. Identify 2 things you can SMELL right now (or recall 2 calming scents).',
    placeholder: 'e.g. fresh morning air, lavender, coffee...',
    suggestions: ['Fresh room air', 'Scent of hand lotion or soap', 'A favorite memory smell like rain']
  },
  {
    count: 1,
    sense: 'Taste / Gratitude',
    icon: Sparkles,
    color: 'text-rose-600 dark:text-rose-400',
    bgColor: 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800',
    prompt: 'Notice 1 taste in your mouth, or speak 1 gentle truth of self-kindness.',
    placeholder: 'e.g. sip of cool water, "I am safe right now, this feeling is passing"',
    suggestions: ['Sip of cool water', '"I am doing the best I can right now"', 'A taste of mint or tea']
  }
];

export const GroundingExercise: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [inputs, setInputs] = useState<Record<number, string[]>>({
    0: ['', '', '', '', ''],
    1: ['', '', '', ''],
    2: ['', '', ''],
    3: ['', ''],
    4: ['']
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const step = STEPS[currentStepIndex];

  const handleInputChange = (index: number, val: string) => {
    setInputs(prev => {
      const currentList = [...(prev[currentStepIndex] || [])];
      currentList[index] = val;
      return { ...prev, [currentStepIndex]: currentList };
    });
  };

  const handleNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    setIsCompleted(false);
    setInputs({
      0: ['', '', '', '', ''],
      1: ['', '', '', ''],
      2: ['', '', ''],
      3: ['', ''],
      4: ['']
    });
  };

  if (isCompleted) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-teal-200 dark:border-slate-800 rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-xl space-y-6">
        <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
            You Are Grounded in the Present
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
            By engaging all 5 physical senses, your brain has signaled to your amygdala that you are safe in this physical room right now.
          </p>
        </div>

        <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200/80 dark:border-teal-800 rounded-2xl p-4 text-xs text-teal-800 dark:text-teal-200 max-w-md mx-auto italic">
          &ldquo;Notice your breathing. Your heart has time to rest. You navigated this moment with courage.&rdquo;
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-medium text-sm transition shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Repeat Exercise
          </button>
        </div>
      </div>
    );
  }

  const Icon = step.icon;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress track */}
      <div className="flex items-center justify-between gap-2 px-2">
        {STEPS.map((s, idx) => (
          <div
            key={idx}
            className={`flex-1 h-2 rounded-full transition-all duration-300 ${
              idx === currentStepIndex
                ? 'bg-teal-600 dark:bg-teal-400'
                : idx < currentStepIndex
                ? 'bg-emerald-500/70'
                : 'bg-slate-200 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>

      <div className={`border rounded-3xl p-6 sm:p-8 shadow-lg transition-all ${step.bgColor}`}>
        {/* Step Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-800/80 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl bg-white dark:bg-slate-900 shadow-sm ${step.color}`}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-slate-500 dark:text-slate-400">
                Step {currentStepIndex + 1} of 5
              </span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                {step.count} Things You Can {step.sense}
              </h3>
            </div>
          </div>
          <span className="text-3xl font-black text-slate-400/50">
            {step.count}
          </span>
        </div>

        {/* Prompt description */}
        <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
          {step.prompt}
        </p>

        {/* Interactive check or type fields */}
        <div className="space-y-3 mb-6">
          {Array.from({ length: step.count }).map((_, itemIdx) => (
            <div key={itemIdx} className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                {itemIdx + 1}
              </span>
              <input
                type="text"
                value={inputs[currentStepIndex]?.[itemIdx] || ''}
                onChange={(e) => handleInputChange(itemIdx, e.target.value)}
                placeholder={step.suggestions[itemIdx % step.suggestions.length] || step.placeholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 shadow-2xs"
              />
            </div>
          ))}
        </div>

        {/* Action navigation */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200/60 dark:border-slate-800/80">
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition ${
              currentStepIndex === 0
                ? 'opacity-30 cursor-not-allowed text-slate-400'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 shadow-2xs'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs sm:text-sm transition shadow-md"
          >
            <span>{currentStepIndex === STEPS.length - 1 ? 'Finish Grounding' : 'Next Sense'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
