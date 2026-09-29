/**
 * Zero-dependency ambient sound generator using Web Audio API.
 * Generates an ethereal cinematic drone/pad for video-style portfolio viewing.
 */

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let osc1: OscillatorNode | null = null;
let osc2: OscillatorNode | null = null;
let osc3: OscillatorNode | null = null;
let filter: BiquadFilterNode | null = null;
let isAudioActive = false;

export const startAmbientSound = () => {
  if (isAudioActive) return;

  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    // Smooth ramp up to soft background level
    masterGain.gain.exponentialRampToValueAtTime(0.045, audioCtx.currentTime + 3);

    // Warm low-pass filter
    filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, audioCtx.currentTime);
    filter.Q.setValueAtTime(1.5, audioCtx.currentTime);

    // Deep root chord (C minor cinematic drone: C2, G2, Eb3)
    osc1 = audioCtx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(65.41, audioCtx.currentTime); // C2

    osc2 = audioCtx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(98.0, audioCtx.currentTime); // G2

    osc3 = audioCtx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(155.56, audioCtx.currentTime); // Eb3

    // Connect nodes
    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(filter);

    filter.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();
    osc3.start();

    isAudioActive = true;
  } catch {
    // Web Audio blocked or unsupported
  }
};

export const stopAmbientSound = () => {
  if (!isAudioActive || !audioCtx || !masterGain) return;

  try {
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);

    setTimeout(() => {
      osc1?.stop();
      osc2?.stop();
      osc3?.stop();
      osc1?.disconnect();
      osc2?.disconnect();
      osc3?.disconnect();
      audioCtx?.close();

      audioCtx = null;
      masterGain = null;
      osc1 = null;
      osc2 = null;
      osc3 = null;
      filter = null;
      isAudioActive = false;
    }, 1300);
  } catch {
    isAudioActive = false;
  }
};

export const toggleAmbientSound = (shouldPlay: boolean) => {
  if (shouldPlay) {
    startAmbientSound();
  } else {
    stopAmbientSound();
  }
};
