import React, { useState } from 'react';
import {
  Sparkles,
  CloudRain,
  Clock,
  ShieldCheck,
  TrendingUp,
  Activity,
  Cpu,
  Layers,
  ArrowRight,
  RefreshCw,
  Info,
  CheckCircle2,
  Sliders,
  BarChart3
} from 'lucide-react';
import { DISTRICTS, HOURLY_FORECAST_SAMPLE, DAILY_FORECAST_SAMPLE } from '../data/mockWeatherDataset';
import { DistrictSummary } from '../types';

interface Props {
  selectedDistrictName: string;
  onOpenAIAdvisory: () => void;
}

export const AIPredictionsPage: React.FC<Props> = ({
  selectedDistrictName,
  onOpenAIAdvisory
}) => {
  const [selectedHorizon, setSelectedHorizon] = useState<'1h' | '3h' | '6h' | '24h'>('3h');
  const [selectedModel, setSelectedModel] = useState<'ensemble' | 'convlstm' | 'unet' | 'nwp'>('ensemble');

  const district = DISTRICTS.find(d => d.name === selectedDistrictName) || DISTRICTS[0];

  const predictionsByHorizon = {
    '1h': {
      rainfall: 48.5,
      probability: 98,
      confidence: 96.2,
      risk: 'SEVERE',
      summary: 'Extreme convective core producing intense downpour with cloudburst characteristics.',
      intensityLabel: '48.5 mm in Next 60 Mins (High Flash Flood Hazard)'
    },
    '3h': {
      rainfall: 145.7,
      probability: 99,
      confidence: 94.0,
      risk: 'SEVERE',
      summary: 'Sustained meso-scale convective cluster moving slowly ENE across urban drainage corridors.',
      intensityLabel: '145.7 mm in Next 3 Hours (River Surge Imminent)'
    },
    '6h': {
      rainfall: 234.7,
      probability: 95,
      confidence: 92.4,
      risk: 'SEVERE',
      summary: 'Cumulative inflow will exceed stormwater capacity by 180%, causing significant waterlogging.',
      intensityLabel: '234.7 mm in Next 6 Hours (Widespread Inundation)'
    },
    '24h': {
      rainfall: district.forecast24hMm,
      probability: 92,
      confidence: 90.5,
      risk: 'SEVERE',
      summary: 'Total 24-hour accumulation expected to reach peak seasonal anomaly levels.',
      intensityLabel: `${district.forecast24hMm} mm in Next 24 Hours (Red Alert Valid)`
    }
  };

  const currentPred = predictionsByHorizon[selectedHorizon];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner with AI Confidence Score */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 border border-cyan-500/40 shadow-2xl relative overflow-hidden">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-400">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
              DEEP NEURAL SPATIO-TEMPORAL RAINFALL PREDICTION
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            AI Rainfall Nowcasting & Multi-Horizon Forecasts
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Multi-sensor neural fusion synthesizing dual-pol Doppler radar echoes, INSAT-3DR radiometric cloud vectors, and WRF-ARW 1km physics models.
          </p>
        </div>

        {/* AI Confidence Score Badge (Prompt requirement: AI Prediction Confidence: 92%) */}
        <div className="p-5 rounded-2xl bg-slate-950/90 border border-cyan-500/60 shadow-xl flex items-center gap-4 shrink-0 relative z-10">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="5"
                className="text-slate-800"
                fill="transparent"
              />
              <circle
                cx="32"
                cy="32"
                r="28"
                stroke="currentColor"
                strokeWidth="5"
                className="text-cyan-400"
                strokeDasharray={175.9}
                strokeDashoffset={175.9 * (1 - 0.924)}
                fill="transparent"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-display font-extrabold text-lg text-white">92%</span>
          </div>
          <div>
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-400">
              AI MODEL CONFIDENCE
            </div>
            <div className="text-sm font-extrabold text-white">92.4% Verified CSI</div>
            <div className="text-[10px] text-slate-400">Ensemble Uncertainty &lt; 3.8%</div>
          </div>
        </div>
      </div>

      {/* Mandatory Explanation Section (Prompt requirement) */}
      <div className="p-5 rounded-2xl bg-cyan-950/40 border border-cyan-800/60 flex items-start gap-3.5 shadow-md">
        <div className="p-2 rounded-xl bg-cyan-900/80 text-cyan-300 shrink-0">
          <Info className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-300">
            How The AI/ML Prediction Engine Works
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed font-sans italic">
            “AI analyzes satellite images, radar observations, weather station data, and numerical weather prediction models to identify patterns associated with heavy rainfall.”
          </p>
        </div>
      </div>

      {/* Current Conditions vs AI Multi-Horizon Prediction Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* 1 Hour Horizon Card */}
        <button
          onClick={() => setSelectedHorizon('1h')}
          className={`p-5 rounded-2xl border text-left transition flex flex-col justify-between space-y-3 ${
            selectedHorizon === '1h'
              ? 'bg-gradient-to-br from-cyan-950 to-slate-900 border-cyan-500 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/50'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
              LEAD TIME: +1 HOUR
            </span>
            <span className="text-xs font-bold text-rose-400">🔴 SEVERE</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Next 1 Hour Rainfall</div>
            <div className="text-3xl font-extrabold text-white font-display mt-0.5">48.5 mm</div>
          </div>
          <div className="text-[11px] text-cyan-300 font-medium pt-2 border-t border-slate-800">
            Probability: 98% • Nowcast Mode
          </div>
        </button>

        {/* 3 Hours Horizon Card */}
        <button
          onClick={() => setSelectedHorizon('3h')}
          className={`p-5 rounded-2xl border text-left transition flex flex-col justify-between space-y-3 ${
            selectedHorizon === '3h'
              ? 'bg-gradient-to-br from-cyan-950 to-slate-900 border-cyan-500 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/50'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
              LEAD TIME: +3 HOURS
            </span>
            <span className="text-xs font-bold text-rose-400">🔴 SEVERE</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Next 3 Hours Cumulative</div>
            <div className="text-3xl font-extrabold text-white font-display mt-0.5">145.7 mm</div>
          </div>
          <div className="text-[11px] text-cyan-300 font-medium pt-2 border-t border-slate-800">
            Probability: 99% • Peak Surge
          </div>
        </button>

        {/* 6 Hours Horizon Card */}
        <button
          onClick={() => setSelectedHorizon('6h')}
          className={`p-5 rounded-2xl border text-left transition flex flex-col justify-between space-y-3 ${
            selectedHorizon === '6h'
              ? 'bg-gradient-to-br from-cyan-950 to-slate-900 border-cyan-500 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/50'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
              LEAD TIME: +6 HOURS
            </span>
            <span className="text-xs font-bold text-rose-400">🔴 SEVERE</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Next 6 Hours Cumulative</div>
            <div className="text-3xl font-extrabold text-white font-display mt-0.5">234.7 mm</div>
          </div>
          <div className="text-[11px] text-cyan-300 font-medium pt-2 border-t border-slate-800">
            Probability: 95% • Runoff Overload
          </div>
        </button>

        {/* 24 Hours Horizon Card */}
        <button
          onClick={() => setSelectedHorizon('24h')}
          className={`p-5 rounded-2xl border text-left transition flex flex-col justify-between space-y-3 ${
            selectedHorizon === '24h'
              ? 'bg-gradient-to-br from-cyan-950 to-slate-900 border-cyan-500 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-500/50'
              : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
              LEAD TIME: +24 HOURS
            </span>
            <span className="text-xs font-bold text-rose-400">🔴 SEVERE</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Next 24 Hours Total</div>
            <div className="text-3xl font-extrabold text-white font-display mt-0.5">{district.forecast24hMm} mm</div>
          </div>
          <div className="text-[11px] text-cyan-300 font-medium pt-2 border-t border-slate-800">
            Probability: 92% • Red Alert Threshold
          </div>
        </button>
      </div>

      {/* Deep-Dive AI Prediction Detail Card */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase text-cyan-400">
                ACTIVE FOCUS: +{selectedHorizon.toUpperCase()} FORECAST HORIZON
              </span>
            </div>
            <h2 className="text-xl font-bold text-white mt-0.5">{currentPred.intensityLabel}</h2>
            <p className="text-xs text-slate-400">{currentPred.summary}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenAIAdvisory}
              className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-950/50 transition flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate Tactical Briefing</span>
            </button>
          </div>
        </div>

        {/* Prediction Curve Visualization */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-cyan-500" />
              Predicted Hourly Precipitation (mm/hr)
            </span>
            <span className="text-cyan-400">Resolution: 500m / 5-min update</span>
          </div>

          <div className="h-56 w-full bg-slate-950 rounded-xl p-4 border border-slate-850 flex items-end justify-between gap-2 overflow-x-auto">
            {HOURLY_FORECAST_SAMPLE.map((h, i) => {
              const height = (h.rainfallMm / 60) * 100;
              return (
                <div key={i} className="flex-1 min-w-[45px] flex flex-col items-center justify-end h-full gap-1 group">
                  <span className="text-[10px] font-mono font-bold text-cyan-300 group-hover:scale-110 transition">
                    {h.rainfallMm}
                  </span>
                  <div className="w-full h-36 bg-slate-900 rounded-t flex items-end justify-center overflow-hidden">
                    <div 
                      className="w-full bg-gradient-to-t from-cyan-600 via-blue-500 to-sky-400 rounded-t transition-all duration-500"
                      style={{ height: `${Math.max(10, height)}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{h.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Model Ensemble Comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white">Radar-ConvLSTM (Nowcast)</span>
              <span className="font-mono text-cyan-400">CSI: 0.887</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Tracks storm cell convective centroid movement using recurrent optical flow.
            </p>
            <div className="text-xs font-mono font-bold text-cyan-300">Intake Rate: 54.2 mm/hr</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white">Hydro-UNet (NWP Blend)</span>
              <span className="font-mono text-cyan-400">CSI: 0.841</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Corrects WRF thermodynamic moisture flux biases with ground station arrays.
            </p>
            <div className="text-xs font-mono font-bold text-cyan-300">Intake Rate: 48.0 mm/hr</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white">Physics-Guided Ensemble</span>
              <span className="font-mono text-emerald-400">CSI: 0.924 (BEST)</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Bayesian multi-model weighted average with dynamic error thresholding.
            </p>
            <div className="text-xs font-mono font-bold text-emerald-300">Intake Rate: 51.4 mm/hr</div>
          </div>
        </div>
      </div>
    </div>
  );
};
