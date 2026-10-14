import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle, ChevronRight, RotateCcw } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';

interface BodyZone {
  id: string;
  name: string;
  prompt: string;
  action: string;
  affirmation: string;
}

const BODY_ZONES: BodyZone[] = [
  {
    id: 'jaw-face',
    name: 'Face, Forehead & Jaw',
    prompt: 'Unclench your teeth. Let your tongue drop gently from the roof of your mouth. Soften the muscles around your eyes and brow.',
    action: 'Gently squeeze your facial muscles for 3 seconds, then release completely with a long exhale.',
    affirmation: 'My thoughts soften. My mind does not need to brace.'
  },
  {
    id: 'neck-shoulders',
    name: 'Neck & Shoulders',
    prompt: 'Drop your shoulders away from your ears. Most stress accumulates here as an unconscious armor.',
    action: 'Shrug shoulders high toward your ears, hold 3 seconds, then let them drop heavily down.',
    affirmation: 'I release burdens that are not mine to carry.'
  },
  {
    id: 'chest-heart',
    name: 'Chest & Ribcage',
    prompt: 'Notice your heart beating faithfully. Allow your chest to soften rather than holding tightness.',
    action: 'Place a gentle warm hand over the center of your chest. Feel the rise and fall of your breath.',
    affirmation: 'I am safe in this moment. My heartbeat is natural and steady.'
  },
  {
    id: 'abdomen-belly',
    name: 'Belly & Diaphragm',
    prompt: 'Release your stomach. We often clench our core during anxiety. Let your belly expand freely like a balloon.',
    action: 'Inhale deeply so your hand on your belly moves outward. Exhale and feel total ease.',
    affirmation: 'I give myself permission to soften and rest.'
  },
  {
    id: 'hands-arms',
    name: 'Hands, Wrists & Arms',
    prompt: 'Open your palms. Notice any tightness in your fingers or forearms.',
    action: 'Make gentle fists for 3 seconds, then uncurl your fingers open, releasing all grip.',
    affirmation: 'I let go of needing to control everything.'
  },
  {
    id: 'feet-legs',
    name: 'Legs & Feet Grounding',
    prompt: 'Feel the solid floor supporting both feet. Gravity holds you effortlessly.',
    action: 'Gently press your soles into the floor, feel the ground beneath you, then release.',
    affirmation: 'I am grounded, rooted, and anchored in this physical place.'
  }
];

export const BodyScanExercise: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedZones, setCompletedZones] = useState<string[]>([]);

  const zone = BODY_ZONES[activeIndex];
  const isDone = completedZones.length === BODY_ZONES.length;

  const handleCompleteCurrent = () => {
    soundSynth.playBell(528, 2);
    if (!completedZones.includes(zone.id)) {
      setCompletedZones(prev => [...prev, zone.id]);
    }
    if (activeIndex < BODY_ZONES.length - 1) {
      setActiveIndex(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setActiveIndex(0);
    setCompletedZones([]);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Zone pills navigation */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {BODY_ZONES.map((z, idx) => {
          const isSelected = activeIndex === idx;
          const isFinished = completedZones.includes(z.id);
          return (
            <button
              key={z.id}
              onClick={() => setActiveIndex(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-teal-700 text-white shadow-sm'
                  : isFinished
                  ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {isFinished && <CheckCircle className="w-3 h-3 text-emerald-500" />}
              <span>{z.name.split(',')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Main Guided Zone Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold">
              {activeIndex + 1}
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                Body Scan & Tension Release
              </span>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                {zone.name}
              </h3>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg">
            {completedZones.length} / {BODY_ZONES.length} Released
          </span>
        </div>

        {/* Guidance and Action */}
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/40 text-slate-700 dark:text-slate-200 leading-relaxed text-sm">
            <p className="font-semibold text-teal-900 dark:text-teal-200 mb-1">
              Somatic Observation:
            </p>
            {zone.prompt}
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900/40 text-slate-700 dark:text-slate-200 leading-relaxed text-sm">
            <p className="font-semibold text-amber-900 dark:text-amber-200 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Progressive Release Action:
            </p>
            {zone.action}
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/40 text-indigo-950 dark:text-indigo-200 text-sm italic font-serif-accent text-center">
            &ldquo;{zone.affirmation}&rdquo;
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800 mt-6">
          <button
            onClick={handleReset}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart Scan
          </button>

          <button
            onClick={handleCompleteCurrent}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm transition shadow-sm"
          >
            <span>{activeIndex === BODY_ZONES.length - 1 ? 'Complete Scan' : 'Release & Next Zone'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isDone && (
        <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 text-center text-xs text-emerald-800 dark:text-emerald-200 flex items-center justify-center gap-2 shadow-xs">
          <Shield className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Full body scan completed. Notice the warm, relaxed sensation circulating through your muscles.</span>
        </div>
      )}
    </div>
  );
};
