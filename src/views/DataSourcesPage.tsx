import React from 'react';
import {
  Database,
  Radio,
  Satellite,
  Droplets,
  Wind,
  Cpu,
  History,
  CheckCircle2,
  Activity,
  ArrowRight,
  Server,
  Zap
} from 'lucide-react';
import { DATA_SOURCES } from '../data/mockWeatherDataset';

export const DataSourcesPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-cyan-950/40 to-slate-950 border border-slate-800 shadow-2xl space-y-2">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-400">
            <Database className="w-4 h-4" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
            HYDROMETEOROLOGICAL SENSOR & NWP DATA INGESTION MATRIX
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
          Integrated Multi-Source Observation Pipeline
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
          The system aggregates petabyte-scale real-time inputs across spaceborne infrared satellites, dual-polarization Doppler weather radars, 450+ automated surface telemetry stations, and atmospheric numerical prediction models.
        </p>
      </div>

      {/* 8 Data Ingestion Cards (Explicitly matching all sources in user prompt) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {DATA_SOURCES.map((source) => {
          return (
            <div
              key={source.id}
              className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between space-y-4 shadow-lg hover:border-cyan-500/50 transition group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {source.type.toUpperCase()}
                  </span>
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>ONLINE</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-base text-white group-hover:text-cyan-300 transition">
                    {source.name}
                  </h3>
                  <div className="text-[11px] text-slate-400 font-mono mt-0.5">
                    Provider: {source.provider}
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {source.description}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 space-y-1.5 text-[11px] font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Frequency:</span>
                  <span className="text-white font-semibold">{source.updateFrequency}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Pipeline Latency:</span>
                  <span className="text-cyan-400 font-bold">{source.latencyMs} ms</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Status:</span>
                  <span className="text-emerald-400 font-bold">{source.status}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Real-Time Data Pipeline Architecture Schematic */}
      <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-cyan-400" />
          <span>Real-Time Data Ingestion & Quality Control (QC) Pipeline</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700 flex items-center justify-center text-xs font-mono font-bold">1</span>
            <h4 className="font-bold text-white text-sm">Edge Telemetry Stream</h4>
            <p className="text-xs text-slate-400">
              AWS sensors transmit 60-second telemetry via MQTT/LoRaWAN with cryptographic timestamp verification.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700 flex items-center justify-center text-xs font-mono font-bold">2</span>
            <h4 className="font-bold text-white text-sm">Doppler De-aliasing</h4>
            <p className="text-xs text-slate-400">
              Raw polarimetric radar arrays filter ground clutter, anomalous propagation, and bird migration echoes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700 flex items-center justify-center text-xs font-mono font-bold">3</span>
            <h4 className="font-bold text-white text-sm">Spatiotemporal Alignment</h4>
            <p className="text-xs text-slate-400">
              Grids all multi-sensor observations onto a standardized 500-meter Lambert Conformal projection tensor.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="w-6 h-6 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-700 flex items-center justify-center text-xs font-mono font-bold">4</span>
            <h4 className="font-bold text-white text-sm">AI Inference Dispatch</h4>
            <p className="text-xs text-slate-400">
              GPU cluster runs ConvLSTM nowcasting and Hydro-UNet 2D inundation depth inference in under 850ms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
