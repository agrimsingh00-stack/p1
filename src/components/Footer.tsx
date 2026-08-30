import React from 'react';
import { CloudRain, ShieldCheck, Heart, Radio, MapPin, Phone, Database, Sparkles, ExternalLink } from 'lucide-react';

interface Props {
  onNavigateTab: (tab: string) => void;
  onOpenEmergency: () => void;
}

export const Footer: React.FC<Props> = ({ onNavigateTab, onOpenEmergency }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-850 text-slate-400 text-xs mt-16">
      {/* Top emergency ribbon */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-b border-slate-850 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand & mission */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-950 border border-cyan-700/60 text-cyan-400">
              <CloudRain className="w-5 h-5" />
            </div>
            <div>
              <div className="font-extrabold text-white text-sm font-display tracking-tight">RAIN-GUARD AI</div>
              <div className="text-[10px] text-slate-500 font-mono">EARLY WARNING & INUNDATION PLATFORM</div>
            </div>
          </div>
          <p className="text-slate-400 text-xs leading-relaxed">
            Integrating geostationary satellites, dual-polarimetric Doppler radars, 450+ automated weather telemetry nodes, and physics-informed AI models to protect communities from extreme precipitation and urban flooding.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>National Weather Telemetry Core Online</span>
          </div>
        </div>

        {/* Quick Nav */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Monitoring Systems</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigateTab('dashboard')} className="hover:text-cyan-400 transition">
                Live Sensor Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('map')} className="hover:text-cyan-400 transition">
                Interactive Multi-Layer Map
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('ai-predictions')} className="hover:text-cyan-400 transition">
                AI Rainfall Nowcasting (+1h to +24h)
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('flood-prediction')} className="hover:text-cyan-400 transition">
                2D Inundation & Water Depth Modeling
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('alerts')} className="hover:text-cyan-400 transition">
                Early Warning & Red Alert Bulletins
              </button>
            </li>
          </ul>
        </div>

        {/* Technical Architecture */}
        <div>
          <h4 className="font-bold text-white uppercase tracking-wider text-[11px] mb-3">Data & Intelligence</h4>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigateTab('data-sources')} className="hover:text-cyan-400 transition">
                Doppler Radar & INSAT-3DR Telemetry
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('ai-model-info')} className="hover:text-cyan-400 transition">
                ConvLSTM & Hydro-UNet Neural Models
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('historical')} className="hover:text-cyan-400 transition">
                Historical Disaster Analytics & SITREPs
              </button>
            </li>
            <li>
              <button onClick={() => onNavigateTab('about')} className="hover:text-cyan-400 transition">
                System Standard Operating Procedures (SOP)
              </button>
            </li>
          </ul>
        </div>

        {/* 24x7 Emergency Contact info */}
        <div className="space-y-3">
          <h4 className="font-bold text-rose-400 uppercase tracking-wider text-[11px]">24x7 Crisis Response</h4>
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300">State Disaster Control:</span>
              <span className="font-bold font-mono text-rose-400">1070 / 1077</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300">National Emergency:</span>
              <span className="font-bold font-mono text-white">112</span>
            </div>
            <button
              onClick={onOpenEmergency}
              className="w-full py-1.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Full Helpline Directory</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Disclaimer */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
        <div>
          © 2026 Integrated Heavy Rainfall Early Warning and Inundation Prediction Platform. All rights reserved.
        </div>
        <div className="flex items-center gap-4">
          <span>WMO Standard Hydrometeorological Taxonomy</span>
          <span>•</span>
          <span>NDMA Level-4 Protocol Compliant</span>
        </div>
      </div>
    </footer>
  );
};
