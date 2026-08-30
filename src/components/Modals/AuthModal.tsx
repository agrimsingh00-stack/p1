import React, { useState } from 'react';
import { X, ShieldAlert, User, Key, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isCommanderMode: boolean;
  onToggleCommanderMode: (enabled: boolean) => void;
}

export const AuthModal: React.FC<Props> = ({
  isOpen,
  onClose,
  isCommanderMode,
  onToggleCommanderMode
}) => {
  const [role, setRole] = useState<'citizen' | 'commander'>('commander');
  const [officerId, setOfficerId] = useState('NDRF-CMD-8842');
  const [pin, setPin] = useState('••••••');
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'commander') {
      onToggleCommanderMode(true);
      setSuccessMsg('Incident Commander Command Privileges Activated.');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1000);
    } else {
      onToggleCommanderMode(false);
      setSuccessMsg('Public Citizen Portal View Activated.');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1000);
    }
  };

  const handleLogout = () => {
    onToggleCommanderMode(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-700/60 text-cyan-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">System Authentication</h2>
              <p className="text-xs text-slate-400">Disaster Authority & Citizen Access Portals</p>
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
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {/* Mode Switcher */}
          <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setRole('commander')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${
                role === 'commander'
                  ? 'bg-rose-950 text-rose-300 border border-rose-700 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Emergency Commander
            </button>
            <button
              type="button"
              onClick={() => setRole('citizen')}
              className={`py-2 text-xs font-semibold rounded-lg transition ${
                role === 'citizen'
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700 shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Citizen Observer
            </button>
          </div>

          {role === 'commander' ? (
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Disaster Response Officer Badge / Service ID
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={officerId}
                    onChange={(e) => setOfficerId(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-rose-500"
                    placeholder="SDMA-OFFICER-ID"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Security PIN / Token
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs font-mono bg-slate-950 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-rose-500"
                    placeholder="••••••"
                    required
                  />
                </div>
              </div>

              <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-900/40 text-[11px] text-rose-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
                <span>
                  Incident Commander mode allows triggering emergency siren broadcasts, generating mandatory evacuation orders, and dispatching dewatering taskforces.
                </span>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-2">
              <div className="font-semibold text-cyan-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Public Meteorological Access
              </div>
              <p>
                As a citizen observer, you have full real-time access to live rainfall maps, 24-hour predictions, flood depth warnings, and historical disaster records with zero restrictions.
              </p>
            </div>
          )}

          {successMsg && (
            <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}

          <div className="pt-2 flex items-center gap-2">
            {isCommanderMode && (
              <button
                type="button"
                onClick={handleLogout}
                className="w-1/3 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition"
              >
                Sign Out
              </button>
            )}
            <button
              type="submit"
              className={`flex-1 py-2 px-4 text-xs font-bold rounded-lg text-white transition shadow-lg ${
                role === 'commander'
                  ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-950/50'
                  : 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-950/50'
              }`}
            >
              {role === 'commander' ? 'Authenticate Command Mode' : 'Continue As Citizen'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
