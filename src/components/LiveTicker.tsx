import React from 'react';
import { AlertTriangle, Droplets, Wind, ShieldAlert, Activity, ArrowRight } from 'lucide-react';
import { EARLY_WARNING_ALERTS, DISTRICTS } from '../data/mockWeatherDataset';

interface Props {
  onNavigateToAlerts: () => void;
  onNavigateToDashboard: () => void;
}

export const LiveTicker: React.FC<Props> = ({ onNavigateToAlerts, onNavigateToDashboard }) => {
  const topAlert = EARLY_WARNING_ALERTS[0];
  const maxRainDistrict = DISTRICTS.reduce((prev, curr) => 
    (curr.currentAvgRainfallMmHr > prev.currentAvgRainfallMmHr) ? curr : prev
  );

  return (
    <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-cyan-950/80 border-b border-slate-800 text-xs px-4 py-2 flex items-center justify-between gap-4 overflow-hidden shadow-inner">
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-600 text-white font-bold text-[10px] tracking-wider animate-pulse">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>FLASH WARNING</span>
        </div>
      </div>

      {/* Marquee ticker text */}
      <div className="flex-1 overflow-hidden whitespace-nowrap text-slate-200 text-xs flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-bold text-rose-300">{topAlert.title}:</span>
          <span className="text-slate-300">{topAlert.expectedRainfall} across {topAlert.district}.</span>
        </div>

        <span className="text-slate-600 font-bold">•</span>

        <div className="flex items-center gap-2">
          <Droplets className="w-3.5 h-3.5 text-cyan-400" />
          <span>Peak Measured Intensity: <strong className="text-cyan-300">{maxRainDistrict.currentAvgRainfallMmHr} mm/hr</strong> in {maxRainDistrict.name}</span>
        </div>

        <span className="text-slate-600 font-bold">•</span>

        <div className="flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-amber-400" />
          <span>River Flood Level: <strong>5.45m</strong> (Threshold: 5.20m — CRITICAL SURGE)</span>
        </div>
      </div>

      <div className="shrink-0 flex items-center gap-2">
        <button
          onClick={onNavigateToAlerts}
          className="hidden sm:flex items-center gap-1 text-[11px] font-bold text-rose-300 hover:text-rose-200 underline"
        >
          <span>View Impact Matrix</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
