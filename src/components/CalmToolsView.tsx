import React, { useState } from 'react';
import { Wind, Hand, Shield, HeartPulse } from 'lucide-react';
import { BreathingTools } from './BreathingTools';
import { GroundingExercise } from './GroundingExercise';
import { BodyScanExercise } from './BodyScanExercise';
import { SOSQuickRelief } from './SOSQuickRelief';

interface CalmToolsViewProps {
  onOpenCrisis: () => void;
}

type SubTool = 'breathing' | 'grounding' | 'bodyscan' | 'sos';

export const CalmToolsView: React.FC<CalmToolsViewProps> = ({ onOpenCrisis }) => {
  const [activeSubTool, setActiveSubTool] = useState<SubTool>('breathing');

  const tools: { id: SubTool; label: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
    {
      id: 'breathing',
      label: 'Guided Breathing',
      icon: Wind,
      desc: 'Box breathing & 4-7-8 relaxing breath with visual orb & audio chime'
    },
    {
      id: 'grounding',
      label: '5-4-3-2-1 Grounding',
      icon: Hand,
      desc: 'Somatic sensory technique to halt anxious rumination & panic'
    },
    {
      id: 'bodyscan',
      label: 'Body Scan & PMR',
      icon: Shield,
      desc: 'Head-to-toe muscle tension release & nervous system recalibration'
    },
    {
      id: 'sos',
      label: '60s Panic SOS',
      icon: HeartPulse,
      desc: 'Immediate emergency de-escalation pulse for acute anxiety spikes'
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Subtool navigation pills */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-4xl mx-auto">
        {tools.map((t) => {
          const Icon = t.icon;
          const isActive = activeSubTool === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveSubTool(t.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between gap-1 shadow-2xs ${
                isActive
                  ? 'bg-white dark:bg-slate-900 border-teal-500 ring-2 ring-teal-500/20 shadow-md'
                  : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`p-1.5 rounded-lg ${
                  isActive
                    ? 'bg-teal-100 dark:bg-teal-950/80 text-teal-700 dark:text-teal-300'
                    : 'bg-slate-200/60 dark:bg-slate-700 text-slate-500'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className={`text-xs sm:text-sm font-bold ${
                  isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                }`}>
                  {t.label}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                {t.desc}
              </span>
            </button>
          );
        })}
      </div>

      {/* Render selected tool */}
      <div className="transition-all duration-300">
        {activeSubTool === 'breathing' && <BreathingTools />}
        {activeSubTool === 'grounding' && <GroundingExercise />}
        {activeSubTool === 'bodyscan' && <BodyScanExercise />}
        {activeSubTool === 'sos' && <SOSQuickRelief onOpenCrisis={onOpenCrisis} />}
      </div>
    </div>
  );
};
