import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';

type ExerciseType = 'box' | '478' | 'equal';

interface PhaseConfig {
  name: string;
  duration: number;
  instruction: string;
  orbScale: string;
  color: string;
}

const EXERCISES: Record<ExerciseType, { name: string; description: string; phases: PhaseConfig[] }> = {
  box: {
    name: 'Box Breathing (4-4-4-4)',
    description: 'Used by mindfulness experts and Navy SEALs to regain mental clarity, steady heart rate, and dissolve anxiety.',
    phases: [
      { name: 'Inhale', duration: 4, instruction: 'Breathe in slowly through your nose...', orbScale: 'scale-125', color: 'from-teal-400 to-emerald-500' },
      { name: 'Hold', duration: 4, instruction: 'Gently hold your breath, relax shoulders...', orbScale: 'scale-125', color: 'from-emerald-400 to-cyan-500' },
      { name: 'Exhale', duration: 4, instruction: 'Slowly release all air through your mouth...', orbScale: 'scale-75', color: 'from-cyan-400 to-sky-500' },
      { name: 'Hold', duration: 4, instruction: 'Rest gently in stillness before the next breath...', orbScale: 'scale-75', color: 'from-sky-400 to-teal-400' }
    ]
  },
  '478': {
    name: '4-7-8 Relaxing Breath',
    description: 'Dr. Andrew Weil’s natural nervous system tranquilizer to release tension and prepare for deep rest.',
    phases: [
      { name: 'Inhale', duration: 4, instruction: 'Inhale deeply and quietly through nose...', orbScale: 'scale-125', color: 'from-indigo-400 to-violet-500' },
      { name: 'Hold', duration: 7, instruction: 'Gently hold breath, soften face and jaw...', orbScale: 'scale-125', color: 'from-violet-400 to-purple-500' },
      { name: 'Exhale', duration: 8, instruction: 'Exhale completely with an audible whoosh...', orbScale: 'scale-75', color: 'from-purple-400 to-teal-500' }
    ]
  },
  equal: {
    name: 'Equal Breathing (Sama Vritti)',
    description: 'Balance energy and soothe autonomic nervous response with rhythmic 5-second breath cycles.',
    phases: [
      { name: 'Inhale', duration: 5, instruction: 'Smooth, even inhale filling lungs...', orbScale: 'scale-125', color: 'from-emerald-400 to-teal-500' },
      { name: 'Exhale', duration: 5, instruction: 'Smooth, even exhale letting go...', orbScale: 'scale-75', color: 'from-teal-400 to-cyan-500' }
    ]
  }
};

export const BreathingTools: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ExerciseType>('box');
  const [isActive, setIsActive] = useState<boolean>(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState<number>(0);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(EXERCISES.box.phases[0].duration);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const [audioChime, setAudioChime] = useState<boolean>(true);

  const activeConfig = EXERCISES[selectedType];
  const currentPhase = activeConfig.phases[currentPhaseIndex];

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const switchExercise = (type: ExerciseType) => {
    setIsActive(false);
    setSelectedType(type);
    setCurrentPhaseIndex(0);
    setSecondsRemaining(EXERCISES[type].phases[0].duration);
    setCyclesCompleted(0);
  };

  const handleNextPhase = useCallback(() => {
    setCurrentPhaseIndex(prevPhase => {
      const nextIndex = (prevPhase + 1) % activeConfig.phases.length;
      if (nextIndex === 0) {
        setCyclesCompleted(c => c + 1);
      }
      setSecondsRemaining(activeConfig.phases[nextIndex].duration);

      if (audioChime) {
        // Play soft zen chime
        soundSynth.playBell(nextIndex === 0 ? 528 : 432, 2.5);
      }
      return nextIndex;
    });
  }, [activeConfig.phases, audioChime]);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            handleNextPhase();
            return 1;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, handleNextPhase]);

  const toggleActive = () => {
    if (!isActive && audioChime) {
      soundSynth.playBell(432, 2.0);
    }
    setIsActive(!isActive);
  };

  const resetExercise = () => {
    setIsActive(false);
    setCurrentPhaseIndex(0);
    setSecondsRemaining(activeConfig.phases[0].duration);
    setCyclesCompleted(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Exercise selector buttons */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800/80 rounded-2xl max-w-xl mx-auto">
        {(Object.keys(EXERCISES) as ExerciseType[]).map((type) => (
          <button
            key={type}
            onClick={() => switchExercise(type)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
              selectedType === type
                ? 'bg-white dark:bg-slate-900 text-teal-800 dark:text-teal-300 shadow-md font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {type === 'box' ? 'Box Breathing' : type === '478' ? '4-7-8 Breath' : 'Equal Breath'}
          </button>
        ))}
      </div>

      {/* Main interactive breathing stage */}
      <div className="bg-gradient-to-b from-teal-900/10 via-emerald-900/5 to-transparent dark:from-slate-900 dark:to-slate-950 border border-teal-100 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden flex flex-col items-center justify-center text-center min-h-[460px]">
        {/* Subtle decorative aura */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-md w-full flex flex-col items-center">
          <div className="mb-6">
            <span className="text-xs uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 bg-teal-100/70 dark:bg-teal-900/40 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
              {activeConfig.name}
            </span>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 line-clamp-2">
              {activeConfig.description}
            </p>
          </div>

          {/* Interactive Breathing Orb */}
          <div className="relative flex items-center justify-center my-6 h-60 w-60">
            {/* Outer pulsating wave ring */}
            <div
              className={`absolute inset-0 rounded-full border border-teal-400/30 dark:border-teal-500/20 transition-all duration-1000 ${
                isActive ? 'scale-115 opacity-80' : 'scale-100 opacity-20'
              }`}
            />
            <div
              className={`absolute inset-3 rounded-full border-2 border-dashed border-teal-300/40 dark:border-teal-400/20 transition-all duration-1000 ${
                isActive ? 'scale-105 rotate-45' : 'scale-95'
              }`}
            />

            {/* Main Orb */}
            <div
              className={`w-44 h-44 rounded-full bg-gradient-to-tr ${currentPhase.color} flex flex-col items-center justify-center text-white shadow-2xl transition-all duration-1000 transform ${
                isActive ? currentPhase.orbScale : 'scale-100'
              }`}
              style={{
                boxShadow: isActive ? '0 0 50px rgba(45, 212, 191, 0.45)' : '0 10px 25px rgba(0,0,0,0.1)'
              }}
            >
              <span className="text-sm font-semibold tracking-wide uppercase opacity-90 drop-shadow-sm">
                {currentPhase.name}
              </span>
              <span className="text-5xl font-extrabold tracking-tighter my-1 drop-shadow-md">
                {secondsRemaining}
              </span>
              <span className="text-[10px] uppercase tracking-widest opacity-80 font-medium">
                Seconds
              </span>
            </div>
          </div>

          {/* Calming phase guidance instruction */}
          <div className="h-12 flex items-center justify-center">
            <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200 transition-opacity duration-300">
              {currentPhase.instruction}
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex items-center gap-6 mt-4 text-xs text-slate-500 dark:text-slate-400">
            <div>
              Cycles completed: <span className="font-bold text-slate-800 dark:text-slate-100">{cyclesCompleted}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Slowing heart rate</span>
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-3 mt-8">
            <button
              onClick={toggleActive}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all shadow-md transform hover:-translate-y-0.5 active:translate-y-0 ${
                isActive
                  ? 'bg-amber-600 hover:bg-amber-700 text-white'
                  : 'bg-teal-700 hover:bg-teal-800 text-white'
              }`}
            >
              {isActive ? (
                <>
                  <Pause className="w-4 h-4 fill-current" />
                  Pause Session
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  Begin Breathing
                </>
              )}
            </button>

            <button
              onClick={resetExercise}
              title="Reset cycle counter"
              className="p-3 rounded-full bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setAudioChime(!audioChime)}
              title={audioChime ? "Mute phase transition chime" : "Enable phase transition chime"}
              className={`p-3 rounded-full transition ${
                audioChime
                  ? 'bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-400'
              }`}
            >
              {audioChime ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
