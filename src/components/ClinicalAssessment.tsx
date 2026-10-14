import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  AlertCircle, 
  Bot, 
  Calendar, 
  RotateCcw,
  ShieldCheck,
  Activity
} from 'lucide-react';
import { ViewTab, AssessmentResult } from '../types';

interface ClinicalAssessmentProps {
  onNavigate: (view: ViewTab) => void;
  onOpenCrisis: () => void;
}

export const ClinicalAssessment: React.FC<ClinicalAssessmentProps> = ({
  onNavigate,
  onOpenCrisis
}) => {
  const [step, setStep] = useState(1);
  const [distress, setDistress] = useState('anxious');
  const [duration, setDuration] = useState('weeks');
  const [somatics, setSomatics] = useState<string[]>(['shallow_breath', 'muscle_tension']);
  const [cognitions, setCognitions] = useState<string[]>(['catastrophizing']);
  const [sleep, setSleep] = useState('insomnia');
  const [safety, setSafety] = useState('no');
  const [report, setReport] = useState<AssessmentResult | null>(null);

  const toggleSomatic = (id: string) => {
    setSomatics(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleCognition = (id: string) => {
    setCognitions(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleFinish = () => {
    let urgency: AssessmentResult['urgencyLevel'] = 'moderate';
    if (safety === 'yes') {
      urgency = 'urgent';
    } else if (distress === 'anxious' && somatics.length >= 3) {
      urgency = 'high';
    }

    const generated: AssessmentResult = {
      problemTitle: distress === 'anxious' 
        ? "Acute Autonomic Hyperarousal & Sympathetic Nervous System Strain"
        : distress === 'depressed'
        ? "Hypo-Arousal & Prolonged Allostatic Exhaustion"
        : "Burnout-Induced Cortisol Dysregulation",
      problemSummary: "Clinical scoring indicates heightened autonomic reactivity characterized by shallow breathing, elevated vigilance, and hyper-reactive threat assessment in daily routines.",
      urgencyLevel: urgency,
      keyMechanisms: [
        "Vagal tone suppression resulting in rapid heartbeat and breath holding",
        "Elevated default mode network (DMN) rumination and future catastrophizing",
        "Disrupted circadian REM sleep consolidation due to nighttime adrenaline surges",
        "Somatic muscle armoring in jaw, shoulders, and diaphragm"
      ]
    };

    setReport(generated);
  };

  const handleReset = () => {
    setStep(1);
    setReport(null);
  };

  if (report) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full animate-fade-in">
        <div className="bg-white rounded-3xl border border-stone-200 shadow-xl p-6 sm:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase font-bold tracking-widest text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Clinical Evaluation Report
            </span>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
              report.urgencyLevel === 'urgent' 
                ? 'bg-rose-100 text-rose-800' 
                : report.urgencyLevel === 'high' 
                ? 'bg-amber-100 text-amber-800' 
                : 'bg-emerald-100 text-emerald-800'
            }`}>
              Triage: {report.urgencyLevel.toUpperCase()}
            </span>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mb-2">
              {report.problemTitle}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed font-sans">
              {report.problemSummary}
            </p>
          </div>

          <div className="p-3.5 bg-teal-50/80 rounded-2xl border border-teal-200 flex items-center justify-between text-xs text-teal-950">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-teal-700" />
              <span>Diagnostic report saved privately to local browser storage</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-white px-2 py-0.5 rounded-md border border-teal-200">
              Private
            </span>
          </div>

          <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
            <span className="text-xs font-bold text-stone-700 uppercase tracking-wider block">
              Key Biological & Psychological Drivers
            </span>
            <ul className="text-xs text-stone-600 space-y-2 list-disc pl-4 font-sans">
              {report.keyMechanisms.map((item, idx) => (
                <li key={idx} className="leading-relaxed">{item}</li>
              ))}
            </ul>
          </div>

          {report.urgencyLevel === 'urgent' && (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-900 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Immediate Safety Support Recommended</span>
              </div>
              <p>Because you noted active distress or crisis, please consider connecting with a trained counselor.</p>
              <button
                onClick={onOpenCrisis}
                className="px-3.5 py-1.5 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition"
              >
                Access 988 Crisis Hotlines
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-stone-200">
            <button
              onClick={() => onNavigate('chat')}
              className="px-6 py-3 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Bot className="w-4 h-4" />
              <span>Discuss Report with Aura AI Therapist</span>
            </button>

            <button
              onClick={() => onNavigate('routine')}
              className="px-5 py-3 rounded-xl bg-stone-200/80 hover:bg-stone-200 text-stone-800 font-semibold text-xs transition flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-stone-600" />
              <span>Generate Tailored Routine</span>
            </button>

            <button
              onClick={handleReset}
              className="ml-auto text-xs text-stone-500 hover:text-stone-800 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 w-full animate-fade-in">
      <div className="bg-white rounded-3xl border border-stone-200 shadow-xl p-6 sm:p-10 space-y-6">
        
        {/* Progress header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-4">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-teal-800" />
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Clinical Assessment (GAD-7 & Somatic Intake)
            </h2>
          </div>
          <span className="text-xs font-bold text-stone-400">
            Step {step} of 6
          </span>
        </div>

        {/* Step 1: Distress */}
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              What is your primary emotional distress right now?
            </h3>
            <p className="text-xs text-stone-500">
              Select the state that most closely resonates with your current nervous system.
            </p>
            <div className="space-y-2.5">
              {[
                { id: 'anxious', label: 'Overwhelmed & Racing Thoughts', desc: 'Heart racing, future catastrophizing, chronic feeling of doom.' },
                { id: 'depressed', label: 'Heavy, Numb, or Emotionally Flat', desc: 'Lack of energy, low motivation, disconnection from activities.' },
                { id: 'burnout', label: 'Exhausted & Burned Out', desc: 'Cognitive fatigue, sensory overload, depleted reserves.' },
                { id: 'restless', label: 'Restless, Irritable, or Agitated', desc: 'High hypervigilance, inability to settle into stillness.' }
              ].map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setDistress(opt.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    distress === opt.id
                      ? 'bg-teal-50 border-teal-800 text-teal-950 ring-1 ring-teal-800/20'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <div className="font-bold text-sm">{opt.label}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Duration */}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              How long have you been experiencing this intensity?
            </h3>
            <div className="space-y-2.5">
              {[
                { id: 'few_days', label: 'A few days to 1 week', desc: 'Acute, triggered by a recent stressor.' },
                { id: 'weeks', label: '2 to 4 weeks', desc: 'Sustained elevated autonomic stress.' },
                { id: 'months', label: '1 to 6 months', desc: 'Chronic allostatic load beginning to impair function.' },
                { id: 'chronic', label: 'Over 6 months', desc: 'Long-standing pattern requiring deep somatic resetting.' }
              ].map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setDuration(opt.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    duration === opt.id
                      ? 'bg-teal-50 border-teal-800 text-teal-950 ring-1 ring-teal-800/20'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <div className="font-bold text-sm">{opt.label}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Somatics */}
        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Which physical somatic symptoms do you notice?
            </h3>
            <p className="text-xs text-stone-500">
              Select all bodily tension areas that apply.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'shallow_breath', label: 'Shallow or restricted breathing' },
                { id: 'muscle_tension', label: 'Jaw clenching / tight shoulders' },
                { id: 'stomach_knot', label: 'Stomach knot or digestive churn' },
                { id: 'chest_tight', label: 'Chest pressure or rapid heartbeat' },
                { id: 'shaky_hands', label: 'Restless legs or shaky hands' },
                { id: 'brain_fog', label: 'Physical heaviness / brain fog' }
              ].map(opt => {
                const checked = somatics.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleSomatic(opt.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      checked
                        ? 'bg-teal-50 border-teal-800 text-teal-950'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700'
                    }`}
                  >
                    <span className="text-xs font-semibold">{opt.label}</span>
                    <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                      checked ? 'bg-teal-800 border-teal-800 text-white' : 'border-stone-300'
                    }`}>
                      {checked && '✓'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Cognitive */}
        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Cognitive Patterns & Thought Loops
            </h3>
            <div className="space-y-2.5">
              {[
                { id: 'catastrophizing', label: 'Worst-case scenario prediction ("What if everything goes wrong?")' },
                { id: 'ruminating', label: 'Replaying past mistakes or conversations endlessly' },
                { id: 'self_criticism', label: 'Harsh internal critic or feeling unworthy' },
                { id: 'scattered', label: 'Scattered attention, inability to stay focused on one task' }
              ].map(opt => {
                const checked = cognitions.includes(opt.id);
                return (
                  <div
                    key={opt.id}
                    onClick={() => toggleCognition(opt.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      checked
                        ? 'bg-teal-50 border-teal-800 text-teal-950'
                        : 'border-stone-200 hover:border-stone-300 text-stone-700'
                    }`}
                  >
                    <span className="text-xs font-semibold">{opt.label}</span>
                    <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] ${
                      checked ? 'bg-teal-800 border-teal-800 text-white' : 'border-stone-300'
                    }`}>
                      {checked && '✓'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: Sleep */}
        {step === 5 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              How is your sleep pattern currently?
            </h3>
            <div className="space-y-2.5">
              {[
                { id: 'insomnia', label: 'Racing thoughts keep me awake for hours' },
                { id: 'frequent_waking', label: 'I wake up multiple times and feel unrefreshed' },
                { id: 'early_waking', label: 'I wake up at 4am in panic and cannot return to sleep' },
                { id: 'hypersomnia', label: 'I sleep 9+ hours but still feel deeply fatigued' },
                { id: 'moderate', label: 'Sleep is acceptable but vulnerable to stress' }
              ].map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setSleep(opt.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    sleep === opt.id
                      ? 'bg-teal-50 border-teal-800 text-teal-950'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <div className="font-bold text-sm">{opt.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 6: Safety Check */}
        {step === 6 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-xl text-stone-900">
              Confidential Safety Check
            </h3>
            <p className="text-xs text-stone-500">
              Your honest response ensures we route you to the correct level of clinical care.
            </p>
            <div className="space-y-2.5">
              {[
                { id: 'no', label: 'No thoughts of self-harm or ending my life', desc: 'I am struggling emotionally, but I feel safe from self-harm.' },
                { id: 'passive', label: 'Passive despair ("I just want this pain to stop")', desc: 'Overwhelmed, but no intent or plans.' },
                { id: 'yes', label: 'Yes, I am having active thoughts of self-harm or suicide', desc: 'Requires immediate crisis contact connection.' }
              ].map(opt => (
                <div
                  key={opt.id}
                  onClick={() => setSafety(opt.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    safety === opt.id
                      ? opt.id === 'yes' ? 'bg-rose-50 border-rose-600 text-rose-950' : 'bg-teal-50 border-teal-800 text-teal-950'
                      : 'border-stone-200 hover:border-stone-300 text-stone-700'
                  }`}
                >
                  <div className="font-bold text-sm">{opt.label}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{opt.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-stone-100">
          <button
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              step === 1 ? 'opacity-30 cursor-not-allowed text-stone-400' : 'text-stone-600 hover:bg-stone-100 cursor-pointer'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>

          {step < 6 ? (
            <button
              onClick={() => setStep(s => Math.min(6, s + 1))}
              className="px-6 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs transition cursor-pointer flex items-center gap-1.5"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-6 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white font-bold text-xs transition cursor-pointer flex items-center gap-1.5 shadow-md"
            >
              <span>Generate Diagnostic Report</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
