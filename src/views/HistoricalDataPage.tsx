import React, { useState } from 'react';
import {
  History,
  Download,
  Calendar,
  CloudRain,
  Waves,
  Users,
  Building,
  ArrowUpRight,
  Filter,
  Search,
  FileText,
  Sparkles,
  MapPin
} from 'lucide-react';
import { HISTORICAL_EVENTS } from '../data/mockWeatherDataset';
import { HistoricalEvent } from '../types';

interface Props {
  onOpenReport: () => void;
}

export const HistoricalDataPage: React.FC<Props> = ({ onOpenReport }) => {
  const [selectedEvent, setSelectedEvent] = useState<HistoricalEvent>(HISTORICAL_EVENTS[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = HISTORICAL_EVENTS.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.meteorologicalCause.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.date.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 shadow-2xl">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-400">
              <History className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              HISTORICAL RAINFALL & FLOOD DISASTER ARCHIVE
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            Historical Precipitation & Inundation Analysis
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Long-term hydrometeorological event benchmarking, extreme precipitation return periods, and comprehensive disaster post-incident situation reports.
          </p>
        </div>

        <button
          onClick={onOpenReport}
          className="px-5 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-950/60 transition flex items-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Historical Climate Dataset</span>
        </button>
      </div>

      {/* Historical Events List & Deep-Dive View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Event Cards */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Major Historical Storm Events ({filteredEvents.length})
            </h2>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2" />
              <input
                type="text"
                placeholder="Search event or year..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500 w-36"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredEvents.map((event) => {
              const isSelected = selectedEvent.id === event.id;
              return (
                <div
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className={`p-4 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between space-y-2.5 ${
                    isSelected
                      ? 'bg-slate-900 border-cyan-500 shadow-lg ring-1 ring-cyan-500/50'
                      : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-cyan-300">
                      {event.date.split(',')[1] || event.date}
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-400">
                      {event.peakRainfall24hMm} mm Peak
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-sm text-white">{event.name}</h3>
                    <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {event.affectedDistricts[0]}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-850">
                    <span>Duration: {event.durationDays} Days</span>
                    <span className="text-emerald-400 font-semibold font-mono">{event.aiForecastAccuracyRetrospective}% Retrospective</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Event SITREP & Analytics */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-slate-800 pb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800">
                  {selectedEvent.date}
                </span>
                <span className="text-xs font-mono text-purple-400 font-bold">
                  Duration: {selectedEvent.durationDays} Days
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white tracking-tight">{selectedEvent.name}</h2>
              <p className="text-xs text-slate-400 mt-0.5">Affected Districts: {selectedEvent.affectedDistricts.join(' • ')}</p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850">
                <div className="text-[10px] text-slate-400 uppercase font-mono">Peak 24h Rainfall</div>
                <div className="text-xl font-bold text-cyan-300 font-display mt-0.5">
                  {selectedEvent.peakRainfall24hMm} mm
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850">
                <div className="text-[10px] text-slate-400 uppercase font-mono">Total Cumulative</div>
                <div className="text-xl font-bold text-white font-display mt-0.5">
                  {selectedEvent.totalAccumulationMm} mm
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850">
                <div className="text-[10px] text-slate-400 uppercase font-mono">Max Water Depth</div>
                <div className="text-xl font-bold text-rose-300 font-display mt-0.5">
                  {selectedEvent.maxInundationDepthM} meters
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-850">
                <div className="text-[10px] text-slate-400 uppercase font-mono">Economic Impact</div>
                <div className="text-base font-bold text-emerald-300 font-display mt-0.5">
                  {selectedEvent.economicImpactEst}
                </div>
              </div>
            </div>

            {/* Synoptic Pattern & Meteorological Cause */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-850 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Meteorological Synopsis & Climatological Driver
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Cause:</strong> {selectedEvent.meteorologicalCause}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Synoptic Mechanism:</strong> {selectedEvent.synopticPattern}
              </p>
            </div>

            {/* AI Retrospective Validation */}
            <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <div>
                  <div className="text-xs font-bold text-white">AI Hindcast Re-analysis Accuracy</div>
                  <div className="text-[11px] text-slate-400">Spatiotemporal verification against ground radar records</div>
                </div>
              </div>
              <span className="text-lg font-black font-display text-cyan-300">
                {selectedEvent.aiForecastAccuracyRetrospective}%
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">Official Hydrometeorological Historical Registry</span>
            <button
              onClick={onOpenReport}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-xl transition flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download Full Event SITREP PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
