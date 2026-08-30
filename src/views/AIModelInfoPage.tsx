import React from 'react';
import {
  Cpu,
  Layers,
  Sparkles,
  GitBranch,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Terminal,
  Activity
} from 'lucide-react';
import { AI_MODELS } from '../data/mockWeatherDataset';

export const AIModelInfoPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-950 border border-purple-500/40 shadow-2xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-lg bg-purple-950 border border-purple-700 text-purple-400">
            <Cpu className="w-4 h-4" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
            NEURAL NETWORK ARCHITECTURE & BENCHMARKS
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
          AI & Machine Learning Operational Models
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          State-of-the-art spatio-temporal deep neural networks engineered for extreme precipitation nowcasting, physical hydrodynamics, and urban flash inundation forecasting.
        </p>
      </div>

      {/* 4 Deep Learning Model Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {AI_MODELS.map((model) => (
          <div
            key={model.id}
            className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-5 shadow-xl hover:border-purple-500/50 transition group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-purple-950 text-purple-300 border border-purple-800">
                  {model.category.toUpperCase()}
                </span>
                <span className="text-xs font-bold text-emerald-400 font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  CSI: {model.csiScore} • F1: {model.f1Score}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition">
                  {model.name}
                </h3>
                <div className="text-xs text-purple-400 font-mono mt-0.5">{model.type}</div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {model.description}
              </p>

              {/* Model parameters grid */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2 text-xs">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Input Feature Tensors:</span>
                  <span className="text-slate-200 font-mono text-[11px]">{model.inputSources.join(' • ')}</span>
                </div>
                <div className="flex justify-between">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Lead Horizon:</span>
                    <span className="text-cyan-300 font-bold font-mono">{model.leadTime}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Grid Res:</span>
                    <span className="text-purple-300 font-bold font-mono">{model.spatialResolution}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Mean Abs Error (MAE):</span>
              <span className="text-emerald-400 font-bold">{model.maeRainfallMm} mm</span>
            </div>
          </div>
        ))}
      </div>

      {/* Model Training & Loss Function Highlights */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Terminal className="w-5 h-5 text-purple-400" />
          <span>Physics-Informed Loss Functions & Training Methodology</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-850 space-y-2">
            <h4 className="font-bold text-white text-sm">Balanced MSE + CSI Loss</h4>
            <p className="text-slate-400 leading-relaxed">
              Standard MSE penalizes extreme values poorly. We implement weighted heavy-precipitation threshold penalties with Critical Success Index (CSI) optimization.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-850 space-y-2">
            <h4 className="font-bold text-white text-sm">Conservation of Mass Surrogate</h4>
            <p className="text-slate-400 leading-relaxed">
              Hydro-UNet penalizes unphysical water creation or destruction by enforcing 2D shallow water continuity equations in the latent loss gradient.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-850 space-y-2">
            <h4 className="font-bold text-white text-sm">10-Year Radar Pretraining</h4>
            <p className="text-slate-400 leading-relaxed">
              Trained on 4.2 million Doppler radar scans across convective monsoon storm events with LiDAR 1m Digital Elevation Models.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
