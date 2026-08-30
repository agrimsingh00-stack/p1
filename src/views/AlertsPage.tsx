import React, { useState } from 'react';
import {
  AlertTriangle,
  Bell,
  CheckCircle,
  MessageSquare,
  Mail,
  Smartphone,
  ShieldAlert,
  Download,
  PhoneCall,
  Volume2,
  Share2,
  Clock,
  MapPin,
  CheckCircle2,
  Info,
  Radio
} from 'lucide-react';
import { EARLY_WARNING_ALERTS, DISTRICTS } from '../data/mockWeatherDataset';
import { EarlyWarningAlert } from '../types';

interface Props {
  onOpenSubscribe: () => void;
  onOpenReport: () => void;
  onOpenEmergency: () => void;
}

export const AlertsPage: React.FC<Props> = ({
  onOpenSubscribe,
  onOpenReport,
  onOpenEmergency
}) => {
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [simulatedPushSent, setSimulatedPushSent] = useState<string | null>(null);

  const filteredAlerts = EARLY_WARNING_ALERTS.filter(alert => 
    selectedSeverity === 'all' || alert.severity === selectedSeverity
  );

  const triggerTestPush = (alertId: string) => {
    setSimulatedPushSent(alertId);
    setTimeout(() => {
      setSimulatedPushSent(null);
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-rose-950/50 to-slate-950 border border-rose-600/60 shadow-2xl">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-rose-950 border border-rose-700 text-rose-400">
              <AlertTriangle className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
              STATE DISASTER EARLY WARNING BULLETIN GATEWAY
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
            Early Warning Alerts & Emergency Advisories
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Standardized multi-channel alerts issued in real-time by the Meteorological Intelligence Operations Authority for rapid civil defense response.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenSubscribe}
            className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-950/50 transition flex items-center gap-2"
          >
            <Bell className="w-4 h-4 text-slate-950" />
            <span>Subscribe Multi-Channel Alerts</span>
          </button>

          <button
            onClick={onOpenReport}
            className="px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 font-bold text-xs shadow-md transition flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Export Official SITREP</span>
          </button>
        </div>
      </div>

      {/* Multi-Channel Notification Protocol Bar */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div>
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              Automated Citizen Warning Notification Gateway
            </h2>
            <p className="text-xs text-slate-400">Integrated multi-carrier dissemination network</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Dissemination Engine Online</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-cyan-950 border border-cyan-800 text-cyan-400 shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Emergency SMS Gateway</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Location-based cell broadcast reaching 2.4M subscribers within 90 seconds of Red Alert trigger.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-blue-950 border border-blue-800 text-blue-400 shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Official Email SITREPs</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                High-priority situation reports dispatched to district magistrates, hospitals, and transit authorities.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-purple-950 border border-purple-800 text-purple-400 shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Mobile Siren Push</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Overriding silent mode on municipal civil defense apps with audio warning siren and evacuation routes.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Alerts List Filter */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-white">
          Active Emergency Warnings ({filteredAlerts.length})
        </h2>

        <div className="flex items-center gap-2">
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="px-3 py-1.5 bg-slate-950 border border-slate-700 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-500"
          >
            <option value="all">All Alert Severities</option>
            <option value="red">🔴 Red Alerts (Immediate Action)</option>
            <option value="orange">🟠 Orange Alerts (Be Prepared)</option>
            <option value="yellow">🟡 Yellow Advisories (Be Aware)</option>
          </select>
        </div>
      </div>

      {/* Prominent Alert Cards (Matching prompt's exact Red Alert example) */}
      <div className="space-y-6">
        {filteredAlerts.map((alert) => {
          const isRed = alert.severity === 'red';
          const isOrange = alert.severity === 'orange';
          const borderClass = isRed ? 'border-rose-600 shadow-rose-950/40' : isOrange ? 'border-amber-600 shadow-amber-950/40' : 'border-yellow-600 shadow-yellow-950/40';
          const badgeClass = isRed ? 'bg-rose-600 text-white' : isOrange ? 'bg-amber-600 text-slate-950' : 'bg-yellow-500 text-slate-950';

          return (
            <div
              key={alert.id}
              className={`p-6 sm:p-8 rounded-3xl bg-slate-900/90 border-2 shadow-2xl space-y-6 ${borderClass}`}
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-xs font-black uppercase rounded-lg shadow ${badgeClass}`}>
                    {alert.severity.toUpperCase()} ALERT
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    ID: {alert.alertIdCode}
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  Issued: {alert.issuedAt}
                </div>
              </div>

              {/* Title & Core Metadata */}
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {alert.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Issuing Authority: <span className="text-slate-300 font-semibold">{alert.issuingAuthority}</span>
                </p>
              </div>

              {/* 4 Metadata Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 uppercase text-[10px] font-mono">Expected Rainfall</div>
                  <div className="text-base font-bold text-amber-300 font-display mt-0.5">
                    {alert.expectedRainfall}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 uppercase text-[10px] font-mono">Forecast Period</div>
                  <div className="text-base font-bold text-white font-display mt-0.5">
                    {alert.forecastPeriod}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 uppercase text-[10px] font-mono">Affected Area</div>
                  <div className="text-base font-bold text-cyan-300 font-display mt-0.5">
                    {alert.district}
                  </div>
                </div>
              </div>

              {/* Impacts & Recommended Actions Grid (Exact prompt match) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                {/* Possible Impacts */}
                <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-800/50 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    Possible Impacts & Hazards
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-200">
                    {alert.impacts.map((impact, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5" />
                        <span>{impact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Actions */}
                <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-800/50 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-emerald-400" />
                    Recommended Public & Agency Actions
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-200">
                    {alert.recommendedActions.map((action, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{action}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => triggerTestPush(alert.id)}
                    className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
                  >
                    <Smartphone className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{simulatedPushSent === alert.id ? 'Test Push Dispatched!' : 'Simulate Mobile Push'}</span>
                  </button>
                  <button
                    onClick={onOpenSubscribe}
                    className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg transition flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                    <span>Get SMS on Phone</span>
                  </button>
                </div>

                <button
                  onClick={onOpenEmergency}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold rounded-lg transition flex items-center gap-1.5 shadow-md"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call Emergency Control Room (1070)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
