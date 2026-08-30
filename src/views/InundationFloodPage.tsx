import React, { useState } from 'react';
import {
  Waves,
  AlertTriangle,
  Users,
  Building2,
  ShieldAlert,
  ArrowUpRight,
  TrendingUp,
  MapPin,
  Clock,
  Compass,
  CheckCircle2,
  Info,
  Layers,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { INUNDATION_ZONES, DISTRICTS, getRiskColorClass } from '../data/mockWeatherDataset';
import { InundationZone, RiskLevel } from '../types';

interface Props {
  selectedDistrictName: string;
  onNavigateToMap: () => void;
}

export const InundationFloodPage: React.FC<Props> = ({
  selectedDistrictName,
  onNavigateToMap
}) => {
  const [selectedZone, setSelectedZone] = useState<InundationZone>(INUNDATION_ZONES[0]);
  const [filterRisk, setFilterRisk] = useState<string>('all');

  const filteredZones = INUNDATION_ZONES.filter(z => 
    filterRisk === 'all' || z.riskLevel === filterRisk
  );

  const totalAffectedPop = INUNDATION_ZONES.reduce((acc, z) => acc + z.affectedPopulation, 0);
  const severeZonesCount = INUNDATION_ZONES.filter(z => z.riskLevel === 'severe').length;
  const highRiskZonesCount = INUNDATION_ZONES.filter(z => z.riskLevel === 'high').length;

  const currentZoneRisk = getRiskColorClass(selectedZone.riskLevel);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner with Flood Risk & Inundation Summary */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-rose-950/40 to-slate-950 border border-rose-600/60 shadow-2xl">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-rose-950 border border-rose-700 text-rose-400">
              <Waves className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
              2D HYDRODYNAMIC OVERLAND FLOW & INUNDATION ENGINE
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            Inundation & Flood Prediction Modeling
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Physics-informed Shallow Water Equation (SWE) neural surrogates predicting street-level overland flooding, water depth (cm), and drainage conduit surcharging.
          </p>
        </div>

        {/* Quick Aggregated Metrics */}
        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="p-4 rounded-xl bg-slate-950/90 border border-rose-800/60">
            <div className="text-[10px] text-slate-400 font-mono uppercase">Population at Threat</div>
            <div className="text-2xl font-black text-rose-300 font-display mt-0.5">
              {totalAffectedPop.toLocaleString()}
            </div>
            <div className="text-[10px] text-rose-400 font-semibold">Across Low-Lying Wards</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/90 border border-amber-800/60">
            <div className="text-[10px] text-slate-400 font-mono uppercase">High Hazard Zones</div>
            <div className="text-2xl font-black text-amber-300 font-display mt-0.5">
              {severeZonesCount + highRiskZonesCount} Zones
            </div>
            <div className="text-[10px] text-amber-400 font-semibold">{severeZonesCount} Under Mandatory Evac</div>
          </div>
        </div>
      </div>

      {/* Mandatory Prediction Summary Banner (Prompt requirement) */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/80 via-slate-900 to-rose-950/60 border border-rose-600/70 shadow-xl flex items-start gap-4">
        <div className="p-2.5 rounded-xl bg-rose-600 text-white shrink-0 shadow-lg shadow-rose-950/50 mt-0.5">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-rose-600 text-white uppercase">
              HYDRODYNAMIC PREDICTION SUMMARY
            </span>
            <span className="text-xs text-rose-300 font-semibold">Valid for next 6–12 Hours</span>
          </div>
          <p className="text-base font-bold text-white leading-snug">
            “High probability of inundation in low-lying areas within the next 6 hours due to expected heavy rainfall.”
          </p>
          <p className="text-xs text-slate-300">
            Runoff depth projected to reach between 85 cm and 150 cm in estuarine lowlands, arterial highway underpasses, and river confluence zones.
          </p>
        </div>
      </div>

      {/* Risk Legend & Zone Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
        {/* Risk Categories Legend (Prompt required exact colors) */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-bold uppercase tracking-wider text-[11px] mr-1">Risk Tiers:</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            🟢 Low Risk (&lt;20cm)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-yellow-950 text-yellow-300 border border-yellow-700 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-yellow-400" />
            🟡 Moderate Risk (20–50cm)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-700 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            🟠 High Risk (50–100cm)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-700 text-xs font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
            🔴 Severe Risk (&gt;100cm)
          </span>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Inundation Zones</option>
            <option value="severe">🔴 Severe Risk Only</option>
            <option value="high">🟠 High Risk Only</option>
            <option value="moderate">🟡 Moderate Risk</option>
            <option value="low">🟢 Low Risk</option>
          </select>

          <button
            onClick={onNavigateToMap}
            className="px-3.5 py-1.5 bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 text-xs font-bold rounded-lg transition flex items-center gap-1.5"
          >
            <span>Open On Map</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Inundation Split View (Zone List + Deep Dive Inspector) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Zone List Cards (1 Column) */}
        <div className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Vulnerable Inundation Sectors ({filteredZones.length})
          </h2>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
            {filteredZones.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              const zoneRisk = getRiskColorClass(zone.riskLevel);
              return (
                <div
                  key={zone.id}
                  onClick={() => setSelectedZone(zone)}
                  className={`p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between space-y-2.5 ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500 shadow-lg ring-1 ring-cyan-500/50'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {zone.id}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${zoneRisk.badge}`}>
                      {zone.riskLevel.toUpperCase()}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-white">{zone.name}</h3>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {zone.district} • {zone.type}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-850">
                    <span className="text-slate-400">Water Depth:</span>
                    <span className="font-mono font-bold text-rose-300 text-sm">
                      {zone.waterDepthCm} cm <span className="text-[10px] text-slate-500">(Peak: {zone.predictedPeakDepthCm}cm)</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Deep-Dive Inundation Depth Inspector (2 Columns) */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6 flex flex-col justify-between">
          {/* Header */}
          <div className="border-b border-slate-800 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                  {selectedZone.id}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${currentZoneRisk.badge}`}>
                  {selectedZone.riskLevel.toUpperCase()} THREAT
                </span>
              </div>
              <span className="text-xs text-rose-400 font-bold bg-rose-950/80 px-2.5 py-0.5 rounded border border-rose-800">
                {selectedZone.evacuationStatus}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">{selectedZone.name}</h2>
            <p className="text-xs text-slate-400 mt-0.5">{selectedZone.district} • Category: {selectedZone.type}</p>
          </div>

          {/* Key Inundation Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800/60">
              <div className="text-[11px] text-rose-300 font-medium uppercase">Current Depth</div>
              <div className="text-2xl font-black text-rose-200 font-display mt-0.5">
                {selectedZone.waterDepthCm} cm
              </div>
              <div className="text-[10px] text-rose-300/80">Surface Water Stage</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-amber-300 font-medium uppercase">Projected Peak</div>
              <div className="text-2xl font-black text-amber-200 font-display mt-0.5">
                {selectedZone.predictedPeakDepthCm} cm
              </div>
              <div className="text-[10px] text-slate-400">{selectedZone.peakDepthTime}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-cyan-300 font-medium uppercase">Flood Probability</div>
              <div className="text-2xl font-black text-cyan-200 font-display mt-0.5">
                {selectedZone.floodProbabilityPct}%
              </div>
              <div className="text-[10px] text-cyan-400 font-mono">SWE Surrogates</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-[11px] text-slate-300 font-medium uppercase">Affected Population</div>
              <div className="text-2xl font-black text-white font-display mt-0.5">
                {selectedZone.affectedPopulation.toLocaleString()}
              </div>
              <div className="text-[10px] text-slate-400">Residents in perimeter</div>
            </div>
          </div>

          {/* Simulated Water Level Depth Cross-Section Graphic */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-850 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-white flex items-center gap-1.5">
                <Waves className="w-4 h-4 text-cyan-400" />
                Cross-Sectional Water Depth Elevation Profile
              </span>
              <span className="font-mono text-cyan-400">
                Peak: {(selectedZone.predictedPeakDepthCm / 100).toFixed(2)} meters
              </span>
            </div>

            <div className="relative h-28 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 flex items-end">
              {/* Ground road level */}
              <div className="absolute inset-x-0 bottom-0 h-4 bg-slate-800 border-t border-slate-700 z-10 flex items-center justify-center text-[10px] font-mono text-slate-400">
                STREET LEVEL (0 cm)
              </div>

              {/* Water depth layer */}
              <div 
                className="w-full bg-gradient-to-t from-cyan-800 via-blue-600 to-sky-400/80 transition-all duration-700 flex items-center justify-center text-xs font-bold text-white shadow-inner relative"
                style={{ height: `${Math.min(90, Math.max(20, (selectedZone.waterDepthCm / 160) * 100))}%` }}
              >
                <div className="absolute top-1 text-center font-mono text-[11px] text-cyan-100 bg-slate-950/60 px-2 py-0.5 rounded border border-cyan-500/40">
                  SURFACE FLOOD DEPTH: {selectedZone.waterDepthCm} cm
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>Drainage Outflow Capacity: <strong className="text-amber-400">{selectedZone.drainageCapacityPct}%</strong></span>
              <span>Backwater Tide Gate: <strong className="text-cyan-400">Closed (High Tide)</strong></span>
            </div>
          </div>

          {/* Critical Infrastructure at Risk */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-400" />
              Critical Infrastructure & Lifeline Assets at Risk
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              {selectedZone.criticalInfrastructure.map((asset, idx) => (
                <div key={idx} className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                  <span className="truncate">{asset}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
