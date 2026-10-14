import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';

interface BoxBreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PHASES = [
  { name: 'Inhale', duration: 4, instruction: 'Breathe in slowly through your nose...', color: 'from-teal-400 to-emerald-500', scale: 'scale-125' },
  { name: 'Hold', duration: 4, instruction: 'Gently hold your breath, softening your shoulders...', color: 'from-emerald-400 to-cyan-500', scale: 'scale-125' },
  { name: 'Exhale', duration: 4, instruction: 'Slowly release all air through your lips...', color: 'from-cyan-400 to-teal-500', scale: 'scale-75' },
  { name: 'Hold', duration: 4, instruction: 'Rest in quiet stillness before the next inhale...', color: 'from-teal-500 to-teal-400', scale: 'scale-75' }
];

export const BoxBreathingModal: React.FC<BoxBreathingModalProps> = ({ isOpen, onClose }) => {
  const [isActive, setIsActive] = useState(true);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [chime, setChime] = useState(true);

  const phase = PHASES[phaseIdx];

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isOpen && isActive) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setPhaseIdx(curr => {
              const next = (curr + 1) % PHASES.length;
              if (next === 0) setCycles(c => c + 1);
              if (chime) soundSynth.playBell(next === 0 ? 528 : 432, 2.5);
              return next;
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isOpen, isActive, chime]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-stone-900 border border-stone-800 text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl flex flex-col items-center text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-stone-400 hover:text-white rounded-xl hover:bg-white/10 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400 bg-teal-950/80 px-3 py-1 rounded-full border border-teal-800">
          60-Second Box Breathing Pacer (4-4-4-4)
        </span>

        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white mt-2">
          Vagus Nerve Recalibration
        </h3>
        <p className="text-xs text-stone-400 max-w-xs mt-1">
          Synchronize your breath with the expanding and contracting orb.
        </p>

        {/* Breathing Orb */}
        <div className="relative my-8 flex items-center justify-center h-52 w-52">
          <div
            className={`w-40 h-40 rounded-full bg-gradient-to-tr ${phase.color} flex flex-col items-center justify-center text-white shadow-2xl transition-all duration-1000 transform ${
              isActive ? phase.scale : 'scale-100'
            }`}
            style={{
              boxShadow: '0 0 50px rgba(20, 184, 166, 0.45)'
            }}
          >
            <span className="text-xs font-bold uppercase tracking-wider opacity-90 drop-shadow-sm">
              {phase.name}
            </span>
            <span className="text-5xl font-serif font-bold tracking-tight my-1">
              {timeLeft}
            </span>
            <span className="text-[10px] uppercase tracking-widest opacity-80">
              Seconds
            </span>
          </div>
        </div>

        {/* Instruction */}
        <p className="text-sm font-medium text-stone-200 h-8 flex items-center justify-center">
          {phase.instruction}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs text-stone-400 mt-2">
          <span>Cycles completed: <strong className="text-teal-300">{cycles}</strong></span>
          <span>•</span>
          <span className="flex items-center gap-1 text-teal-300">
            <Sparkles className="w-3.5 h-3.5" />
            Biological safety signal
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={() => setIsActive(!isActive)}
            className="px-6 py-2.5 bg-teal-600 hover:bg-teal-500 text-stone-950 font-bold rounded-full text-xs transition cursor-pointer flex items-center gap-2"
          >
            {isActive ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{isActive ? 'Pause' : 'Resume'}</span>
          </button>

          <button
            onClick={() => { setCycles(0); setPhaseIdx(0); setTimeLeft(4); }}
            className="p-2.5 bg-stone-800 hover:bg-stone-700 text-stone-300 rounded-full text-xs transition cursor-pointer"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setChime(!chime)}
            className={`p-2.5 rounded-full text-xs transition cursor-pointer ${
              chime ? 'bg-teal-900/60 text-teal-300' : 'bg-stone-800 text-stone-500'
            }`}
            title="Toggle Bell Chime"
          >
            {chime ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};
