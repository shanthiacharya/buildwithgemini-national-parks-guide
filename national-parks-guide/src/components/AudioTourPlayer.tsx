import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipForward, Radio, Volume2, VolumeX, FastForward, Navigation, Compass, Sparkles } from 'lucide-react';
import { AudioWaypoint } from '../types';
import { AudioNarratorService } from '../services/audioService';

interface AudioTourPlayerProps {
  waypoints: AudioWaypoint[];
  activeWaypoint: AudioWaypoint | null;
  onSelectWaypoint: (waypoint: AudioWaypoint) => void;
  isSimulating: boolean;
  onToggleSimulate: () => void;
  simSpeed: number;
  onSetSimSpeed: (speed: number) => void;
  onSkipNextWaypoint?: () => void;
}

export const AudioTourPlayer: React.FC<AudioTourPlayerProps> = ({
  waypoints,
  activeWaypoint,
  onSelectWaypoint,
  isSimulating,
  onToggleSimulate,
  simSpeed,
  onSetSimSpeed,
  onSkipNextWaypoint
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);

  // Play audio when active waypoint changes or user presses play
  useEffect(() => {
    if (activeWaypoint && isPlaying) {
      const textToSpeak = activeWaypoint.textContent || activeWaypoint.narration || activeWaypoint.narrationTranscript || activeWaypoint.title || '';
      AudioNarratorService.speak(
        textToSpeak,
        () => {
          setIsPlaying(false);
          setPlaybackProgress(100);
        },
        () => {
          setIsPlaying(false);
        }
      );
    } else {
      AudioNarratorService.stop();
    }
  }, [activeWaypoint, isPlaying]);


  // Simulate progress bar timer when playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      setPlaybackProgress(0);
      interval = setInterval(() => {
        setPlaybackProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2 * simSpeed;
        });
      }, 500);
    } else {
      setPlaybackProgress(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying, simSpeed]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      AudioNarratorService.stop();
      setIsPlaying(false);
    } else {
      if (activeWaypoint) {
        setIsPlaying(true);
      } else if (waypoints.length > 0) {
        onSelectWaypoint(waypoints[0]);
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl p-5 border border-slate-800 shadow-2xl space-y-4">
      
      {/* Top Title & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400">
            <Radio className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              GPS Audio Tour Player
              {isSimulating && (
                <span className="text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  SIMULATOR MODE
                </span>
              )}
            </h3>
            <p className="text-xs text-slate-400">Hands-free location triggered park narration</p>
          </div>
        </div>

        {/* GPS vs Simulator Toggle */}
        <div className="flex items-center space-x-1 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => isSimulating && onToggleSimulate()}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center space-x-1.5 ${
              !isSimulating
                ? 'bg-emerald-600 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Live GPS</span>
          </button>
          <button
            onClick={() => !isSimulating && onToggleSimulate()}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center space-x-1.5 ${
              isSimulating
                ? 'bg-cyan-600 text-slate-950 font-bold shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Route Simulator</span>
          </button>
        </div>
      </div>

      {/* Simulator Controls Bar */}
      {isSimulating && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/80 rounded-xl border border-cyan-900/40">
          <div className="flex items-center space-x-2 text-xs text-cyan-300 font-semibold">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
            <span>Virtual GPS Movement Active</span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[10px] uppercase font-bold text-slate-400">Sim Speed:</span>
            {[1, 2, 5].map(speed => (
              <button
                key={speed}
                onClick={() => onSetSimSpeed(speed)}
                className={`px-2 py-0.5 rounded text-xs font-bold transition-all ${
                  simSpeed === speed
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {speed}x
              </button>
            ))}

            {onSkipNextWaypoint && (
              <button
                onClick={onSkipNextWaypoint}
                className="ml-2 flex items-center space-x-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded text-xs font-semibold text-slate-200 transition"
              >
                <span>Skip POI</span>
                <SkipForward className="w-3 h-3 text-amber-400" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Active Waypoint Trigger Banner */}
      {activeWaypoint ? (
        <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-emerald-950/60 border border-cyan-500/40 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                Triggered Audio Waypoint
              </span>
              <h4 className="text-lg font-extrabold text-white mt-1">{activeWaypoint.title}</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                "{activeWaypoint.textContent}"
              </p>
            </div>
          </div>

          {/* Equalizer Wave Animation */}
          {isPlaying && (
            <div className="flex items-center justify-center space-x-1.5 py-2">
              <span className="w-1.5 bg-cyan-400 rounded-full animate-eq-bar-1"></span>
              <span className="w-1.5 bg-emerald-400 rounded-full animate-eq-bar-2"></span>
              <span className="w-1.5 bg-cyan-300 rounded-full animate-eq-bar-3"></span>
              <span className="w-1.5 bg-teal-400 rounded-full animate-eq-bar-4"></span>
              <span className="w-1.5 bg-emerald-300 rounded-full animate-eq-bar-5"></span>
            </div>
          )}

          {/* Audio Progress Bar */}
          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-cyan-500 to-emerald-400 h-full transition-all duration-300"
              style={{ width: `${playbackProgress}%` }}
            />
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-xl bg-slate-950/50 border border-slate-800/80 text-center">
          <Compass className="w-8 h-8 text-slate-600 mx-auto mb-2 animate-pulse" />
          <p className="text-sm font-semibold text-slate-300">No Waypoint Triggered Yet</p>
          <p className="text-xs text-slate-500 mt-1">
            {isSimulating
              ? 'Route simulator is advancing toward the nearest point of interest...'
              : 'Walk near any audio-enabled POI on the map to auto-trigger narration.'}
          </p>
        </div>
      )}

      {/* Control Buttons & Waypoint Selector */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <div className="flex items-center space-x-3">
          <button
            onClick={handleTogglePlay}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyan-500 to-emerald-400 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-950/50 hover:scale-105 transition-transform font-bold"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
          </button>

          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-slate-300" />}
          </button>
        </div>

        {/* Waypoint selector dropdown */}
        <div className="flex-1 max-w-xs">
          <select
            value={activeWaypoint?.id || ''}
            onChange={(e) => {
              const selected = waypoints.find(w => w.id === e.target.value);
              if (selected) {
                onSelectWaypoint(selected);
                setIsPlaying(true);
              }
            }}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="" disabled>Select Audio Tour Waypoint...</option>
            {waypoints.map(wp => (
              <option key={wp.id} value={wp.id}>
                🎙️ {wp.title} ({wp.duration})
              </option>
            ))}
          </select>
        </div>
      </div>

    </div>
  );
};
