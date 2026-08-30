import React, { useState, useEffect } from 'react';
import {
  CloudRain,
  Radio,
  Map,
  Sparkles,
  Waves,
  AlertTriangle,
  History,
  Database,
  Info,
  ShieldAlert,
  Phone,
  Download,
  Bell,
  RefreshCw,
  Search,
  ChevronDown,
  Volume2,
  VolumeX,
  Sliders,
  Menu,
  X,
  ExternalLink,
  Shield
} from 'lucide-react';
import { DISTRICTS, SCENARIOS } from '../data/mockWeatherDataset';
import { WeatherScenario } from '../types';

interface Props {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedDistrict: string;
  setSelectedDistrict: (district: string) => void;
  currentScenario: WeatherScenario;
  setCurrentScenario: (scenario: WeatherScenario) => void;
  isCommanderMode: boolean;
  onOpenAuth: () => void;
  onOpenEmergency: () => void;
  onOpenReport: () => void;
  onOpenAlertSubscribe: () => void;
  onOpenAIAdvisory: () => void;
  lastUpdated: string;
  onManualRefresh: () => void;
}

export const Header: React.FC<Props> = ({
  activeTab,
  setActiveTab,
  selectedDistrict,
  setSelectedDistrict,
  currentScenario,
  setCurrentScenario,
  isCommanderMode,
  onOpenAuth,
  onOpenEmergency,
  onOpenReport,
  onOpenAlertSubscribe,
  onOpenAIAdvisory,
  lastUpdated,
  onManualRefresh
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scenarioDropdownOpen, setScenarioDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [sirenPlaying, setSirenPlaying] = useState(false);
  const [countdown, setCountdown] = useState(30);

  // Countdown timer for automatic live refresh simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          onManualRefresh();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [onManualRefresh]);

  const navItems = [
    { id: 'home', label: 'Home', icon: CloudRain },
    { id: 'dashboard', label: 'Live Dashboard', icon: Radio },
    { id: 'map', label: 'Weather Map', icon: Map },
    { id: 'ai-predictions', label: 'AI Predictions', icon: Sparkles },
    { id: 'flood-prediction', label: 'Flood Prediction', icon: Waves },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle, badge: '3 ACTIVE' },
    { id: 'historical', label: 'Historical Data', icon: History },
    { id: 'data-sources', label: 'Data Sources', icon: Database },
    { id: 'ai-model-info', label: 'AI Model Info', icon: Sliders },
    { id: 'about', label: 'About', icon: Info },
  ];

  if (isCommanderMode) {
    navItems.push({ id: 'incident-command', label: 'Command Center', icon: ShieldAlert, badge: 'OFFICER' });
  }

  const toggleSirenAudio = () => {
    setSirenPlaying(!sirenPlaying);
  };

  const filteredDistricts = DISTRICTS.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/95 border-b border-slate-800/80 backdrop-blur-md transition-all">
      {/* Top Gov & Disaster Operational Emergency Banner */}
      <div className="bg-slate-900/90 border-b border-slate-800 text-[11px] px-3 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-slate-300">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>METEOROLOGICAL AI EARLY WARNING NETWORK</span>
          </div>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-400">
            Assimilating Doppler Radar, INSAT-3DR, 450+ AWS Gauges & WRF Physics
          </span>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          {/* Live countdown badge */}
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
            <RefreshCw className="w-3 h-3 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Sync in: <strong className="text-cyan-300">{countdown}s</strong></span>
            <button 
              onClick={onManualRefresh}
              title="Manual Telemetry Refresh"
              className="text-slate-400 hover:text-white ml-1 underline"
            >
              Refresh
            </button>
          </div>

          {/* Audio Siren Drill Test */}
          <button
            onClick={toggleSirenAudio}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold transition border ${
              sirenPlaying 
                ? 'bg-rose-950 text-rose-300 border-rose-600 animate-pulse' 
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
            title="Toggle Emergency Siren Simulation"
          >
            {sirenPlaying ? <Volume2 className="w-3 h-3 text-rose-400" /> : <VolumeX className="w-3 h-3" />}
            <span>{sirenPlaying ? 'SIREN ACTIVE' : 'SIREN TEST'}</span>
          </button>

          {/* Emergency Helplines Button */}
          <button
            onClick={onOpenEmergency}
            className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-rose-600/90 hover:bg-rose-500 text-white font-bold text-[10px] shadow-sm transition"
          >
            <Phone className="w-3 h-3" />
            <span>112 / 1070 HELPLINE</span>
          </button>

          {/* Commander / Auth Button */}
          <button
            onClick={onOpenAuth}
            className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border transition ${
              isCommanderMode 
                ? 'bg-rose-950 text-rose-300 border-rose-600 ring-1 ring-rose-500/50' 
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            <Shield className="w-3 h-3 text-cyan-400" />
            <span>{isCommanderMode ? 'OFFICER COMMAND ON' : 'LOGIN / ACCESS'}</span>
          </button>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand & Title */}
        <div 
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative p-2.5 rounded-xl bg-gradient-to-br from-cyan-900 to-blue-950 border border-cyan-500/40 shadow-lg shadow-cyan-950/40 group-hover:border-cyan-400 transition">
            <CloudRain className="w-6 h-6 text-cyan-300 group-hover:scale-105 transition-transform" />
            <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-extrabold text-white font-display tracking-tight flex items-center gap-1.5">
                RAIN-GUARD AI
              </span>
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-cyan-950 text-cyan-300 border border-cyan-700/60">
                EARLY WARNING SYSTEM
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Integrated Heavy Rainfall & Inundation Prediction Platform
            </p>
          </div>
        </div>

        {/* Action Controls & District Selector */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global District Selector */}
          <div className="relative">
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="bg-slate-900 border border-slate-700 hover:border-slate-600 rounded-lg py-1.5 pl-3 pr-8 text-xs font-semibold text-white focus:outline-none focus:border-cyan-500 cursor-pointer appearance-none shadow-sm"
              aria-label="Select Focus District"
            >
              {DISTRICTS.map(d => (
                <option key={d.id} value={d.name}>
                  📍 {d.name} ({d.riskLevel.toUpperCase()})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
          </div>

          {/* Scenario Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setScenarioDropdownOpen(!scenarioDropdownOpen)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition"
              title="Change Meteorological Weather Simulation Scenario"
            >
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">Scenario:</span>
              <span className="font-mono text-cyan-300">{currentScenario.name.split(' ')[0]}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {scenarioDropdownOpen && (
              <div 
                className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 mb-1">
                  Simulate Weather Scenario
                </div>
                {SCENARIOS.map(sc => (
                  <button
                    key={sc.id}
                    onClick={() => {
                      setCurrentScenario(sc);
                      setScenarioDropdownOpen(false);
                    }}
                    className={`w-full p-2 rounded-lg text-left text-xs transition flex flex-col gap-0.5 ${
                      currentScenario.id === sc.id
                        ? 'bg-cyan-950/80 text-cyan-200 border border-cyan-700'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{sc.name}</span>
                      <span className="text-[10px] font-mono font-bold text-amber-400">{sc.badge}</span>
                    </div>
                    <span className="text-[10px] text-slate-400 leading-tight">{sc.subtitle}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* AI Tactical Advisory Quick Trigger */}
          <button
            onClick={onOpenAIAdvisory}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold rounded-lg shadow-md shadow-cyan-950/50 transition"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Advisory</span>
          </button>

          {/* Download SITREP Report Button */}
          <button
            onClick={onOpenReport}
            className="hidden md:flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 border border-slate-700 hover:bg-slate-800 text-slate-200 text-xs font-semibold rounded-lg transition"
            title="Download Official Situation Report"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>SITREP</span>
          </button>

          {/* Subscribe to Alerts Button */}
          <button
            onClick={onOpenAlertSubscribe}
            className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg bg-amber-950/60 border border-amber-600/70 hover:bg-amber-900 text-amber-300 text-xs font-semibold transition flex items-center gap-1.5"
            title="Subscribe to Emergency Rainfall Alerts"
          >
            <Bell className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">Subscribe Alerts</span>
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Navigation Tabs Bar */}
      <nav className="hidden lg:block border-t border-slate-800/80 bg-slate-950/60">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-1 overflow-x-auto py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap relative ${
                  isActive
                    ? 'bg-cyan-950/90 text-cyan-300 border border-cyan-800/80 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`px-1.5 py-0.2 text-[9px] font-mono font-bold rounded ${
                    item.badge.includes('ACTIVE') || item.badge.includes('OFFICER')
                      ? 'bg-rose-950 text-rose-300 border border-rose-700 animate-pulse'
                      : 'bg-cyan-950 text-cyan-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-cyan-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950 p-4 space-y-2 animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            <button
              onClick={() => {
                onOpenAIAdvisory();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-lg bg-cyan-950 border border-cyan-700 text-cyan-300 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Advisory</span>
            </button>
            <button
              onClick={() => {
                onOpenReport();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download SITREP</span>
            </button>
          </div>

          <div className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full p-2.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                    isActive
                      ? 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-800'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-rose-950 text-rose-300 border border-rose-800">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
