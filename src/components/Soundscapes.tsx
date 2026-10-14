import React, { useState, useEffect } from 'react';
import { CloudRain, Waves, BellRing, Wind, Volume2, VolumeX, Play, Pause, Clock, Sparkles } from 'lucide-react';
import { soundSynth } from '../utils/audioSynthesizer';

interface TrackState {
  id: string;
  name: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  volume: number;
  isPlaying: boolean;
}

export const Soundscapes: React.FC = () => {
  const [tracks, setTracks] = useState<TrackState[]>([
    {
      id: 'rain',
      name: 'Gentle Rain',
      desc: 'Soft continuous rainfall filtering anxious background noise',
      icon: CloudRain,
      volume: 60,
      isPlaying: false
    },
    {
      id: 'ocean',
      name: 'Ocean Waves',
      desc: 'Slow, rhythmic surf ebbing and flowing with your breath',
      icon: Waves,
      volume: 65,
      isPlaying: false
    },
    {
      id: 'singing-bowl',
      name: 'Singing Bowl & Drone',
      desc: 'Calming 432Hz harmonic resonance for meditation and grounding',
      icon: BellRing,
      volume: 50,
      isPlaying: false
    },
    {
      id: 'brown-noise',
      name: 'Deep Brown Noise',
      desc: 'Warm low-frequency static proven to soothe racing thoughts & ADHD',
      icon: Wind,
      volume: 55,
      isPlaying: false
    }
  ]);

  const [timerMinutes, setTimerMinutes] = useState<number | null>(null);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number | null>(null);

  // Sleep timer interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timerSecondsLeft !== null && timerSecondsLeft > 0) {
      interval = setInterval(() => {
        setTimerSecondsLeft(prev => {
          if (prev !== null && prev <= 1) {
            handleStopAll();
            return null;
          }
          return prev !== null ? prev - 1 : null;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timerSecondsLeft]);

  const toggleTrack = (trackId: string) => {
    setTracks(prev =>
      prev.map(t => {
        if (t.id === trackId) {
          const nextPlaying = !t.isPlaying;
          if (nextPlaying) {
            soundSynth.startSound(t.id, t.volume / 100);
          } else {
            soundSynth.stopSound(t.id);
          }
          return { ...t, isPlaying: nextPlaying };
        }
        return t;
      })
    );
  };

  const handleVolumeChange = (trackId: string, newVol: number) => {
    setTracks(prev =>
      prev.map(t => {
        if (t.id === trackId) {
          soundSynth.setVolume(trackId, newVol / 100);
          return { ...t, volume: newVol };
        }
        return t;
      })
    );
  };

  const handleStopAll = () => {
    soundSynth.stopAll();
    setTracks(prev => prev.map(t => ({ ...t, isPlaying: false })));
    setTimerMinutes(null);
    setTimerSecondsLeft(null);
  };

  const setSleepTimer = (mins: number) => {
    if (timerMinutes === mins) {
      setTimerMinutes(null);
      setTimerSecondsLeft(null);
    } else {
      setTimerMinutes(mins);
      setTimerSecondsLeft(mins * 60);
    }
  };

  const anyPlaying = tracks.some(t => t.isPlaying);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Soundscape Header & Global Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-wider font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/60 px-3 py-1 rounded-full border border-teal-200 dark:border-teal-800">
            Synthesized Soundscapes
          </span>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-2">
            Ambient Acoustic Sanctuary
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Layer and customize real-time calming audio. Plays continuously with zero buffering.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {anyPlaying && (
            <button
              onClick={handleStopAll}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900 text-xs font-semibold hover:bg-rose-100 transition"
            >
              <VolumeX className="w-4 h-4" />
              Stop All Sounds
            </button>
          )}

          {/* Sleep timer dropdown buttons */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs">
            <span className="px-2 text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Timer:
            </span>
            {[15, 30, 60].map((m) => (
              <button
                key={m}
                onClick={() => setSleepTimer(m)}
                className={`px-2.5 py-1 rounded-lg font-medium transition ${
                  timerMinutes === m
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sleep timer indicator if running */}
      {timerSecondsLeft !== null && (
        <div className="bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 rounded-2xl p-3 text-xs text-teal-800 dark:text-teal-200 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-teal-600" />
            Sleep timer active: Audio will gracefully shut off in{' '}
            <strong>{Math.floor(timerSecondsLeft / 60)}m {timerSecondsLeft % 60}s</strong>
          </span>
          <button
            onClick={() => { setTimerMinutes(null); setTimerSecondsLeft(null); }}
            className="text-xs text-teal-700 dark:text-teal-400 underline hover:no-underline"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Sound Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <div
              key={track.id}
              className={`border rounded-2xl p-5 transition-all shadow-sm ${
                track.isPlaying
                  ? 'bg-teal-50/50 dark:bg-teal-950/20 border-teal-300 dark:border-teal-800 shadow-md ring-1 ring-teal-400/30'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`p-3 rounded-2xl transition ${
                    track.isPlaying
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-base text-slate-800 dark:text-white flex items-center gap-2">
                      {track.name}
                      {track.isPlaying && (
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                      )}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
                      {track.desc}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => toggleTrack(track.id)}
                  className={`p-3 rounded-2xl font-medium transition shadow-xs ${
                    track.isPlaying
                      ? 'bg-amber-600 hover:bg-amber-700 text-white'
                      : 'bg-teal-700 hover:bg-teal-800 text-white'
                  }`}
                  aria-label={track.isPlaying ? `Pause ${track.name}` : `Play ${track.name}`}
                >
                  {track.isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
                </button>
              </div>

              {/* Volume Slider */}
              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={track.volume}
                  onChange={(e) => handleVolumeChange(track.id, Number(e.target.value))}
                  className="w-full accent-teal-600 dark:accent-teal-400 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg cursor-pointer"
                />
                <span className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 w-8 text-right">
                  {track.volume}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
