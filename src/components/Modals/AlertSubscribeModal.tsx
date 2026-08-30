import React, { useState } from 'react';
import { X, Bell, MessageSquare, Mail, Smartphone, Check, ShieldCheck, MapPin } from 'lucide-react';
import { DISTRICTS } from '../../data/mockWeatherDataset';
import { RiskLevel } from '../../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AlertSubscribeModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(true);
  const [mobilePush, setMobilePush] = useState(true);
  const [phone, setPhone] = useState('+1 (555) 019-2834');
  const [emailAddress, setEmailAddress] = useState('citizen.alert@emergency.gov');
  const [selectedDistrict, setSelectedDistrict] = useState(DISTRICTS[0].name);
  const [threshold, setThreshold] = useState<RiskLevel>('moderate');
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-950 border border-amber-700/60 text-amber-400">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">Early Warning Notification Gateway</h2>
              <p className="text-xs text-slate-400">Subscribe for automated multi-channel rainfall & flash flood sirens</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg bg-slate-800/60 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Channel selections */}
          <div>
            <label className="block text-slate-300 font-semibold mb-2">Notification Channels</label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setSms(!sms)}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                  sms ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300' : 'bg-slate-950/50 border-slate-850 text-slate-500'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span className="font-semibold">SMS Alert</span>
                <span className="text-[10px] text-cyan-400/80">{sms ? 'Enabled' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setEmail(!email)}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                  email ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300' : 'bg-slate-950/50 border-slate-850 text-slate-500'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span className="font-semibold">Email Alert</span>
                <span className="text-[10px] text-cyan-400/80">{email ? 'Enabled' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobilePush(!mobilePush)}
                className={`p-3 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                  mobilePush ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300' : 'bg-slate-950/50 border-slate-850 text-slate-500'
                }`}
              >
                <Smartphone className="w-4 h-4" />
                <span className="font-semibold">App Siren</span>
                <span className="text-[10px] text-cyan-400/80">{mobilePush ? 'Enabled' : 'Off'}</span>
              </button>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <div>
              <label className="block text-slate-400 mb-1">Mobile Phone for Emergency SMS Broadcast</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono focus:border-cyan-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Email Address for Official SITREP Bulletins</label>
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white font-mono focus:border-cyan-500 focus:outline-none"
                required
              />
            </div>
          </div>

          {/* District & Threshold */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div>
              <label className="block text-slate-400 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                Primary District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
              >
                {DISTRICTS.map(d => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Alert Trigger Sensitivity</label>
              <select
                value={threshold}
                onChange={(e) => setThreshold(e.target.value as RiskLevel)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-white focus:border-cyan-500 focus:outline-none"
              >
                <option value="low">All Alerts (Green & Above)</option>
                <option value="moderate">Moderate & Above (Yellow+)</option>
                <option value="high">High & Severe Only (Orange+)</option>
                <option value="severe">Severe Red Alerts Only</option>
              </select>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>
              All alerts are digitally signed by the State Meteorological Early Warning Core. Zero spam guarantee. Unsubscribe anytime.
            </span>
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg transition shadow-lg shadow-amber-950/50 flex items-center gap-1.5"
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-slate-950" />
                  <span>Subscribed Successfully!</span>
                </>
              ) : (
                <>
                  <Bell className="w-4 h-4" />
                  <span>Activate Early Warning Alerts</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
