import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import {
  X,
  Play,
  CheckCircle,
  AlertCircle,
  Layers,
  Sparkles,
  ExternalLink,
  Activity,
  Navigation,
  Heart,
  RefreshCw,
  Cpu,
} from 'lucide-react';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // Waste Classifier State
  const wasteSamples = [
    { id: 'plastic', name: 'Plastic PET Water Bottle', category: 'Recyclable Plastic', confidence: 98.4, status: 'Recyclable Bin', tip: 'Empty and rinse clean. Remove non-recyclable cap.' },
    { id: 'cardboard', name: 'Corrugated Shipping Box', category: 'Recyclable Cardboard', confidence: 99.1, status: 'Paper / Fiber Bin', tip: 'Flatten completely before placing in dry paper sorting.' },
    { id: 'can', name: 'Aluminum Soda Can', category: 'Recyclable Metal', confidence: 97.8, status: 'Metal Bin', tip: 'Aluminum melts and recycles indefinitely with 95% energy savings.' },
    { id: 'apple', name: 'Fruit Core / Food Waste', category: 'Compostable Organic', confidence: 96.5, status: 'Organic Waste', tip: 'Diverted to municipal bio-gas composting digesters.' },
    { id: 'ewaste', name: 'Lithium Battery & PCB', category: 'Hazardous E-Waste', confidence: 99.4, status: 'Hazardous Collection', tip: 'Do not dispose in regular trash. Take to dedicated e-waste depot.' },
  ];
  const [selectedSample, setSelectedSample] = useState(wasteSamples[0]);
  const [isInferring, setIsInferring] = useState(false);
  const [inferenceComplete, setInferenceComplete] = useState(true);

  const handleRunInference = (sample: typeof wasteSamples[0]) => {
    setSelectedSample(sample);
    setIsInferring(true);
    setInferenceComplete(false);
    setTimeout(() => {
      setIsInferring(false);
      setInferenceComplete(true);
    }, 700);
  };

  // Ocean Explorer State
  const [oceanDepth, setOceanDepth] = useState(450); // meters
  const [selectedSpecies, setSelectedSpecies] = useState<'whale' | 'turtle' | 'manta'>('whale');

  // Bus Transit State
  const [busProgress, setBusProgress] = useState(42);
  const [busSpeed, setBusSpeed] = useState(44);
  const [passengerLoad, setPassengerLoad] = useState(68);

  useEffect(() => {
    if (project.demoType === 'transit-tracker') {
      const interval = setInterval(() => {
        setBusProgress((prev) => (prev >= 100 ? 5 : prev + 2));
        setBusSpeed((prev) => Math.min(60, Math.max(25, prev + (Math.random() - 0.5) * 6)));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [project.demoType]);

  // Pet Companion State
  const [caloriesFed, setCaloriesFed] = useState(850);
  const [selectedSymptom, setSelectedSymptom] = useState<string>('lethargy');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl glass-panel-glow rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden bg-[#090e1f] my-8 max-h-[92vh] flex flex-col">
        {/* Modal Header */}
        <div className="p-5 sm:px-8 sm:py-6 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-950/70">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-blue-400 uppercase">
              <span>INTERACTIVE DEMO SIMULATION</span>
              <span className="text-slate-600">/</span>
              <span className="text-slate-300">{project.category}</span>
            </div>
            <h2 id="project-modal-title" className="text-xl sm:text-2xl font-extrabold text-white tracking-tight uppercase mt-1">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-5 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Project Overview Details */}
          <div>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {project.description}
            </p>

            {/* Technologies list as unboxed text */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
              <span className="text-slate-500 font-bold">Stack:</span>
              {project.technologies.map((tech, idx) => (
                <React.Fragment key={tech}>
                  {idx > 0 && <span className="text-slate-600">·</span>}
                  <span className="text-blue-300">{tech}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* SIMULATION 1: Waste Segregation Classifier */}
          {project.demoType === 'waste-classifier' && (
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-blue-500/30 bg-slate-950/60">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Cpu size={18} className="text-blue-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Live CNN Classification Console
                  </h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Model Ready (Adam Optimizer)
                </span>
              </div>

              <p className="text-xs text-slate-400 mb-4">
                Select an item to run inference through the convolutional neural network classifier:
              </p>

              {/* Sample Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5 mb-6">
                {wasteSamples.map((sample) => (
                  <button
                    key={sample.id}
                    onClick={() => handleRunInference(sample)}
                    className={`p-2.5 rounded-xl text-left text-xs font-mono transition-all border ${
                      selectedSample.id === sample.id
                        ? 'bg-blue-900/50 border-blue-400 text-white shadow-sm shadow-blue-500/30'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    <p className="font-bold text-white truncate">{sample.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{sample.category}</p>
                  </button>
                ))}
              </div>

              {/* Inference Result HUD */}
              <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden">
                {isInferring ? (
                  <div className="py-8 flex flex-col items-center justify-center gap-3">
                    <RefreshCw size={24} className="text-blue-400 animate-spin" />
                    <p className="text-xs font-mono text-blue-300">
                      Processing 224x224 input tensor through convolutional layers...
                    </p>
                  </div>
                ) : inferenceComplete && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          Detected Class
                        </span>
                        <p className="text-lg font-bold text-white uppercase tracking-wide">
                          {selectedSample.category}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          CNN Confidence
                        </span>
                        <p className="text-xl font-extrabold text-blue-400 font-mono tabular-nums">
                          {selectedSample.confidence}%
                        </p>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          Sorting Action
                        </span>
                        <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle size={14} />
                          {selectedSample.status}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-900/70 p-3 rounded-lg border border-slate-800">
                      <Sparkles size={15} className="text-blue-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-blue-300">Recycling Instruction: </span>
                        <span>{selectedSample.tip}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SIMULATION 2: Ocean Explorer */}
          {project.demoType === 'ocean-telemetry' && (
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-sky-500/30 bg-slate-950/60">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Activity size={18} className="text-sky-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Marine Bathymetry & Migration Explorer
                  </h3>
                </div>
                <span className="text-xs font-mono text-sky-400">Live D3.js Telemetry</span>
              </div>

              {/* Depth Slider */}
              <div className="mb-6 p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-2">
                  <span>Ocean Depth Layer</span>
                  <span className="text-sky-400 font-bold tabular-nums">{oceanDepth} Meters</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="4000"
                  step="50"
                  value={oceanDepth}
                  onChange={(e) => setOceanDepth(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                  <span>Sunlight (0-200m)</span>
                  <span>Twilight (200-1000m)</span>
                  <span>Midnight (1000-4000m)</span>
                </div>
              </div>

              {/* Marine Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Temperature</p>
                  <p className="text-base font-bold text-white font-mono tabular-nums">
                    {(28 - (oceanDepth / 4000) * 24).toFixed(1)}°C
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Salinity</p>
                  <p className="text-base font-bold text-sky-400 font-mono tabular-nums">
                    {(34.5 + (oceanDepth / 4000) * 0.8).toFixed(2)} PSU
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Pressure</p>
                  <p className="text-base font-bold text-white font-mono tabular-nums">
                    {(1 + oceanDepth / 10).toFixed(0)} ATM
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Eco Risk Score</p>
                  <p className="text-base font-bold text-emerald-400 font-mono">STABLE</p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATION 3: Bus Tracking System */}
          {project.demoType === 'transit-tracker' && (
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-indigo-500/30 bg-slate-950/60">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Navigation size={18} className="text-indigo-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    IoT Telematics & Route Monitoring
                  </h3>
                </div>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  WebSocket Active (1.2s ping)
                </span>
              </div>

              {/* Transit Map / Progress Bar Simulation */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 mb-4">
                <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-2">
                  <span>Transit Route: Coastal Corridor #48</span>
                  <span className="text-indigo-400 font-bold">Next: Central Metro Terminal</span>
                </div>

                <div className="relative w-full h-3 bg-slate-800 rounded-full my-4 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 rounded-full transition-all duration-700"
                    style={{ width: `${busProgress}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>Station 01: Depot</span>
                  <span>Station 02: University</span>
                  <span>Station 03: Tech City</span>
                  <span>Station 04: Terminal</span>
                </div>
              </div>

              {/* Telematics Metrics */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Current Speed</p>
                  <p className="text-base font-bold text-white font-mono tabular-nums">{Math.round(busSpeed)} km/h</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Estimated ETA</p>
                  <p className="text-base font-bold text-indigo-400 font-mono tabular-nums">4 mins</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Passenger Load</p>
                  <p className="text-base font-bold text-emerald-400 font-mono tabular-nums">{passengerLoad}%</p>
                </div>
              </div>
            </div>
          )}

          {/* SIMULATION 4: Dog Healthcare Companion */}
          {project.demoType === 'pet-companion' && (
            <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-teal-500/30 bg-slate-950/60">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Heart size={18} className="text-teal-400" />
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                    Pet Health & Vaccine Schedule Console
                  </h3>
                </div>
                <span className="text-xs font-mono text-teal-400">Pet: Max (Golden Retriever)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                {/* Vaccine Schedule */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <p className="text-xs font-mono font-bold text-teal-300 uppercase mb-3">
                    Vaccination Status
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Rabies Booster</span>
                      <span className="text-emerald-400 font-mono">Up-to-Date</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">DHPP Multi-Vaccine</span>
                      <span className="text-emerald-400 font-mono">Up-to-Date</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300">Deworming Cycle</span>
                      <span className="text-amber-400 font-mono">Due in 14 days</span>
                    </div>
                  </div>
                </div>

                {/* Calorie Calculator */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-2">
                    <span>Daily Diet Calories</span>
                    <span className="text-teal-400 font-bold tabular-nums">{caloriesFed} / 950 kcal</span>
                  </div>
                  <input
                    type="range"
                    min="400"
                    max="1400"
                    step="25"
                    value={caloriesFed}
                    onChange={(e) => setCaloriesFed(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400 mt-2"
                  />
                  <p className="text-[11px] text-slate-400 mt-2">
                    Status: {caloriesFed < 700 ? 'Under target' : caloriesFed > 1100 ? 'Exceeds maintenance' : 'Optimal nutritional balance'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Key Architectural Highlights */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold mb-3">
              Technical Implementation Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.extendedDetails.map((detail, idx) => (
                <div key={idx} className="glass-panel p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                  <span className="text-blue-400 font-mono font-bold">{idx + 1}.</span>
                  <span>{detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:px-8 sm:py-4 border-t border-slate-800 flex items-center justify-between bg-slate-950/80">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono font-semibold uppercase text-slate-400 hover:text-white transition-colors"
          >
            Close Viewer
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 text-xs font-mono font-semibold uppercase text-white bg-blue-600 hover:bg-blue-500 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <span>GitHub Repository</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
