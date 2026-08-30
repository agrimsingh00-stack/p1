import React from 'react';
import {
  Radio,
  Map,
  Sparkles,
  Waves,
  AlertTriangle,
  Database,
  ArrowRight,
  ShieldCheck,
  Droplets,
  Activity,
  Cpu,
  CloudRain,
  Satellite,
  Compass,
  Zap,
  CheckCircle2,
  PhoneCall
} from 'lucide-react';
import { DISTRICTS, EARLY_WARNING_ALERTS, DATA_SOURCES } from '../data/mockWeatherDataset';
import { WeatherScenario } from '../types';

interface Props {
  onNavigateTab: (tab: string) => void;
  onOpenAIAdvisory: () => void;
  onOpenEmergency: () => void;
  currentScenario: WeatherScenario;
}

export const LandingPage: React.FC<Props> = ({
  onNavigateTab,
  onOpenAIAdvisory,
  onOpenEmergency,
  currentScenario
}) => {
  const topAlert = EARLY_WARNING_ALERTS[0];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section with High-Tech Atmospheric & AI Digital Network Background */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 text-white shadow-2xl mx-4 sm:mx-6 mt-4">
        {/* Dynamic atmospheric simulation layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.25),rgba(255,255,255,0))] pointer-events-none" />
        
        {/* Subtle animated radar sweep in corner */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-cyan-500/20 opacity-30 pointer-events-none">
          <div className="w-full h-full rounded-full radar-sweep" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full border border-dashed border-cyan-500/40" />
            <div className="w-24 h-24 rounded-full border border-cyan-500/50" />
          </div>
        </div>

        {/* Floating digital grid background */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#38bdf8 1px, #020617 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px'
          }} 
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 sm:py-24 text-center space-y-8">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-xs font-semibold text-cyan-300 shadow-lg shadow-cyan-950/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="font-mono">LIVE AI INFERENCE ENGINE ACTIVE</span>
            <span className="text-slate-500">•</span>
            <span className="text-rose-400 font-bold">{currentScenario.badge}</span>
          </div>

          {/* Main Title & Subtitle exact to user requirements */}
          <div className="space-y-4 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white font-display leading-tight">
              AI/ML-Based Heavy Rainfall Early Warning and Inundation Prediction System
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto font-normal leading-relaxed">
              An intelligent weather monitoring platform that integrates satellite, radar, observational weather, and numerical weather prediction data to provide early warnings for heavy rainfall and possible flooding.
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigateTab('dashboard')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-950/60 transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Radio className="w-4 h-4" />
              <span>View Live Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigateTab('map')}
              className="px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-sm shadow-lg transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Map className="w-4 h-4 text-cyan-400" />
              <span>View Risk Map</span>
            </button>

            <button
              onClick={onOpenAIAdvisory}
              className="px-5 py-3.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700/70 text-cyan-300 font-bold text-sm shadow-md transition flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>AI Tactical Advisory</span>
            </button>
          </div>

          {/* Key telemetry pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-4xl mx-auto text-left">
            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
              <div className="text-[11px] text-slate-400 font-medium">Satellites & Radars</div>
              <div className="text-lg font-bold text-cyan-400 font-display flex items-center gap-1.5">
                <Satellite className="w-4 h-4 text-cyan-400" />
                <span>10 Nodes Live</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">INSAT-3DR + Dual-Pol Doppler</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
              <div className="text-[11px] text-slate-400 font-medium">Ground AWS Gauges</div>
              <div className="text-lg font-bold text-emerald-400 font-display flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-emerald-400" />
                <span>442 Active</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Real-time 60-sec Telemetry</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
              <div className="text-[11px] text-slate-400 font-medium">AI Forecast Confidence</div>
              <div className="text-lg font-bold text-purple-400 font-display flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span>92.4% Verified</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">ConvLSTM + Hydro-UNet</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 backdrop-blur-sm">
              <div className="text-[11px] text-slate-400 font-medium">Active Threat Status</div>
              <div className="text-lg font-bold text-rose-400 font-display flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
                <span>RED ALERT</span>
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Flash Inundation Protocol</div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Red Alert Banner Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-rose-950/60 border border-rose-600/70 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-rose-600 text-white shrink-0 shadow-lg shadow-rose-950/50">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-mono font-extrabold rounded bg-rose-600 text-white uppercase">
                  ACTIVE RED WARNING
                </span>
                <span className="text-xs text-rose-300 font-semibold">{topAlert.category}</span>
              </div>
              <h2 className="text-lg font-bold text-white mt-1">{topAlert.title}</h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Expected Rainfall: <strong className="text-amber-300">{topAlert.expectedRainfall}</strong> • Affected: {topAlert.district}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => onNavigateTab('alerts')}
              className="flex-1 md:flex-none px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition shadow-lg flex items-center justify-center gap-2"
            >
              <span>View Emergency Advisory</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenEmergency}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-rose-400" />
              <span>Helplines</span>
            </button>
          </div>
        </div>
      </section>

      {/* Core Platform Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            Comprehensive Disaster & Weather Intelligence
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            High-performance modules engineered for disaster management agencies, municipal responders, and public safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Live Monitoring */}
          <div 
            onClick={() => onNavigateTab('dashboard')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-800 w-fit text-cyan-400 group-hover:scale-110 transition-transform">
                <Radio className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                Live Monitoring Dashboard
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Real-time telemetry across 450+ automated weather stations, measuring current rainfall rates, 24h totals, humidity, barometric pressure, wind vectors, and river stage heights.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>Open Live Telemetry</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: Interactive Weather Map */}
          <div 
            onClick={() => onNavigateTab('map')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-blue-950/80 border border-blue-800 w-fit text-blue-400 group-hover:scale-110 transition-transform">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                Interactive Multi-Layer Map
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Layered GIS visualization with satellite cloud imagery, Doppler radar reflectivity (dBZ), rainfall intensity heatmaps, flood hazard zones, and interactive station inspection pins.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>Launch GIS Viewer</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: AI Rainfall Nowcasting */}
          <div 
            onClick={() => onNavigateTab('ai-predictions')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-purple-950/80 border border-purple-800 w-fit text-purple-400 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                AI Rainfall Prediction
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Spatiotemporal deep learning (ConvLSTM & Hydro-UNet) delivering 1-hour, 3-hour, 6-hour nowcasts and 24-hour accumulation forecasts with 92% validated confidence.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>Explore AI Predictions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Inundation & Flood Prediction */}
          <div 
            onClick={() => onNavigateTab('flood-prediction')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-cyan-950/80 border border-cyan-800 w-fit text-cyan-400 group-hover:scale-110 transition-transform">
                <Waves className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                Inundation & Flood Prediction
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                2D hydrodynamic overland flow modeling simulating water depths (cm), low-lying drainage choke points, affected populations, and critical power/transit infrastructure at risk.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>Inspect Flood Zones</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Early Warning Alerts */}
          <div 
            onClick={() => onNavigateTab('alerts')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 w-fit text-rose-400 group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                Early Warning Alert System
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Standardized multi-tier alerts (Red/Orange/Yellow) with automated impact matrices, citizen safety recommendations, SMS/email broadcast gateway, and siren drills.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>View Active Alerts</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 6: AI Architecture & Data Sources */}
          <div 
            onClick={() => onNavigateTab('ai-model-info')}
            className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/60 transition group cursor-pointer flex flex-col justify-between space-y-4 shadow-lg hover:shadow-cyan-950/30"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-emerald-950/80 border border-emerald-800 w-fit text-emerald-400 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition">
                AI Architecture & Workflows
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                End-to-end data pipeline from multi-sensor ingestion to physics-guided deep neural surrogates, feature engineering, loss curves, and CSI/F1 performance benchmarks.
              </p>
            </div>
            <div className="flex items-center gap-1 text-xs font-semibold text-cyan-400 pt-2 border-t border-slate-800">
              <span>Review AI Workflow</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Data Sources Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="p-8 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-display">
                Multi-Sensor Data Fusion Pipeline
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Combining high-frequency spatial radar imagery with physical numerical models and dense IoT ground telemetry.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('data-sources')}
              className="px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-700/60 text-cyan-300 text-xs font-bold transition flex items-center gap-1.5 w-fit"
            >
              <span>View Live Telemetry Status</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DATA_SOURCES.map((ds) => (
              <div key={ds.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                    {ds.type.toUpperCase()}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="font-bold text-sm text-white">{ds.name.split('&')[0]}</div>
                <p className="text-[11px] text-slate-400 line-clamp-2">{ds.description}</p>
                <div className="text-[10px] font-mono text-cyan-400 pt-1">
                  Latency: {ds.latencyMs}ms • {ds.updateFrequency}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
