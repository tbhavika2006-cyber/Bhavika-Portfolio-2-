import React, { useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2, Minimize2, Camera } from 'lucide-react';
import { JOURNEY_STEPS } from '../data/portfolioData';

interface VideoPlayerControlsProps {
  cinemaMode: boolean;
  onToggleCinemaMode: () => void;
  activeSection: string;
  onSelectSection: (id: string) => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onOpenPhotoSettings: () => void;
}

export const VideoPlayerControls: React.FC<VideoPlayerControlsProps> = ({
  cinemaMode,
  onToggleCinemaMode,
  activeSection,
  onSelectSection,
  isPlayingAudio,
  onToggleAudio,
  onOpenPhotoSettings,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [minimized, setMinimized] = useState(false);

  const currentIndex = JOURNEY_STEPS.findIndex((s) => s.id === activeSection);
  const currentStep = JOURNEY_STEPS[currentIndex] || JOURNEY_STEPS[0];

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % JOURNEY_STEPS.length;
    onSelectSection(JOURNEY_STEPS[nextIdx].id);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + JOURNEY_STEPS.length) % JOURNEY_STEPS.length;
    onSelectSection(JOURNEY_STEPS[prevIdx].id);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 select-none pointer-events-auto">
      <div className="glass-panel-glow rounded-2xl p-2.5 sm:px-4 sm:py-3 border border-slate-700/80 shadow-2xl transition-all duration-300">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Chapter Status */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0" />
            <div className="truncate">
              <div className="flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-blue-400 font-semibold uppercase">
                <span>REC</span>
                <span>•</span>
                <span className="text-slate-300">CH {currentStep.index}/{JOURNEY_STEPS.length.toString().padStart(2, '0')}</span>
              </div>
              <p className="text-xs font-bold text-white tracking-wide uppercase truncate">
                {currentStep.label}
              </p>
            </div>
          </div>

          {/* Scrub / Playback Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={handlePrev}
              title="Previous chapter"
              aria-label="Previous chapter"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <SkipBack size={16} />
            </button>

            <button
              onClick={onToggleCinemaMode}
              title={cinemaMode ? "Pause Auto-Tour" : "Play Auto-Tour (Video Mode)"}
              aria-label={cinemaMode ? "Pause Auto-Tour" : "Play Auto-Tour"}
              className={`p-2 sm:px-3 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                cinemaMode
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/40 ring-2 ring-blue-400'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {cinemaMode ? <Pause size={15} /> : <Play size={15} className="fill-current" />}
              <span className="hidden sm:inline font-mono text-[11px]">
                {cinemaMode ? 'AUTO-TOUR ON' : 'PLAY TOUR'}
              </span>
            </button>

            <button
              onClick={handleNext}
              title="Next chapter"
              aria-label="Next chapter"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
            >
              <SkipForward size={16} />
            </button>
          </div>

          {/* Quick Audio & Utility Toggles */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={onToggleAudio}
              title={isPlayingAudio ? "Mute ambient soundtrack" : "Turn on ambient soundtrack"}
              aria-label={isPlayingAudio ? "Mute ambient audio" : "Turn on ambient audio"}
              className={`p-1.5 sm:p-2 rounded-lg transition-colors ${
                isPlayingAudio
                  ? 'text-blue-400 bg-blue-950/50 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {isPlayingAudio ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <button
              onClick={onOpenPhotoSettings}
              title="Background photo settings"
              aria-label="Background photo settings"
              className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              <Camera size={16} />
            </button>

            <button
              onClick={toggleFullscreen}
              title={isFullscreen ? "Exit fullscreen" : "Enter fullscreen video mode"}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="hidden sm:inline-flex p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>

        {/* Video progress chapter track */}
        <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center gap-1">
          {JOURNEY_STEPS.map((step, idx) => {
            const isPassed = idx <= currentIndex;
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={step.id}
                onClick={() => onSelectSection(step.id)}
                title={`Jump to ${step.index} ${step.label}`}
                className="group flex-1 py-1 flex flex-col items-center focus:outline-none"
              >
                <div
                  className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'bg-blue-400 shadow-sm shadow-blue-400'
                      : isPassed
                      ? 'bg-blue-600/70'
                      : 'bg-slate-800 group-hover:bg-slate-700'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
