import React, { useState, useEffect } from 'react';
import { usePhoto } from '../context/PhotoContext';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Palette, Eye, Camera, RefreshCw, Minimize2, Upload, RotateCcw, CheckCircle2 } from 'lucide-react';

export type BgColorTheme = 'natural' | 'purple' | 'cyan' | 'emerald' | 'crimson' | 'amber' | 'noir';
export type BgClarity = 'subtle' | 'clear' | 'ultra';
export type BgSize = 'compact' | 'medium' | 'large';

export const GlobalBackgroundPhoto: React.FC = () => {
  const { photoSrc, isCustomPhoto, photoName, openPhotoPicker, resetToDefaultPhoto } = usePhoto();

  // Load color theme, clarity and size from localStorage
  const [colorTheme, setColorTheme] = useState<BgColorTheme>(() => {
    try {
      return (localStorage.getItem('bhavika_bg_color') as BgColorTheme) || 'natural';
    } catch {
      return 'natural';
    }
  });

  const [clarity, setClarity] = useState<BgClarity>(() => {
    try {
      return (localStorage.getItem('bhavika_bg_clarity') as BgClarity) || 'clear';
    } catch {
      return 'clear';
    }
  });

  const [bgSize, setBgSize] = useState<BgSize>(() => {
    try {
      return (localStorage.getItem('bhavika_bg_size') as BgSize) || 'medium';
    } catch {
      return 'medium';
    }
  });

  const [showControls, setShowControls] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Trigger toast when custom photo changes
  useEffect(() => {
    if (isCustomPhoto) {
      setShowToast(true);
      const timer = setTimeout(() => setShowToast(false), 3500);
      return () => clearTimeout(timer);
    }
  }, [photoSrc, isCustomPhoto]);

  useEffect(() => {
    try {
      localStorage.setItem('bhavika_bg_color', colorTheme);
    } catch {}
  }, [colorTheme]);

  useEffect(() => {
    try {
      localStorage.setItem('bhavika_bg_clarity', clarity);
    } catch {}
  }, [clarity]);

  useEffect(() => {
    try {
      localStorage.setItem('bhavika_bg_size', bgSize);
    } catch {}
  }, [bgSize]);

  const { scrollY } = useScroll();
  // Subtle cinematic parallax as the user scrolls
  const yParallax = useTransform(scrollY, [0, 3000], [0, -100]);
  const scaleParallax = useTransform(scrollY, [0, 3000], [1, 1.05]);

  // Clarity opacity values ensuring the photo is clearly observable
  const opacityMap: Record<BgClarity, number> = {
    subtle: 0.45,
    clear: 0.72,
    ultra: 0.92,
  };

  // Decreased size configuration for the background photo
  const sizeMap: Record<BgSize, { container: string; label: string }> = {
    compact: {
      container: 'w-[75vw] max-w-[380px] h-[48vh] max-h-[480px]',
      label: 'Small',
    },
    medium: {
      container: 'w-[85vw] max-w-[500px] h-[62vh] max-h-[600px]',
      label: 'Medium',
    },
    large: {
      container: 'w-[90vw] max-w-[650px] h-[75vh] max-h-[720px]',
      label: 'Large',
    },
  };

  // Color theme styling configuration
  const themeStyles: Record<
    BgColorTheme,
    {
      label: string;
      swatch: string;
      filter: string;
      overlayClass: string;
      glowGradient: string;
    }
  > = {
    natural: {
      label: 'Natural True Color',
      swatch: 'bg-gradient-to-r from-slate-200 to-sky-300',
      filter: 'contrast(1.08) brightness(1.02) saturate(1.15)',
      overlayClass: 'bg-[#050716]/30 mix-blend-multiply',
      glowGradient: 'from-blue-600/10 via-transparent to-purple-600/15',
    },
    purple: {
      label: 'Neon Purple',
      swatch: 'bg-gradient-to-r from-purple-500 to-fuchsia-600',
      filter: 'contrast(1.12) brightness(1.04) hue-rotate(275deg) saturate(1.4)',
      overlayClass: 'bg-purple-950/30 mix-blend-color',
      glowGradient: 'from-purple-600/30 via-transparent to-indigo-600/25',
    },
    cyan: {
      label: 'Electric Cyan',
      swatch: 'bg-gradient-to-r from-cyan-400 to-blue-600',
      filter: 'contrast(1.1) brightness(1.05) hue-rotate(180deg) saturate(1.35)',
      overlayClass: 'bg-cyan-950/30 mix-blend-color',
      glowGradient: 'from-cyan-500/25 via-transparent to-blue-600/25',
    },
    emerald: {
      label: 'Jade Emerald',
      swatch: 'bg-gradient-to-r from-emerald-400 to-teal-600',
      filter: 'contrast(1.1) brightness(1.04) hue-rotate(95deg) saturate(1.35)',
      overlayClass: 'bg-emerald-950/30 mix-blend-color',
      glowGradient: 'from-emerald-500/25 via-transparent to-teal-600/25',
    },
    crimson: {
      label: 'Radiant Crimson',
      swatch: 'bg-gradient-to-r from-rose-500 to-pink-600',
      filter: 'contrast(1.12) brightness(1.05) hue-rotate(330deg) saturate(1.45)',
      overlayClass: 'bg-rose-950/30 mix-blend-color',
      glowGradient: 'from-pink-600/25 via-transparent to-rose-600/25',
    },
    amber: {
      label: 'Sunset Amber',
      swatch: 'bg-gradient-to-r from-amber-400 to-orange-500',
      filter: 'contrast(1.08) brightness(1.05) sepia(0.35) saturate(1.5)',
      overlayClass: 'bg-amber-950/30 mix-blend-color',
      glowGradient: 'from-amber-500/25 via-transparent to-orange-600/25',
    },
    noir: {
      label: 'Silver Noir',
      swatch: 'bg-gradient-to-r from-slate-400 to-slate-700',
      filter: 'grayscale(1) contrast(1.22) brightness(1.02)',
      overlayClass: 'bg-slate-950/30 mix-blend-screen',
      glowGradient: 'from-white/10 via-transparent to-slate-600/20',
    },
  };

  const activeTheme = themeStyles[colorTheme];

  const cycleColor = () => {
    const keys: BgColorTheme[] = ['natural', 'purple', 'cyan', 'emerald', 'crimson', 'amber', 'noir'];
    const curIdx = keys.indexOf(colorTheme);
    const nextIdx = (curIdx + 1) % keys.length;
    setColorTheme(keys[nextIdx]);
  };

  return (
    <>
      {/* Toast Notification when Photo is Changed */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-20 right-6 z-50 p-3.5 rounded-2xl bg-[#090e28]/95 border border-purple-500/60 shadow-2xl backdrop-blur-2xl flex items-center gap-3 text-xs text-white max-w-sm"
          >
            <CheckCircle2 size={18} className="text-purple-400 shrink-0" />
            <div>
              <p className="font-bold text-purple-300">Background Photo Updated!</p>
              <p className="text-slate-300 text-[11px] truncate max-w-[240px]">
                {photoName || 'Custom photo applied to background'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed Background Photo Container with reduced centered size and feathered edge */}
      <div
        className="fixed inset-0 w-full h-full pointer-events-none select-none z-0 overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        {/* Animated Parallax Layer with Decreased Photo Size */}
        <motion.div
          style={{ y: yParallax, scale: scaleParallax }}
          className={`relative ${sizeMap[bgSize].container} transition-all duration-500 ease-out`}
        >
          {/* Subtle glowing halo behind the photo frame */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 via-blue-600/15 to-transparent blur-3xl rounded-full" />

          {/* Photo with soft radial feathered edges so it blends seamlessly without harsh cutoffs */}
          <div
            className="w-full h-full rounded-3xl overflow-hidden"
            style={{
              maskImage: 'radial-gradient(ellipse at center, black 45%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse at center, black 45%, transparent 80%)',
            }}
          >
            <img
              src={photoSrc}
              alt=""
              className="w-full h-full object-cover object-[center_20%] transition-all duration-700 ease-out"
              style={{
                opacity: opacityMap[clarity],
                filter: activeTheme.filter,
              }}
            />
          </div>

          {/* Dynamic Color Theme Tint Overlay */}
          <div
            className={`absolute inset-0 rounded-3xl transition-colors duration-700 pointer-events-none ${activeTheme.overlayClass}`}
          />
        </motion.div>

        {/* Ambient Gradient Glows matching the theme */}
        <div
          className={`absolute inset-0 bg-gradient-to-tr ${activeTheme.glowGradient} transition-all duration-700 pointer-events-none`}
        />

        {/* Soft Vignette Scrim so foreground cards and typography remain clean & readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050716]/60 via-[#050716]/40 to-[#050716]/75 pointer-events-none" />
      </div>

      {/* Floating Bottom Control Bar to easily Observe, Change Photo, Colour & Size */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 pointer-events-auto">
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="p-4 rounded-2xl bg-[#090e28]/95 border border-indigo-500/60 shadow-2xl backdrop-blur-2xl flex flex-col gap-3 text-xs w-72"
          >
            {/* Header */}
            <div className="flex items-center justify-between text-white font-mono">
              <span className="flex items-center gap-1.5 font-bold text-sm">
                <Palette size={16} className="text-purple-400" />
                Background Photo
              </span>
              <button
                onClick={() => setShowControls(false)}
                className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            {/* Direct Upload New Photo Action Card */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Active Image:</span>
                <span className="text-purple-300 truncate max-w-[150px]">
                  {isCustomPhoto ? photoName || 'Custom Photo' : 'Default Portrait'}
                </span>
              </label>

              <button
                onClick={openPhotoPicker}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-purple-400/80 bg-purple-950/40 hover:bg-purple-900/60 text-purple-200 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2 font-mono text-xs shadow-md group"
              >
                <Upload size={14} className="text-purple-400 group-hover:scale-110 transition-transform" />
                <span className="font-bold">Choose / Upload New Photo</span>
              </button>

              {isCustomPhoto && (
                <button
                  onClick={resetToDefaultPhoto}
                  className="text-[10px] text-slate-400 hover:text-purple-300 flex items-center justify-center gap-1 py-1 cursor-pointer transition-colors"
                >
                  <RotateCcw size={10} />
                  <span>Reset to default photo</span>
                </button>
              )}
            </div>

            {/* Photo Size Selection */}
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1.5 flex items-center gap-1">
                <Minimize2 size={12} className="text-indigo-400" />
                Photo Size:
              </label>
              <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
                {(
                  [
                    { key: 'compact', label: 'Small' },
                    { key: 'medium', label: 'Medium' },
                    { key: 'large', label: 'Large' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setBgSize(item.key)}
                    className={`py-1 rounded-lg text-[10px] font-mono capitalize transition-all cursor-pointer ${
                      bgSize === item.key
                        ? 'bg-indigo-600 text-white font-bold shadow-md shadow-indigo-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clarity / Visibility Selection */}
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1.5">
                Clarity Level (Observe):
              </label>
              <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800">
                {(
                  [
                    { key: 'subtle', label: 'Subtle' },
                    { key: 'clear', label: 'Clear' },
                    { key: 'ultra', label: 'Ultra' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setClarity(item.key)}
                    className={`py-1 rounded-lg text-[10px] font-mono capitalize transition-all cursor-pointer ${
                      clarity === item.key
                        ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-500/40'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Change Colour Selection */}
            <div>
              <label className="text-[11px] font-mono text-slate-400 block mb-1.5">
                Change Colour Theme:
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(Object.keys(themeStyles) as BgColorTheme[]).map((themeKey) => {
                  const item = themeStyles[themeKey];
                  const isSelected = colorTheme === themeKey;
                  return (
                    <button
                      key={themeKey}
                      onClick={() => setColorTheme(themeKey)}
                      title={item.label}
                      className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-950/80 border-purple-400 text-white shadow-md shadow-purple-500/30'
                          : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full ${item.swatch} shadow-inner`} />
                      <span className="text-[9px] font-mono truncate max-w-[50px] capitalize">
                        {themeKey}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Quick Action Dock Buttons */}
        <div className="flex items-center gap-2">
          {/* Direct One-Click Change Photo button */}
          <button
            onClick={openPhotoPicker}
            title="Upload or change background photo"
            className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-xs font-mono font-semibold flex items-center gap-1.5 shadow-xl shadow-purple-600/30 transition-all cursor-pointer"
          >
            <Camera size={13} />
            <span>Change Photo</span>
          </button>

          {/* Quick cycle colour button */}
          <button
            onClick={cycleColor}
            title="Click to cycle background photo colour"
            className="px-3 py-1.5 rounded-full bg-[#0d1435]/95 hover:bg-purple-900/60 border border-purple-500/50 hover:border-purple-300 text-purple-200 text-xs font-mono flex items-center gap-1.5 shadow-xl backdrop-blur-md transition-all cursor-pointer"
          >
            <RefreshCw size={13} />
            <span className="capitalize">Colour: {colorTheme}</span>
          </button>

          {/* Toggle panel button */}
          <button
            onClick={() => setShowControls((prev) => !prev)}
            title="Open background photo controls"
            className="px-3 py-1.5 rounded-full bg-[#0d1435]/95 hover:bg-indigo-900/60 border border-indigo-500/50 hover:border-indigo-300 text-slate-200 text-xs font-mono font-medium flex items-center gap-1.5 shadow-xl backdrop-blur-md transition-all cursor-pointer"
          >
            <Eye size={13} />
            <span>Controls</span>
          </button>
        </div>
      </div>
    </>
  );
};
