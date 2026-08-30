import React from 'react';
import { X, Phone, AlertOctagon, ShieldAlert, HeartHandshake, Siren, Radio, LifeBuoy, MapPin } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyContactModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const emergencyNumbers = [
    {
      title: 'State Disaster Emergency Response (SDRF)',
      number: '1070 / 1077',
      desc: '24x7 State Emergency Operations & Rescue Task Force',
      badge: 'Toll-Free 24x7',
      icon: Siren,
      color: 'text-rose-400 bg-rose-950/60 border-rose-800'
    },
    {
      title: 'National Disaster Response Force (NDRF)',
      number: '011-24363260 / 9711077372',
      desc: 'Flood Inundation & Swift Water Boat Rescue Teams',
      badge: 'National Rescue',
      icon: LifeBuoy,
      color: 'text-amber-400 bg-amber-950/60 border-amber-800'
    },
    {
      title: 'Integrated Police & Emergency Command',
      number: '112',
      desc: 'National Unified Emergency Dispatch',
      badge: 'Immediate Response',
      icon: ShieldAlert,
      color: 'text-blue-400 bg-blue-950/60 border-blue-800'
    },
    {
      title: 'Municipal Flood & Dewatering Control Room',
      number: '1913',
      desc: 'Waterlogging, Fallen Trees, Submersible Pump Deployment',
      badge: 'Municipal Ops',
      icon: Radio,
      color: 'text-cyan-400 bg-cyan-950/60 border-cyan-800'
    },
    {
      title: 'Emergency Medical & Ambulance Service',
      number: '108',
      desc: 'Water-rescue medical evacuation & trauma units',
      badge: 'Health Emergency',
      icon: HeartHandshake,
      color: 'text-emerald-400 bg-emerald-950/60 border-emerald-800'
    },
    {
      title: 'Electricity Grid Safety & Feeder Trip Hotline',
      number: '1912',
      desc: 'Report water submerged transformers & live wire hazards',
      badge: 'Power Grid',
      icon: AlertOctagon,
      color: 'text-yellow-400 bg-yellow-950/60 border-yellow-800'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-rose-950 border border-rose-700/60 text-rose-400">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">Emergency Helplines & Disaster Contacts</h2>
              <p className="text-xs text-slate-400">Immediate response hotlines for heavy rainfall & flood crisis operations</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="p-6 space-y-3.5 overflow-y-auto">
          {emergencyNumbers.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2.5 rounded-lg border shrink-0 ${item.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <span className="px-2 py-0.5 text-[10px] font-mono font-medium rounded bg-slate-800 text-slate-300">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <a
                    href={`tel:${item.number.split('/')[0].trim()}`}
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-mono text-sm font-bold shadow-lg shadow-rose-950/50 transition flex items-center gap-2"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{item.number}</span>
                  </a>
                </div>
              </div>
            );
          })}

          <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-xs text-cyan-200">
            <div className="font-semibold text-cyan-300 flex items-center gap-1.5 mb-1">
              <MapPin className="w-3.5 h-3.5" />
              Designated Emergency Evacuation Relief Camps
            </div>
            If water enters your residential premises, relocate immediately to designated Community Cyclone Shelters located on higher elevation points. Do not attempt crossing moving water streams.
          </div>
        </div>

        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium transition"
          >
            Close Helplines
          </button>
        </div>
      </div>
    </div>
  );
};
