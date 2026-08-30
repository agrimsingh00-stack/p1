import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Layers,
  MapPin,
  Maximize2,
  Minimize2,
  RefreshCw,
  Eye,
  EyeOff,
  Radio,
  Satellite,
  Waves,
  AlertTriangle,
  Play,
  Pause,
  Info,
  ChevronRight,
  Droplets
} from 'lucide-react';
import {
  WEATHER_STATIONS,
  INUNDATION_ZONES,
  DISTRICTS,
  getRiskColorClass
} from '../data/mockWeatherDataset';
import { WeatherStation, InundationZone } from '../types';

interface Props {
  onSelectStation: (station: WeatherStation) => void;
  selectedDistrictName: string;
}

export const WeatherMapPage: React.FC<Props> = ({ onSelectStation, selectedDistrictName }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const layerGroupsRef = useRef<{ [key: string]: L.LayerGroup }>({});

  const [selectedLocation, setSelectedLocation] = useState<WeatherStation | null>(WEATHER_STATIONS[0]);
  const [selectedZone, setSelectedZone] = useState<InundationZone | null>(null);
  const [activeLayers, setActiveLayers] = useState({
    satellite: true,
    radar: true,
    rainfall: true,
    floodZones: true,
    stations: true,
    riskHotspots: true
  });

  const [isPlayingRadar, setIsPlayingRadar] = useState(true);
  const [radarFrame, setRadarFrame] = useState(3);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Radar animation loop simulation
  useEffect(() => {
    let interval: any;
    if (isPlayingRadar) {
      interval = setInterval(() => {
        setRadarFrame((prev) => (prev >= 5 ? 0 : prev + 1));
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isPlayingRadar]);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const map = L.map(mapContainerRef.current, {
      center: [13.0827, 80.2707],
      zoom: 11,
      zoomControl: false,
      attributionControl: false
    });

    // Dark sleek high-tech map tiles (CartoDB Dark Matter)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      subdomains: 'abcd',
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Initialize Layer Groups
    const stationsLayer = L.layerGroup();
    const floodLayer = L.layerGroup();
    const radarLayer = L.layerGroup();
    const riskLayer = L.layerGroup();

    layerGroupsRef.current = {
      stations: stationsLayer,
      floodZones: floodLayer,
      radar: radarLayer,
      riskHotspots: riskLayer
    };

    // Render Weather Station Pins
    WEATHER_STATIONS.forEach((st) => {
      const isSevere = st.floodRisk === 'severe';
      const isHigh = st.floodRisk === 'high';
      const color = isSevere ? '#ef4444' : isHigh ? '#f97316' : '#06b6d4';

      const customIcon = L.divIcon({
        className: 'custom-station-pin',
        html: `
          <div class="relative flex items-center justify-center cursor-pointer group">
            <div class="absolute -inset-2 rounded-full animate-ping opacity-60" style="background-color: ${color}; animation-duration: ${isSevere ? '1.2s' : '2.5s'}"></div>
            <div class="relative w-8 h-8 rounded-full border-2 border-white flex items-center justify-center shadow-lg font-bold text-[10px] text-white" style="background-color: ${color}">
              ${st.currentRainfallMmHr > 40 ? '🌧️' : '📡'}
            </div>
            <div class="absolute -bottom-5 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-900/90 text-white border border-slate-700 shadow pointer-events-none">
              ${st.currentRainfallMmHr} mm/h
            </div>
          </div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([st.lat, st.lng], { icon: customIcon });
      marker.on('click', () => {
        setSelectedLocation(st);
        setSelectedZone(null);
      });
      stationsLayer.addLayer(marker);
    });

    // Render Inundation Flood Hazard Polygons
    INUNDATION_ZONES.forEach((zone) => {
      const isSevere = zone.riskLevel === 'severe';
      const fillColor = isSevere ? '#ef4444' : zone.riskLevel === 'high' ? '#f97316' : '#eab308';

      const circle = L.circle([zone.lat, zone.lng], {
        radius: isSevere ? 3800 : 2500,
        color: fillColor,
        fillColor: fillColor,
        fillOpacity: 0.35,
        weight: 2,
        dashArray: isSevere ? '6, 6' : undefined
      });

      circle.on('click', () => {
        setSelectedZone(zone);
        setSelectedLocation(null);
      });

      floodLayer.addLayer(circle);
    });

    // Radar Reflectivity Concentric Isochrones
    const radarCenter = [13.0827, 80.2707];
    const radarCircle1 = L.circle(radarCenter as [number, number], {
      radius: 12000,
      color: '#38bdf8',
      fillColor: '#0284c7',
      fillOpacity: 0.15,
      weight: 1
    });
    const radarCircle2 = L.circle(radarCenter as [number, number], {
      radius: 24000,
      color: '#0ea5e9',
      fillColor: '#0369a1',
      fillOpacity: 0.08,
      weight: 1,
      dashArray: '4, 4'
    });
    radarLayer.addLayer(radarCircle1);
    radarLayer.addLayer(radarCircle2);

    // Add initial layers
    stationsLayer.addTo(map);
    floodLayer.addTo(map);
    radarLayer.addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  // Update visible layers when toggled
  const toggleLayer = (key: keyof typeof activeLayers) => {
    const nextState = !activeLayers[key];
    setActiveLayers(prev => ({ ...prev, [key]: nextState }));

    const map = mapInstanceRef.current;
    if (!map) return;

    if (key === 'stations' && layerGroupsRef.current.stations) {
      if (nextState) map.addLayer(layerGroupsRef.current.stations);
      else map.removeLayer(layerGroupsRef.current.stations);
    }
    if (key === 'floodZones' && layerGroupsRef.current.floodZones) {
      if (nextState) map.addLayer(layerGroupsRef.current.floodZones);
      else map.removeLayer(layerGroupsRef.current.floodZones);
    }
    if (key === 'radar' && layerGroupsRef.current.radar) {
      if (nextState) map.addLayer(layerGroupsRef.current.radar);
      else map.removeLayer(layerGroupsRef.current.radar);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 max-w-none' : ''}`}>
      {/* Top Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <h1 className="text-xl font-bold text-white font-display">
              Interactive Multi-Layer Weather & Inundation Map
            </h1>
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 rounded">
              GIS 500m GRID
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Doppler radar volumetric reflectivity, satellite infrared cloud tops, ground AWS telemetry, and predicted flood inundation depths.
          </p>
        </div>

        {/* Radar Animation Timeline Player */}
        <div className="flex items-center gap-3 bg-slate-950 p-1.5 rounded-xl border border-slate-800 self-start sm:self-center">
          <button
            onClick={() => setIsPlayingRadar(!isPlayingRadar)}
            className="p-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white transition"
            title={isPlayingRadar ? 'Pause Radar Loop' : 'Play Radar Loop'}
          >
            {isPlayingRadar ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <div className="flex items-center gap-1 font-mono text-[11px] text-slate-300">
            <span className="text-slate-500">T-{(5 - radarFrame) * 15}m:</span>
            <span className="font-bold text-cyan-300">
              Frame {radarFrame + 1}/6 (Doppler dBZ)
            </span>
          </div>

          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen Map'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Main Map Container + Sidebar Flyout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[650px]">
        {/* Large Map View (3 Columns) */}
        <div className="lg:col-span-3 relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
          <div ref={mapContainerRef} className="w-full h-full" />

          {/* Floating Layer Controls Over Map */}
          <div className="absolute top-4 left-4 z-[400] bg-slate-900/90 border border-slate-700/80 backdrop-blur-md p-3 rounded-xl shadow-2xl space-y-2 text-xs w-56">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1.5">
              <span className="flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                Active Map Layers
              </span>
            </div>

            <div className="space-y-1.5">
              <button
                onClick={() => toggleLayer('radar')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs transition flex items-center justify-between ${
                  activeLayers.radar ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-700 font-semibold' : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Weather Radar (dBZ)</span>
                </div>
                {activeLayers.radar ? <Eye className="w-3 h-3 text-cyan-400" /> : <EyeOff className="w-3 h-3 text-slate-500" />}
              </button>

              <button
                onClick={() => toggleLayer('floodZones')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs transition flex items-center justify-between ${
                  activeLayers.floodZones ? 'bg-rose-950/80 text-rose-300 border border-rose-700 font-semibold' : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Waves className="w-3.5 h-3.5 text-rose-400" />
                  <span>Inundation Hazard Zones</span>
                </div>
                {activeLayers.floodZones ? <Eye className="w-3 h-3 text-rose-400" /> : <EyeOff className="w-3 h-3 text-slate-500" />}
              </button>

              <button
                onClick={() => toggleLayer('stations')}
                className={`w-full px-2.5 py-1.5 rounded-lg text-left text-xs transition flex items-center justify-between ${
                  activeLayers.stations ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-700 font-semibold' : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Weather Station Pins</span>
                </div>
                {activeLayers.stations ? <Eye className="w-3 h-3 text-emerald-400" /> : <EyeOff className="w-3 h-3 text-slate-500" />}
              </button>
            </div>
          </div>

          {/* Rainfall Intensity Color Scale Legend (Strict user prompt colors) */}
          <div className="absolute bottom-4 left-4 z-[400] bg-slate-900/90 border border-slate-700/80 backdrop-blur-md p-3 rounded-xl shadow-2xl text-[11px] text-slate-300 space-y-1.5 max-w-xs">
            <div className="font-bold text-white uppercase tracking-wider text-[10px] flex items-center gap-1">
              <Droplets className="w-3 h-3 text-cyan-400" />
              <span>Rainfall Intensity Scale</span>
            </div>
            <div className="grid grid-cols-5 gap-1 pt-1 text-center font-mono text-[9px]">
              <div className="space-y-0.5">
                <div className="h-3 rounded-sm bg-sky-300" />
                <span className="text-slate-400">&lt;15</span>
              </div>
              <div className="space-y-0.5">
                <div className="h-3 rounded-sm bg-blue-600" />
                <span className="text-slate-400">15-35</span>
              </div>
              <div className="space-y-0.5">
                <div className="h-3 rounded-sm bg-orange-500" />
                <span className="text-slate-400">35-65</span>
              </div>
              <div className="space-y-0.5">
                <div className="h-3 rounded-sm bg-red-600" />
                <span className="text-slate-400">65-100</span>
              </div>
              <div className="space-y-0.5">
                <div className="h-3 rounded-sm bg-rose-950 border border-rose-500" />
                <span className="text-rose-400 font-bold">&gt;100 mm/h</span>
              </div>
            </div>
            <div className="text-[9px] text-slate-400 flex justify-between pt-0.5">
              <span>Light</span>
              <span>Moderate</span>
              <span>Heavy</span>
              <span>Extreme</span>
              <span>Severe</span>
            </div>
          </div>
        </div>

        {/* Selected Location / Station / Flood Zone Inspector Panel (1 Column) */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl flex flex-col justify-between overflow-y-auto space-y-4">
          {selectedLocation ? (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-cyan-950 text-cyan-300 border border-cyan-800">
                    {selectedLocation.code}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getRiskColorClass(selectedLocation.floodRisk).badge}`}>
                    {selectedLocation.alertStatus.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-bold text-base text-white tracking-tight">{selectedLocation.name}</h3>
                <p className="text-xs text-slate-400">{selectedLocation.district}</p>
              </div>

              {/* Station Parameters */}
              <div className="space-y-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Current Rainfall:</span>
                  <span className="font-bold font-mono text-cyan-300 text-sm">{selectedLocation.currentRainfallMmHr} mm/hr</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">24h Cumulative:</span>
                  <span className="font-bold font-mono text-white text-sm">{selectedLocation.rainfall24hMm} mm</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">6h Forecast Intake:</span>
                  <span className="font-bold font-mono text-amber-300 text-sm">{selectedLocation.rainfallForecast6hMm} mm</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Water Stage Level:</span>
                  <span className={`font-bold font-mono text-sm ${
                    selectedLocation.waterLevelM >= selectedLocation.dangerWaterLevelM ? 'text-rose-400' : 'text-emerald-400'
                  }`}>
                    {selectedLocation.waterLevelM}m / {selectedLocation.dangerWaterLevelM}m (Danger)
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Flood Risk Category:</span>
                  <span className="font-bold uppercase text-rose-400">{selectedLocation.floodRisk}</span>
                </div>
              </div>

              <button
                onClick={() => onSelectStation(selectedLocation)}
                className="w-full py-2.5 px-3 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl transition shadow-lg shadow-cyan-950/50 flex items-center justify-center gap-1.5"
              >
                <span>Open Full Telemetry Analytics</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : selectedZone ? (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-rose-950 text-rose-300 border border-rose-800">
                    {selectedZone.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-950 text-rose-300 border border-rose-700">
                    {selectedZone.riskLevel.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-bold text-base text-white tracking-tight">{selectedZone.name}</h3>
                <p className="text-xs text-slate-400">{selectedZone.type}</p>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-rose-950/40 border border-rose-800/60 flex items-center justify-between">
                  <span className="text-slate-300">Current Water Depth:</span>
                  <span className="font-bold font-mono text-rose-300 text-base">{selectedZone.waterDepthCm} cm</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Projected Peak Depth:</span>
                  <span className="font-bold font-mono text-amber-300">{selectedZone.predictedPeakDepthCm} cm</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Flood Probability:</span>
                  <span className="font-bold font-mono text-cyan-300">{selectedZone.floodProbabilityPct}%</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850 flex items-center justify-between">
                  <span className="text-slate-400">Pop. Threatened:</span>
                  <span className="font-bold text-white">{selectedZone.affectedPopulation.toLocaleString()}</span>
                </div>

                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-850">
                  <span className="text-slate-400 block mb-1">Critical Assets:</span>
                  <ul className="text-[11px] text-slate-300 space-y-0.5 list-disc list-inside">
                    {selectedZone.criticalInfrastructure.map((inf, i) => (
                      <li key={i}>{inf}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-2 p-4">
              <MapPin className="w-8 h-8 text-slate-600" />
              <p className="text-xs">Click any weather station marker or flood polygon on the map to inspect live parameters.</p>
            </div>
          )}

          <div className="text-[11px] text-slate-500 border-t border-slate-800 pt-3">
            Satellite Ingest: INSAT-3DR TIR • Radar Calibration: Pol-Z / KDP
          </div>
        </div>
      </div>
    </div>
  );
};
