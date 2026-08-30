import React from 'react';
import {
  ShieldCheck,
  Building,
  Radio,
  FileCheck,
  PhoneCall,
  Award,
  Globe,
  CheckCircle2,
  Users,
  Layers,
  Heart
} from 'lucide-react';

interface Props {
  onOpenEmergency: () => void;
}

export const AboutPage: React.FC<Props> = ({ onOpenEmergency }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Top Banner */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950/40 to-slate-950 border border-slate-800 shadow-2xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="p-1 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-400">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
            SYSTEM MISSION & INSTITUTIONAL CHARTER
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-display">
          About the Integrated Heavy Rainfall Early Warning & Inundation Prediction Platform
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
          Engineered as a next-generation hydrometeorological intelligence network, combining spaceborne remote sensing, dual-polarimetric Doppler radars, dense IoT surface telemetry, and physics-guided deep neural surrogates to protect lives and infrastructure from extreme weather disasters.
        </p>
      </div>

      {/* Core Objectives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="p-3 rounded-xl bg-cyan-950 text-cyan-400 w-fit">
            <Radio className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Sub-Kilometer Radar Nowcasting</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Delivering high-resolution (+1h to +6h) precipitation predictions at 500-meter grid resolution, capturing rapid cloudburst convective cells before they cause localized destruction.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="p-3 rounded-xl bg-blue-950 text-blue-400 w-fit">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">2D Hydrodynamic Street Flooding</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Simulating overland water depths (cm), drainage capacity overload, low-lying road cut-offs, and critical electrical substation risk with physics-constrained shallow water solvers.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
          <div className="p-3 rounded-xl bg-rose-950 text-rose-400 w-fit">
            <PhoneCall className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Unified Red Alert Broadcasts</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Automated multi-channel warning dissemination across cell-broadcast SMS, mobile notification sirens, and digital civil defense SITREP bulletins in under 90 seconds.
          </p>
        </div>
      </div>

      {/* Standard Operating Procedures (SOP) & Escalation Protocol */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-cyan-400" />
          <span>Disaster Management Standard Operating Procedures (SOP)</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
            <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Phase 1 (Green)</div>
            <h4 className="font-bold text-white text-sm">Continuous Telemetry</h4>
            <p className="text-slate-400">
              60-sec AWS polling, automated calibration of tipping bucket gauges, radar Doppler sweep every 10 mins.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
            <div className="text-[10px] font-mono font-bold text-yellow-400 uppercase">Phase 2 (Yellow)</div>
            <h4 className="font-bold text-white text-sm">Nowcast Watch Mode</h4>
            <p className="text-slate-400">
              Model probability &gt;65% triggers municipal storm drain pre-cleaning and storm pump deployment.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
            <div className="text-[10px] font-mono font-bold text-amber-400 uppercase">Phase 3 (Orange)</div>
            <h4 className="font-bold text-white text-sm">Active Warning Matrix</h4>
            <p className="text-slate-400">
              NDRF and SDRF rapid response battalions put on 30-minute standby; schools and low-lying transit alerted.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
            <div className="text-[10px] font-mono font-bold text-rose-400 uppercase">Phase 4 (Red)</div>
            <h4 className="font-bold text-white text-sm">Emergency Mobilization</h4>
            <p className="text-slate-400">
              Mandatory citizen evacuation in severe inundation polygons (&gt;100cm depth); relief shelters fully operational.
            </p>
          </div>
        </div>
      </div>

      {/* Emergency Call to Action */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-rose-950/60 to-slate-900 border border-rose-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">24x7 State Emergency Operations Control Room</h3>
          <p className="text-xs text-slate-300 mt-0.5">Toll-free crisis helplines for flood rescue, medical triage, and power outage reporting.</p>
        </div>
        <button
          onClick={onOpenEmergency}
          className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs transition flex items-center gap-2 shrink-0 shadow-lg shadow-rose-950/60"
        >
          <PhoneCall className="w-4 h-4" />
          <span>Access Helpline Directory</span>
        </button>
      </div>
    </div>
  );
};
