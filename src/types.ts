export type RiskLevel = 'low' | 'moderate' | 'high' | 'severe';

export type AlertColor = 'green' | 'yellow' | 'orange' | 'red';

export interface WeatherStation {
  id: string;
  name: string;
  district: string;
  code: string;
  lat: number;
  lng: number;
  elevationM: number;
  currentRainfallMmHr: number;
  rainfall24hMm: number;
  rainfallForecast6hMm: number;
  temperatureC: number;
  humidityPct: number;
  windSpeedKmh: number;
  windDirectionDeg: number;
  windDirectionCardinal: string;
  pressureHpa: number;
  waterLevelM: number;
  dangerWaterLevelM: number;
  floodRisk: RiskLevel;
  alertStatus: 'Normal' | 'Advisory' | 'Watch' | 'Warning' | 'Emergency';
  lastUpdated: string;
  status: 'online' | 'degraded' | 'offline';
  stationType: 'Doppler Radar Collocated' | 'Automated Weather Station (AWS)' | 'River Stage Gauge' | 'Hydrometric Telemetry';
}

export interface DistrictSummary {
  id: string;
  name: string;
  region: string;
  state: string;
  centerLat: number;
  centerLng: number;
  currentAvgRainfallMmHr: number;
  accumulated24hMm: number;
  forecast24hMm: number;
  riskLevel: RiskLevel;
  activeAlertCount: number;
  waterloggingHotspots: number;
  affectedPopulationEstimate: number;
  stationsCount: number;
  waterReservoirPct: number;
}

export interface HourlyForecast {
  time: string;
  timestamp: number;
  rainfallMm: number;
  cumulativeMm: number;
  confidencePct: number;
  rainProbabilityPct: number;
  risk: RiskLevel;
}

export interface DailyForecast {
  day: string;
  date: string;
  maxRainfallMm: number;
  expectedRainfallMm: number;
  tempMaxC: number;
  tempMinC: number;
  floodRisk: RiskLevel;
  condition: string;
}

export interface InundationZone {
  id: string;
  name: string;
  district: string;
  type: 'Low-Lying Urban Ward' | 'River Basin Floodplain' | 'Underpass / Transportation Node' | 'Coastal Estuary' | 'Industrial Catchment';
  waterDepthCm: number;
  predictedPeakDepthCm: number;
  peakDepthTime: string;
  floodProbabilityPct: number;
  riskLevel: RiskLevel;
  affectedPopulation: number;
  criticalInfrastructure: string[];
  drainageCapacityPct: number;
  evacuationStatus: 'None Required' | 'Pre-alert Issued' | 'Voluntary Evacuation' | 'Mandatory Evacuation Enforced';
  lat: number;
  lng: number;
  polygonCoords?: [number, number][];
}

export interface EarlyWarningAlert {
  id: string;
  title: string;
  category: 'Flash Flood Watch' | 'Extreme Heavy Rainfall (Red Alert)' | 'Inundation Emergency' | 'Urban Waterlogging Threat' | 'Dam Gate Discharge Warning';
  severity: 'red' | 'orange' | 'yellow' | 'green';
  district: string;
  affectedAreas: string[];
  expectedRainfall: string;
  forecastPeriod: string;
  issuedAt: string;
  validUntil: string;
  impacts: string[];
  recommendedActions: string[];
  issuingAuthority: string;
  alertIdCode: string;
  isLive: boolean;
}

export interface DataSourceStatus {
  id: string;
  name: string;
  type: 'satellite' | 'radar' | 'station' | 'nwp' | 'ai_engine';
  icon: string;
  tag: string;
  description: string;
  provider: string;
  updateFrequency: string;
  latencyMs: number;
  status: 'Operational' | 'Optimal' | 'High-Load' | 'Calibrating';
  activeNodes: number;
  totalNodes: number;
  metrics: { label: string; value: string }[];
  technicalDetails: string[];
}

export interface HistoricalEvent {
  id: string;
  name: string;
  date: string;
  durationDays: number;
  peakRainfall24hMm: number;
  totalAccumulationMm: number;
  affectedDistricts: string[];
  maxInundationDepthM: number;
  economicImpactEst: string;
  meteorologicalCause: string;
  synopticPattern: string;
  aiForecastAccuracyRetrospective: number;
}

export interface AIModelArchitecture {
  id: string;
  name: string;
  category: string;
  type: string;
  inputSources: string[];
  leadTime: string;
  spatialResolution: string;
  temporalResolution: string;
  f1Score: number;
  csiScore: number; // Critical Success Index
  maeRainfallMm: number;
  description: string;
  workflowStep: number;
}

export interface WeatherScenario {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  severity: 'low' | 'moderate' | 'high' | 'severe';
  rainfallMultiplier: number;
  description: string;
}

export interface UserNotificationPreference {
  sms: boolean;
  email: boolean;
  mobilePush: boolean;
  phone: string;
  emailAddress: string;
  subscribedDistricts: string[];
  alertThreshold: RiskLevel;
}
