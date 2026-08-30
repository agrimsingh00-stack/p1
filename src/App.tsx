import React, { useState } from 'react';
import { Header } from './components/Header';
import { LiveTicker } from './components/LiveTicker';
import { Footer } from './components/Footer';

// Views
import { LandingPage } from './views/LandingPage';
import { LiveDashboardPage } from './views/LiveDashboardPage';
import { WeatherMapPage } from './views/WeatherMapPage';
import { AIPredictionsPage } from './views/AIPredictionsPage';
import { InundationFloodPage } from './views/InundationFloodPage';
import { AlertsPage } from './views/AlertsPage';
import { DataSourcesPage } from './views/DataSourcesPage';
import { AIModelInfoPage } from './views/AIModelInfoPage';
import { HistoricalDataPage } from './views/HistoricalDataPage';
import { AboutPage } from './views/AboutPage';

// Modals
import { StationDetailsModal } from './components/Modals/StationDetailsModal';
import { EmergencyContactModal } from './components/Modals/EmergencyContactModal';
import { AuthModal } from './components/Modals/AuthModal';
import { ReportDownloadModal } from './components/Modals/ReportDownloadModal';
import { AlertSubscribeModal } from './components/Modals/AlertSubscribeModal';
import { AIEmergencyAdvisoryModal } from './components/Modals/AIEmergencyAdvisoryModal';

import { WeatherStation, WeatherScenario } from './types';
import { WEATHER_SCENARIOS, DISTRICTS } from './data/mockWeatherDataset';

export const App: React.FC = () => {
  // Navigation
  const [activeTab, setActiveTab] = useState<string>('landing');

  // Selected parameters
  const [selectedDistrictName, setSelectedDistrictName] = useState<string>('Chennai Coastal & Metro');
  const [currentScenario, setCurrentScenario] = useState<WeatherScenario>(WEATHER_SCENARIOS[0]);

  // Modal States
  const [selectedStation, setSelectedStation] = useState<WeatherStation | null>(null);
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [showSubscribeModal, setShowSubscribeModal] = useState<boolean>(false);
  const [showAIAdvisoryModal, setShowAIAdvisoryModal] = useState<boolean>(false);

  // Selected district object
  const activeDistrict = DISTRICTS.find(d => d.name === selectedDistrictName) || DISTRICTS[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white font-sans antialiased">
      {/* Real-time Emergency Alert Ticker */}
      <LiveTicker
        onNavigateToAlerts={() => setActiveTab('alerts')}
        onNavigateToDashboard={() => setActiveTab('dashboard')}
      />

      {/* Main Professional Command Header */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        selectedDistrict={selectedDistrictName}
        onSelectDistrict={setSelectedDistrictName}
        currentScenario={currentScenario}
        onSelectScenario={setCurrentScenario}
        onOpenEmergencyModal={() => setShowEmergencyModal(true)}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onOpenReportModal={() => setShowReportModal(true)}
        onOpenSubscribeModal={() => setShowSubscribeModal(true)}
        onOpenAIAdvisory={() => setShowAIAdvisoryModal(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {activeTab === 'landing' && (
          <LandingPage
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAIAdvisory={() => setShowAIAdvisoryModal(true)}
            onOpenEmergency={() => setShowEmergencyModal(true)}
            currentScenario={currentScenario}
          />
        )}

        {activeTab === 'dashboard' && (
          <LiveDashboardPage
            selectedDistrictName={selectedDistrictName}
            onSelectDistrict={setSelectedDistrictName}
            onSelectStation={(station) => setSelectedStation(station)}
            onNavigateToMap={() => setActiveTab('map')}
          />
        )}

        {activeTab === 'map' && (
          <WeatherMapPage
            selectedDistrictName={selectedDistrictName}
            onSelectStation={(station) => setSelectedStation(station)}
          />
        )}

        {activeTab === 'ai-predictions' && (
          <AIPredictionsPage
            selectedDistrictName={selectedDistrictName}
            onOpenAIAdvisory={() => setShowAIAdvisoryModal(true)}
          />
        )}

        {activeTab === 'flood-prediction' && (
          <InundationFloodPage
            selectedDistrictName={selectedDistrictName}
            onNavigateToMap={() => setActiveTab('map')}
          />
        )}

        {activeTab === 'alerts' && (
          <AlertsPage
            onOpenSubscribe={() => setShowSubscribeModal(true)}
            onOpenReport={() => setShowReportModal(true)}
            onOpenEmergency={() => setShowEmergencyModal(true)}
          />
        )}

        {activeTab === 'data-sources' && (
          <DataSourcesPage />
        )}

        {activeTab === 'ai-model-info' && (
          <AIModelInfoPage />
        )}

        {activeTab === 'historical' && (
          <HistoricalDataPage
            onOpenReport={() => setShowReportModal(true)}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage
            onOpenEmergency={() => setShowEmergencyModal(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenEmergency={() => setShowEmergencyModal(true)}
      />

      {/* Interactive Modals */}
      <StationDetailsModal
        station={selectedStation}
        isOpen={!!selectedStation}
        onClose={() => setSelectedStation(null)}
      />

      <EmergencyContactModal
        isOpen={showEmergencyModal}
        onClose={() => setShowEmergencyModal(false)}
      />

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />

      <ReportDownloadModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        selectedDistrict={selectedDistrictName}
      />

      <AlertSubscribeModal
        isOpen={showSubscribeModal}
        onClose={() => setShowSubscribeModal(false)}
        selectedDistrict={selectedDistrictName}
      />

      <AIEmergencyAdvisoryModal
        isOpen={showAIAdvisoryModal}
        onClose={() => setShowAIAdvisoryModal(false)}
        district={activeDistrict}
      />
    </div>
  );
};

export default App;
