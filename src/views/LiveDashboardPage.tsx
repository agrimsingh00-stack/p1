import React, { useState } from 'react';
import {
  CloudRain,
  Droplets,
  Thermometer,
  Wind,
  Gauge,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Compass,
  MapPin,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import {
  DISTRICTS,
  WEATHER_STATIONS,
  HOURLY_FORECAST_SAMPLE,
  DAILY_FORECAST_SAMPLE,
  getRiskColorClass
} from '../data/mockWeatherDataset';
import { WeatherStation, RiskLevel } from '../types';

interface Props {
  selectedDistrictName: string;
  onSelectDistrict: (districtName: string) => void;
  onSelectStation: (station: WeatherStation) => void;
  onNavigateToMap: () => void;
}

export const LiveDashboardPage: React.FC<Props> = ({
  selectedDistrictName,
  onSelectDistrict,
  onSelectStation,
  onNavigateToMap
}) => {
  const [activeChartTab, setActiveChartTab] = useState<'hourly' | 'daily' | 'trends'>('hourly');
  const [stationSearch, setStationSearch] = useState('');
  const [selectedStationType, setSelectedStationType] = useState<string>('all');

  const district = DISTRICTS.find(d => d.name === selectedDistrictName) || DISTRICTS[0];
  const districtStations = WEATHER_STATIONS.filter(s => 
    s.district.toLowerCase() === district.name.toLowerCase() ||
    selectedDistrictName === 'All Districts'
  );

  const filteredStations = districtStations.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(stationSearch.toLowerCase()) ||
                          s.code.toLowerCase().includes(stationSearch.toLowerCase());
    const matchesType = selectedStationType === 'all' || s.stationType.includes(selectedStationType);
    return matchesSearch && matchesType;
  });

  const riskColors = getRiskColorClass(district.riskLevel);
  const avgTemp = 25.2;
  const avgHumidity = 92;
  const avgWind = 38;
  const avgPressure = 995.4;

  // Max value calculation for clean SVG chart scaling
  const maxHourlyRain = Math.max(...HOURLY_FORECAST_SAMPLE.map(h => h.rainfallMm), 10);
  const maxDailyRain = Math.max(...DAILY_FORECAST_SAMPLE.map(d => d.maxRainfallMm), 50);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner with Risk Level Badge & Quick Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
              REAL-TIME HYDROMETEOROLOGICAL SURVEILLANCE
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400">Live 60-second Refresh</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
            {district.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {district.region} • {district.stationsCount} Online Automated Weather Stations & River Radar Gauges
          </p>
        </div>

        {/* Risk Level Badge */}
        <div className="flex flex-wrap items-center gap-3">
          <div className={`p-4 rounded-xl border flex items-center gap-3 ${riskColors.bg} ${riskColors.border} ${riskColors.badge} shadow-lg`}>
            <div className={`w-3.5 h-3.5 rounded-full ${riskColors.dot} animate-ping`} />
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-80">
                CURRENT FLOOD RISK LEVEL
              </div>
              <div className="text-lg font-black tracking-tight uppercase flex items-center gap-1.5">
                {district.riskLevel === 'severe' && '🔴 SEVERE RISK'}
                {district.riskLevel === 'high' && '🟠 HIGH RISK'}
                {district.riskLevel === 'moderate' && '🟡 MODERATE RISK'}
                {district.riskLevel === 'low' && '🟢 LOW RISK'}
              </div>
            </div>
          </div>

          <button
            onClick={onNavigateToMap}
            className="px-4 py-3 rounded-xl bg-cyan-900/50 hover:bg-cyan-800 border border-cyan-700/60 text-cyan-200 text-xs font-bold transition flex items-center gap-2 shadow-md"
          >
            <span>View Radar GIS</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 7 Core Telemetry Cards (Current Rainfall, 24h Rainfall, Temp, Humidity, Wind, Pressure, Flood Risk) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
        {/* 1. Current Rainfall */}
        <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/60 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-cyan-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Current Rainfall</span>
            <Droplets className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-cyan-100 font-display">
              {district.currentAvgRainfallMmHr}
            </div>
            <span className="text-[11px] text-cyan-400 font-mono">mm / hour</span>
          </div>
          <div className="text-[10px] text-cyan-300/80 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-cyan-400" />
            <span>Heavy Rate</span>
          </div>
        </div>

        {/* 2. Rainfall in Last 24 Hours */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">24h Total</span>
            <Clock className="w-4 h-4 text-slate-400" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {district.accumulated24hMm}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">mm accumulated</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Forecast: <strong className="text-amber-400">+{district.forecast24hMm} mm</strong>
          </div>
        </div>

        {/* 3. Temperature */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-amber-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Temperature</span>
            <Thermometer className="w-4 h-4" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {avgTemp}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">°C (2m Ambient)</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Dew Point: <span className="font-mono text-cyan-300">23.8°C</span>
          </div>
        </div>

        {/* 4. Humidity */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-blue-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Humidity</span>
            <Droplets className="w-4 h-4 text-blue-400" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {avgHumidity}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">% Relative (RH)</span>
          </div>
          <div className="text-[10px] text-slate-400">
            Near Saturation
          </div>
        </div>

        {/* 5. Wind Speed */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-teal-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Wind Speed</span>
            <Wind className="w-4 h-4 text-teal-400" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {avgWind}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">km/h (Gusts: 58)</span>
          </div>
          <div className="text-[10px] text-teal-400 font-mono">
            Vector: ENE (65°)
          </div>
        </div>

        {/* 6. Atmospheric Pressure */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between text-purple-400 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider">Barometer</span>
            <Gauge className="w-4 h-4 text-purple-400" />
          </div>
          <div className="my-2">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-display">
              {avgPressure}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">hPa (MSL)</span>
          </div>
          <div className="text-[10px] text-purple-300 font-medium">
            Depression Trough
          </div>
        </div>

        {/* 7. Flood Risk Level Indicator */}
        <div className={`p-4 rounded-xl border flex flex-col justify-between shadow-sm ${riskColors.bg} ${riskColors.border}`}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-300">Flood Risk</span>
            <AlertTriangle className="w-4 h-4 text-rose-400 animate-pulse" />
          </div>
          <div className="my-2">
            <div className="text-2xl font-black font-display uppercase tracking-tight text-white">
              {district.riskLevel}
            </div>
            <span className="text-[11px] text-rose-300 font-mono">{district.waterloggingHotspots} Inundation Nodes</span>
          </div>
          <div className="text-[10px] text-slate-300">
            Pop. at risk: {district.affectedPopulationEstimate.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Interactive Charts Section (Hourly, Daily, and Parameter Trends) */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        {/* Chart Header & Tab Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-400" />
              <span>Hydrometeorological Forecast & Telemetry Curves</span>
            </h2>
            <p className="text-xs text-slate-400">
              Assimilated from Doppler Radar Nowcasting, WRF Physics & AWS Station Time-series
            </p>
          </div>

          <div className="flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveChartTab('hourly')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeChartTab === 'hourly'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Hourly Rainfall (Next 12h)
            </button>
            <button
              onClick={() => setActiveChartTab('daily')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeChartTab === 'daily'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Daily Forecast (5 Days)
            </button>
            <button
              onClick={() => setActiveChartTab('trends')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeChartTab === 'trends'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Temp / Wind / Pressure Trends
            </button>
          </div>
        </div>

        {/* Render Chart Based on Active Tab */}
        {activeChartTab === 'hourly' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-cyan-500" />
                Hourly Rain Intensity (mm/h)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-purple-500" />
                Cumulative Intake (mm)
              </span>
              <span className="text-cyan-400">Peak Forecast: 58.0 mm/hr at 14:00</span>
            </div>

            {/* Custom SVG Bar & Curve Chart */}
            <div className="relative h-64 w-full bg-slate-950 rounded-xl p-4 border border-slate-850 flex items-end justify-between gap-2 overflow-x-auto">
              {HOURLY_FORECAST_SAMPLE.map((hour, idx) => {
                const heightPercent = (hour.rainfallMm / maxHourlyRain) * 100;
                const isPeak = hour.rainfallMm > 45;
                return (
                  <div key={idx} className="flex-1 min-w-[50px] flex flex-col items-center gap-2 h-full justify-end group">
                    <div className="text-[10px] font-mono font-bold text-cyan-300 opacity-0 group-hover:opacity-100 transition">
                      {hour.rainfallMm}mm
                    </div>

                    <div className="w-full relative flex items-end justify-center h-44 bg-slate-900/60 rounded-t-lg overflow-hidden">
                      {/* Cumulative backdrop */}
                      <div 
                        className="w-full bg-gradient-to-t from-cyan-600 to-blue-500 rounded-t-md transition-all duration-500 group-hover:brightness-125"
                        style={{ height: `${Math.max(8, heightPercent)}%` }}
                      />
                      {isPeak && (
                        <div className="absolute top-1 left-0 right-0 text-center text-[9px] font-bold text-rose-300 uppercase tracking-tighter">
                          PEAK
                        </div>
                      )}
                    </div>

                    <div className="text-[11px] font-mono text-slate-400 text-center">
                      {hour.time}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">AI Confidence:</span>
                <span className="font-bold font-mono text-cyan-400">92.8% Average</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">12-Hour Cumulative:</span>
                <span className="font-bold font-mono text-white">270.7 mm</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Flood Inflow Danger:</span>
                <span className="font-bold text-rose-400">HIGH RUNOFF (13:00 - 17:00)</span>
              </div>
            </div>
          </div>
        )}

        {activeChartTab === 'daily' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {DAILY_FORECAST_SAMPLE.map((day, idx) => {
                const dayRisk = getRiskColorClass(day.floodRisk);
                return (
                  <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="font-bold text-white">{day.day}</span>
                        <span className="font-mono">{day.date}</span>
                      </div>
                      <div className="text-xs text-cyan-400 font-medium mt-1">{day.condition}</div>
                    </div>

                    <div className="py-2 border-y border-slate-850 space-y-1">
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="text-slate-400">Expected:</span>
                        <span className="font-bold font-display text-white text-base">{day.expectedRainfallMm} mm</span>
                      </div>
                      <div className="flex items-baseline justify-between text-[11px] text-slate-500">
                        <span>Max Peak:</span>
                        <span className="font-mono text-amber-400">{day.maxRainfallMm} mm</span>
                      </div>
                      <div className="flex items-baseline justify-between text-[11px] text-slate-400">
                        <span>Temp:</span>
                        <span>{day.tempMaxC}° / {day.tempMinC}°C</span>
                      </div>
                    </div>

                    <div className={`px-2.5 py-1 rounded text-center text-[10px] font-bold uppercase border ${dayRisk.badge}`}>
                      {day.floodRisk.toUpperCase()} RISK
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeChartTab === 'trends' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Temperature Trend */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Thermometer className="w-4 h-4" />
                  Temperature Trend (24h)
                </span>
                <span className="font-mono text-slate-400">23°C – 28°C</span>
              </div>
              <div className="h-32 flex items-end gap-1.5 pt-4">
                {[27, 26, 25, 24, 24, 25, 26, 28, 27, 26, 25, 24].map((t, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                    <div 
                      className="w-full bg-gradient-to-t from-amber-600 to-yellow-400 rounded-t"
                      style={{ height: `${(t / 32) * 100}%` }}
                    />
                    <span className="text-[9px] text-slate-500 font-mono">{i * 2}h</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Wind Speed Trend */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-teal-400 flex items-center gap-1">
                  <Wind className="w-4 h-4" />
                  Wind Velocity & Gusts
                </span>
                <span className="font-mono text-slate-400">22 – 58 km/h</span>
              </div>
              <div className="h-32 flex items-end gap-1.5 pt-4">
                {[18, 22, 35, 42, 48, 54, 45, 38, 30, 25, 20, 18].map((w, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                    <div 
                      className="w-full bg-gradient-to-t from-teal-700 to-teal-400 rounded-t"
                      style={{ height: `${(w / 60) * 100}%` }}
                    />
                    <span className="text-[9px] text-slate-500 font-mono">{i * 2}h</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pressure Trend */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-purple-400 flex items-center gap-1">
                  <Gauge className="w-4 h-4" />
                  Atmospheric Pressure (hPa)
                </span>
                <span className="font-mono text-slate-400">992 – 1002 hPa</span>
              </div>
              <div className="h-32 flex items-end gap-1.5 pt-4">
                {[1002, 1000, 997, 995, 993, 992, 994, 996, 998, 999, 1001, 1002].map((p, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                    <div 
                      className="w-full bg-gradient-to-t from-purple-800 to-purple-500 rounded-t"
                      style={{ height: `${((p - 985) / 20) * 100}%` }}
                    />
                    <span className="text-[9px] text-slate-500 font-mono">{i * 2}h</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Ground Station Telemetry Grid */}
      <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-400" />
              <span>Weather Observation Stations & Hydrometric Gauges</span>
            </h2>
            <p className="text-xs text-slate-400">
              Click any station to view full real-time telemetry, stage hydrographs, and sensor diagnostics
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={stationSearch}
                onChange={(e) => setStationSearch(e.target.value)}
                placeholder="Search station or code..."
                className="pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500 w-44"
              />
            </div>

            <select
              value={selectedStationType}
              onChange={(e) => setSelectedStationType(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500"
            >
              <option value="all">All Sensor Types</option>
              <option value="Doppler">Doppler Radar</option>
              <option value="AWS">Automated Weather (AWS)</option>
              <option value="River">River Stage Gauges</option>
              <option value="Hydrometric">Hydrometric Telemetry</option>
            </select>
          </div>
        </div>

        {/* Stations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStations.map((station) => {
            const stRisk = getRiskColorClass(station.floodRisk);
            const isDanger = station.waterLevelM >= station.dangerWaterLevelM;
            return (
              <div
                key={station.id}
                onClick={() => onSelectStation(station)}
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-cyan-600/70 transition cursor-pointer group shadow-sm hover:shadow-cyan-950/30 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                      {station.code}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${stRisk.badge}`}>
                      {station.floodRisk.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-white group-hover:text-cyan-300 transition">
                    {station.name}
                  </h3>
                  <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {station.district} • Elev {station.elevationM}m
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 py-2 border-y border-slate-850 text-center">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Rain Rate</span>
                    <span className="font-bold text-cyan-400 font-mono text-xs">{station.currentRainfallMmHr} mm/h</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">24h Total</span>
                    <span className="font-bold text-white font-mono text-xs">{station.rainfall24hMm} mm</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Water Stage</span>
                    <span className={`font-bold font-mono text-xs ${isDanger ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {station.waterLevelM}m
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Updated: {station.lastUpdated}</span>
                  <span className="text-cyan-400 font-semibold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                    Inspect <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
