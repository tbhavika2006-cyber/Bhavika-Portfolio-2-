import React, { useRef, useState } from 'react';
import { usePhoto } from '../context/PhotoContext';
import { X, Upload, RotateCcw, Sliders, CheckCircle2, Image as ImageIcon } from 'lucide-react';

interface PhotoCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhotoCustomizerModal: React.FC<PhotoCustomizerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const {
    photoSrc,
    isCustomPhoto,
    overlayOpacity,
    portraitZoom,
    setOverlayOpacity,
    setPortraitZoom,
    setCustomPhotoFromFile,
    resetToDefaultPhoto,
  } = usePhoto();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const ok = await setCustomPhotoFromFile(file);
      if (ok) {
        setUploadSuccess(true);
        setErrorMessage(null);
        setTimeout(() => setUploadSuccess(false), 3000);
      } else {
        setErrorMessage('Please select a valid image file (JPEG, PNG, WebP).');
      }
    } catch {
      setErrorMessage('Failed to read image. File may be too large.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
    >
      <div className="relative w-full max-w-xl glass-panel-glow rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden bg-[#090e1f] my-6">
        {/* Header */}
        <div className="p-5 sm:px-6 sm:py-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-2.5">
            <Sliders size={18} className="text-blue-400" />
            <h2 id="photo-modal-title" className="text-base font-bold text-white uppercase tracking-wide">
              Background Photo & Cinematics
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close photo customizer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Live Portrait Preview */}
          <div className="flex items-center gap-5 p-4 rounded-2xl glass-panel border border-slate-800 bg-slate-950/60">
            <div className="relative w-20 h-24 rounded-xl overflow-hidden border border-blue-500/40 shrink-0 bg-black">
              <img
                src={photoSrc}
                alt="Bhavika Varma Preview"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
                style={{ transform: `scale(${portraitZoom})` }}
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ backgroundColor: `rgba(5, 7, 15, ${overlayOpacity * 0.7})` }}
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-xs font-mono font-bold text-white uppercase truncate">
                Active Photo Source
              </p>
              <p className="text-xs text-slate-400 mt-0.5 truncate">
                {isCustomPhoto ? 'Custom Uploaded Photo (Local Storage)' : 'Bhavika Studio Tech Portrait (Default)'}
              </p>

              <div className="mt-2 flex items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors flex items-center gap-1.5"
                >
                  <Upload size={13} />
                  <span>Choose Photo File</span>
                </button>

                {isCustomPhoto && (
                  <button
                    onClick={resetToDefaultPhoto}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors flex items-center gap-1"
                  >
                    <RotateCcw size={12} />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {uploadSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 font-mono">
              <CheckCircle2 size={16} />
              <span>Custom photo successfully applied across all 4 portfolio sections!</span>
            </div>
          )}

          {errorMessage && (
            <p className="text-xs font-mono text-rose-400">{errorMessage}</p>
          )}

          {/* Sliders: Overlay Darkness & Zoom */}
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1.5">
                <span>Background Overlay Darkness</span>
                <span className="text-blue-400 font-bold">{Math.round(overlayOpacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.3"
                max="0.9"
                step="0.02"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>Brighter photo (30%)</span>
                <span>Balanced readability (72%)</span>
                <span>Subtle dark (90%)</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono text-slate-300 mb-1.5">
                <span>Hero Background Zoom & Crop</span>
                <span className="text-blue-400 font-bold">{portraitZoom.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="1.4"
                step="0.02"
                value={portraitZoom}
                onChange={(e) => setPortraitZoom(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>Standard (1.0x)</span>
                <span>Focused (1.2x)</span>
                <span>Close (1.4x)</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 leading-relaxed font-mono">
            <span className="text-blue-400 font-bold">Photo Propagation:</span> Your photo is utilized as the full-screen Hero background, the subtle About backdrop, the circular About portrait, and the final Contact section backdrop with responsive face centering.
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:px-6 sm:py-3.5 border-t border-slate-800 flex justify-end bg-slate-950/80">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-mono font-bold uppercase text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
