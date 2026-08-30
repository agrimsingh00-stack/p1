import React from 'react';
import { WeatherStation, RiskLevel } from '../../types';
import { getRiskColorClass } from '../../data/mockWeatherDataset';
import { X, Thermometer, Droplets, Wind, Gauge, Activity, AlertTriangle, ShieldCheck, MapPin, Clock, ArrowUpRight } from 'lucide-react';

interface Props {
  station: WeatherStation | null;
  onClose: () => void;
  onNavigateToMap?: () => void;
}

export const StationDetailsModal: React.FC<Props> = ({ station, onClose, onNavigateToMap }) => {
  if (!station) return null;

  const riskColors = getRiskColorClass(station.floodRisk);
  const isDangerWater = station.waterLevelM >= station.dangerWaterLevelM;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/70 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-slate-800 bg-slate-950/60">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 text-xs font-mono font-semibold rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                {station.code}
              </span>
              <span className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${riskColors.badge}`}>
                {station.alertStatus.toUpperCase()} • {station.floodRisk.toUpperCase()} RISK
              </span>
              <span className="flex items-center gap-1 text-xs text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Live Telemetry
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">{station.name}</h2>
            <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-3.5 h-3.5 text-slate-500" />
              {station.district} • Elev: {station.elevationM}m MSL • Lat: {station.lat.toFixed(4)}°, Lng: {station.lng.toFixed(4)}°
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Main Rainfall Highlight Card */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/50 flex flex-col justify-between">
              <div className="flex items-center justify-between text-cyan-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">Current Rainfall Rate</span>
                <Droplets className="w-4 h-4" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-cyan-100 font-display">{station.currentRainfallMmHr}</span>
                <span className="text-sm text-cyan-400 font-mono">mm/hr</span>
              </div>
              <p className="text-xs text-cyan-300/80 mt-1">
                {station.currentRainfallMmHr > 50 ? 'Extremely heavy downpour' : station.currentRainfallMmHr > 20 ? 'Heavy precipitation' : 'Moderate rainfall'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex flex-col justify-between">
              <div className="flex items-center justify-between text-slate-300 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">24h Total Accumulation</span>
                <Clock className="w-4 h-4 text-slate-400" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white font-display">{station.rainfall24hMm}</span>
                <span className="text-sm text-slate-400 font-mono">mm</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Past 24 hours cumulative</p>
            </div>

            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              isDangerWater 
                ? 'bg-rose-950/40 border-rose-800/60 text-rose-200' 
                : 'bg-indigo-950/40 border-indigo-800/50 text-indigo-200'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">River / Gauge Stage</span>
                {isDangerWater ? <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" /> : <Activity className="w-4 h-4 text-indigo-400" />}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold font-display">{station.waterLevelM.toFixed(2)}</span>
                <span className="text-sm opacity-80 font-mono">m</span>
              </div>
              <p className="text-xs opacity-80 mt-1">
                Danger threshold: <span className="font-semibold">{station.dangerWaterLevelM.toFixed(2)}m</span> ({isDangerWater ? 'EXCEEDED' : 'Normal buffer'})
              </p>
            </div>
          </div>

          {/* Meteorological Sensor Array Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Atmospheric Telemetry</h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Thermometer className="w-3.5 h-3.5 text-amber-400" />
                  <span>Temperature</span>
                </div>
                <div className="text-lg font-bold text-white">{station.temperatureC}°C</div>
                <span className="text-[11px] text-slate-500">Surface 2m</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Humidity</span>
                </div>
                <div className="text-lg font-bold text-white">{station.humidityPct}%</div>
                <span className="text-[11px] text-slate-500">Relative (RH)</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Wind className="w-3.5 h-3.5 text-teal-400" />
                  <span>Wind Velocity</span>
                </div>
                <div className="text-lg font-bold text-white">{station.windSpeedKmh} <span className="text-xs font-normal text-slate-400">km/h</span></div>
                <span className="text-[11px] text-teal-400 font-mono">{station.windDirectionCardinal} ({station.windDirectionDeg}°)</span>
              </div>

              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                  <Gauge className="w-3.5 h-3.5 text-purple-400" />
                  <span>Pressure (QNH)</span>
                </div>
                <div className="text-lg font-bold text-white">{station.pressureHpa} <span className="text-xs font-normal text-slate-400">hPa</span></div>
                <span className="text-[11px] text-purple-400">{station.pressureHpa < 998 ? 'Deep Low' : 'Standard'}</span>
              </div>
            </div>
          </div>

          {/* AI 6-Hour Precipitation Forecast for this specific Station */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  AI Model 6-Hour Precipitation Prediction
                </span>
              </div>
              <span className="text-xs font-mono font-semibold text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                Confidence: 94.2%
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Projected 6h Rainfall Intake:</span>
              <span className="text-base font-bold text-cyan-300 font-display">{station.rainfallForecast6hMm} mm</span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  station.rainfallForecast6hMm > 60 ? 'bg-rose-500' : station.rainfallForecast6hMm > 30 ? 'bg-amber-500' : 'bg-cyan-500'
                }`}
                style={{ width: `${Math.min(100, (station.rainfallForecast6hMm / 80) * 100)}%` }}
              />
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Neural ensemble assimilates radar reflectivity vectors and digital terrain elevation around {station.name}.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Telemetry Node: {station.stationType} • Last Sync: {station.lastUpdated}
          </span>
          <div className="flex items-center gap-3">
            {onNavigateToMap && (
              <button
                onClick={() => {
                  onClose();
                  onNavigateToMap();
                }}
                className="px-3.5 py-1.5 rounded-lg bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 text-xs font-medium transition flex items-center gap-1.5"
              >
                <span>View On Interactive Map</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
