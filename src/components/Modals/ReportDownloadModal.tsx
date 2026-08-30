import React, { useState } from 'react';
import { X, Download, FileText, Printer, Check, Table, CloudRain, AlertTriangle, ShieldCheck } from 'lucide-react';
import { DISTRICTS, WEATHER_STATIONS, INUNDATION_ZONES, EARLY_WARNING_ALERTS } from '../../data/mockWeatherDataset';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  selectedDistrictName: string;
}

export const ReportDownloadModal: React.FC<Props> = ({
  isOpen,
  onClose,
  selectedDistrictName
}) => {
  const [downloadFormat, setDownloadFormat] = useState<'bulletin' | 'csv' | 'summary'>('bulletin');
  const [isExporting, setIsExporting] = useState(false);
  const [exportComplete, setExportComplete] = useState(false);

  if (!isOpen) return null;

  const currentDistrict = DISTRICTS.find(d => d.name === selectedDistrictName) || DISTRICTS[0];
  const activeAlerts = EARLY_WARNING_ALERTS;
  const highRiskZones = INUNDATION_ZONES.filter(z => z.riskLevel === 'severe' || z.riskLevel === 'high');

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadCsv = () => {
    setIsExporting(true);
    setTimeout(() => {
      const csvHeader = 'StationID,StationName,District,RainfallRate_mm_hr,Accumulated24h_mm,Temperature_C,Humidity_pct,WindSpeed_kmh,Pressure_hpa,WaterLevel_m,DangerMark_m,FloodRisk\n';
      const csvRows = WEATHER_STATIONS.map(st => 
        `"${st.id}","${st.name}","${st.district}",${st.currentRainfallMmHr},${st.rainfall24hMm},${st.temperatureC},${st.humidityPct},${st.windSpeedKmh},${st.pressureHpa},${st.waterLevelM},${st.dangerWaterLevelM},"${st.floodRisk}"`
      ).join('\n');
      
      const blob = new Blob([csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `Weather_Early_Warning_Dataset_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 2500);
    }, 600);
  };

  const handleDownloadBulletin = () => {
    setIsExporting(true);
    setTimeout(() => {
      const content = `================================================================================
NATIONAL DISASTER EARLY WARNING & METEOROLOGICAL INTELLIGENCE AUTHORITY
INTEGRATED HEAVY RAINFALL & INUNDATION SITUATION REPORT (SITREP)
================================================================================
Generated: ${new Date().toLocaleString()}
Classification: OFFICIAL ADVISORY BULLETIN / IMMEDIATE ATTENTION
Focus District: ${currentDistrict.name} (${currentDistrict.region})

1. SYNOPTIC SUMMARY & 24-HOUR FORECAST:
- Current District Avg Rainfall: ${currentDistrict.currentAvgRainfallMmHr} mm/hr
- 24-Hour Accumulated Rainfall: ${currentDistrict.accumulated24hMm} mm
- Forecasted 24-Hour Inflow: ${currentDistrict.forecast24hMm} mm
- Assessed Flood Threat Level: ${currentDistrict.riskLevel.toUpperCase()}
- Reservoir Capacity Stored: ${currentDistrict.waterReservoirPct}%

2. ACTIVE METEOROLOGICAL RED/ORANGE ALERTS:
${activeAlerts.map(a => `* [${a.severity.toUpperCase()}] ${a.title}\n  Expected: ${a.expectedRainfall}\n  Valid: ${a.validUntil}\n  Actions: ${a.recommendedActions.join('; ')}`).join('\n\n')}

3. CRITICAL INUNDATION & WATERLOGGING ZONES:
${highRiskZones.map(z => `* Zone: ${z.name}\n  Current Water Depth: ${z.waterDepthCm} cm (Peak Projected: ${z.predictedPeakDepthCm} cm at ${z.peakDepthTime})\n  Estimated Population at Risk: ${z.affectedPopulation.toLocaleString()}\n  Critical Infrastructure Threatened: ${z.criticalInfrastructure.join(', ')}\n  Evacuation Status: ${z.evacuationStatus}`).join('\n\n')}

4. EMERGENCY MITIGATION ACTION:
- Maintain full activation of State & District Emergency Operations Centers.
- Keep 24x7 swift-water boat rescue teams on 10-minute standby.
- Dewatering pumps to operate continuously at major arterial tunnels.

Emergency Control Room: 1070 / 1077 / 112
================================================================================`;

      const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `SITREP_Heavy_Rainfall_Early_Warning_${new Date().toISOString().slice(0, 10)}.txt`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setIsExporting(false);
      setExportComplete(true);
      setTimeout(() => setExportComplete(false), 2500);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-700/60 text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Official Weather & Flood Intelligence Bulletin</h2>
              <p className="text-xs text-slate-400">Download printable situation reports and raw hydrometeorological sensor datasets</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Format selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => setDownloadFormat('bulletin')}
              className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                downloadFormat === 'bulletin'
                  ? 'bg-cyan-950/60 border-cyan-600 text-cyan-200 shadow-md'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-mono font-bold bg-cyan-950 px-2 py-0.5 rounded text-cyan-400">SITREP</span>
              </div>
              <div className="text-xs font-bold text-white mb-1">Official Disaster SITREP</div>
              <div className="text-[11px] text-slate-400">Formatted text & intelligence bulletin with alerts & SOP matrix</div>
            </button>

            <button
              onClick={() => setDownloadFormat('csv')}
              className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                downloadFormat === 'csv'
                  ? 'bg-cyan-950/60 border-cyan-600 text-cyan-200 shadow-md'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Table className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-mono font-bold bg-cyan-950 px-2 py-0.5 rounded text-cyan-400">CSV DATA</span>
              </div>
              <div className="text-xs font-bold text-white mb-1">Raw Sensor Telemetry (CSV)</div>
              <div className="text-[11px] text-slate-400">450+ weather station readings, rainfall rates, river levels, and risk codes</div>
            </button>

            <button
              onClick={() => setDownloadFormat('summary')}
              className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                downloadFormat === 'summary'
                  ? 'bg-cyan-950/60 border-cyan-600 text-cyan-200 shadow-md'
                  : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Printer className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-mono font-bold bg-cyan-950 px-2 py-0.5 rounded text-cyan-400">PRINTABLE</span>
              </div>
              <div className="text-xs font-bold text-white mb-1">Print Document View</div>
              <div className="text-[11px] text-slate-400">Direct printer-optimized executive situation briefing sheet</div>
            </button>
          </div>

          {/* Bulletin Preview Panel */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-3 leading-relaxed">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="font-bold text-cyan-400 flex items-center gap-1.5">
                <CloudRain className="w-4 h-4" />
                SITUATION REPORT PREVIEW • {currentDistrict.name.toUpperCase()}
              </span>
              <span className="text-[11px] text-slate-500">{new Date().toLocaleString()}</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300 text-[11px] py-1">
              <div>Current Rate: <span className="font-bold text-cyan-300">{currentDistrict.currentAvgRainfallMmHr} mm/h</span></div>
              <div>24h Total: <span className="font-bold text-white">{currentDistrict.accumulated24hMm} mm</span></div>
              <div>Projected: <span className="font-bold text-amber-300">{currentDistrict.forecast24hMm} mm</span></div>
              <div>Threat Level: <span className="font-bold text-rose-400">{currentDistrict.riskLevel.toUpperCase()}</span></div>
            </div>

            <div className="bg-slate-900/90 p-3 rounded border border-slate-800 space-y-1.5 text-[11px]">
              <div className="font-semibold text-rose-400 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                Active Tactical Threat: {activeAlerts[0]?.title}
              </div>
              <div className="text-slate-400">{activeAlerts[0]?.impacts.slice(0, 2).join(' • ')}</div>
            </div>

            <div className="text-[11px] text-slate-400">
              Authority: State Disaster Management Operations • AI Inundation Engine v3.4 Verified
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <div className="text-xs text-slate-500">
            Exported data adheres to NDMA / WMO standard disaster reporting taxonomy.
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sheet</span>
            </button>
            <button
              onClick={downloadFormat === 'csv' ? handleDownloadCsv : handleDownloadBulletin}
              disabled={isExporting}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 text-white text-xs font-bold rounded-lg shadow-lg shadow-cyan-950/50 transition flex items-center gap-1.5"
            >
              {isExporting ? (
                <span>Generating...</span>
              ) : exportComplete ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download {downloadFormat === 'csv' ? 'CSV Telemetry' : 'Official Report'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
