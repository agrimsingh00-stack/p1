import {
  WeatherStation,
  DistrictSummary,
  HourlyForecast,
  DailyForecast,
  InundationZone,
  EarlyWarningAlert,
  DataSourceStatus,
  HistoricalEvent,
  AIModelArchitecture,
  WeatherScenario,
  RiskLevel
} from '../types';

export const SCENARIOS: WeatherScenario[] = [
  {
    id: 'severe-cloudburst',
    name: 'Severe Cloudburst & Urban Inundation',
    subtitle: 'Extreme convective storm cell over coastal & urban basin',
    badge: '🔴 RED ALERT ACTIVE',
    severity: 'severe',
    rainfallMultiplier: 2.8,
    description: 'Deep meso-scale convective cluster generating localized rainfall rates exceeding 85 mm/hr with river stage crossing danger mark.'
  },
  {
    id: 'monsoon-depression',
    name: 'Deep Monsoonal Depression',
    subtitle: 'Widespread sustained heavy precipitation across basin',
    badge: '🟠 ORANGE ALERT',
    severity: 'high',
    rainfallMultiplier: 1.7,
    description: 'Low-pressure system inducing steady precipitation between 35–65 mm/hr across 4 districts over 48 hours.'
  },
  {
    id: 'cyclone-outer-bands',
    name: 'Tropical Cyclone Outer Rainbands',
    subtitle: 'High wind gusts with intermittent torrential bands',
    badge: '🔴 SEVERE CYCLONIC',
    severity: 'severe',
    rainfallMultiplier: 2.3,
    description: 'Spiral rainbands delivering sudden intense squalls, storm surge backflow, and heavy coastal catchment runoff.'
  },
  {
    id: 'moderate-showers',
    name: 'Moderate Isolated Thunderstorms',
    subtitle: 'Scattered afternoon convective activity',
    badge: '🟡 YELLOW ADVISORY',
    severity: 'moderate',
    rainfallMultiplier: 0.9,
    description: 'Typical seasonal convective cells with localized short-duration showers under 18 mm/hr.'
  },
  {
    id: 'normal-dry',
    name: 'Normal Weather Conditions',
    subtitle: 'Clear to partly cloudy skies with light breeze',
    badge: '🟢 GREEN NORMAL',
    severity: 'low',
    rainfallMultiplier: 0.1,
    description: 'Stable atmospheric conditions, zero flood threat, standard baseline operations across all sensor networks.'
  }
];

export const DISTRICTS: DistrictSummary[] = [
  {
    id: 'metropolitan-coastal',
    name: 'Metropolitan Coastal Basin',
    region: 'Central Coastal Zone',
    state: 'State Disaster Management Area 1',
    centerLat: 13.0827,
    centerLng: 80.2707,
    currentAvgRainfallMmHr: 48.5,
    accumulated24hMm: 164.2,
    forecast24hMm: 195.0,
    riskLevel: 'severe',
    activeAlertCount: 3,
    waterloggingHotspots: 18,
    affectedPopulationEstimate: 420000,
    stationsCount: 8,
    waterReservoirPct: 91.4
  },
  {
    id: 'river-delta-south',
    name: 'Southern River Delta',
    region: 'Estuary Catchment',
    state: 'State Disaster Management Area 2',
    centerLat: 12.9716,
    centerLng: 80.1948,
    currentAvgRainfallMmHr: 36.2,
    accumulated24hMm: 128.0,
    forecast24hMm: 145.0,
    riskLevel: 'high',
    activeAlertCount: 2,
    waterloggingHotspots: 12,
    affectedPopulationEstimate: 185000,
    stationsCount: 6,
    waterReservoirPct: 88.0
  },
  {
    id: 'upper-catchment-hills',
    name: 'Upper Ridge Catchment',
    region: 'Highland Reservoir Basin',
    state: 'State Disaster Management Area 3',
    centerLat: 13.1900,
    centerLng: 80.1100,
    currentAvgRainfallMmHr: 52.0,
    accumulated24hMm: 198.5,
    forecast24hMm: 230.0,
    riskLevel: 'severe',
    activeAlertCount: 2,
    waterloggingHotspots: 9,
    affectedPopulationEstimate: 95000,
    stationsCount: 5,
    waterReservoirPct: 96.8
  },
  {
    id: 'central-industrial-valley',
    name: 'Central Industrial Corridor',
    region: 'Valley Lowlands',
    state: 'State Disaster Management Area 1',
    centerLat: 13.0200,
    centerLng: 80.0500,
    currentAvgRainfallMmHr: 22.4,
    accumulated24hMm: 74.0,
    forecast24hMm: 85.0,
    riskLevel: 'moderate',
    activeAlertCount: 1,
    waterloggingHotspots: 6,
    affectedPopulationEstimate: 62000,
    stationsCount: 4,
    waterReservoirPct: 74.2
  },
  {
    id: 'northern-agricultural-plain',
    name: 'Northern Agricultural Plain',
    region: 'North Basin Plain',
    state: 'State Disaster Management Area 4',
    centerLat: 13.2800,
    centerLng: 80.2400,
    currentAvgRainfallMmHr: 11.2,
    accumulated24hMm: 38.0,
    forecast24hMm: 45.0,
    riskLevel: 'low',
    activeAlertCount: 0,
    waterloggingHotspots: 2,
    affectedPopulationEstimate: 14000,
    stationsCount: 4,
    waterReservoirPct: 62.0
  }
];

export const WEATHER_STATIONS: WeatherStation[] = [
  {
    id: 'STN-DWR-01',
    name: 'Harbor Doppler Radar & AWS 01',
    district: 'Metropolitan Coastal Basin',
    code: 'DWR-METRO-01',
    lat: 13.0827,
    lng: 80.2707,
    elevationM: 8,
    currentRainfallMmHr: 58.4,
    rainfall24hMm: 178.6,
    rainfallForecast6hMm: 62.0,
    temperatureC: 24.8,
    humidityPct: 94,
    windSpeedKmh: 42,
    windDirectionDeg: 65,
    windDirectionCardinal: 'ENE',
    pressureHpa: 994.2,
    waterLevelM: 4.82,
    dangerWaterLevelM: 4.50,
    floodRisk: 'severe',
    alertStatus: 'Emergency',
    lastUpdated: '1 min ago',
    status: 'online',
    stationType: 'Doppler Radar Collocated'
  },
  {
    id: 'STN-AWS-02',
    name: 'Airport Hydrometeorological AWS 02',
    district: 'Metropolitan Coastal Basin',
    code: 'AWS-AIRPORT-02',
    lat: 12.9941,
    lng: 80.1709,
    elevationM: 16,
    currentRainfallMmHr: 44.2,
    rainfall24hMm: 152.0,
    rainfallForecast6hMm: 48.0,
    temperatureC: 25.1,
    humidityPct: 91,
    windSpeedKmh: 34,
    windDirectionDeg: 80,
    windDirectionCardinal: 'E',
    pressureHpa: 996.1,
    waterLevelM: 3.10,
    dangerWaterLevelM: 3.80,
    floodRisk: 'high',
    alertStatus: 'Warning',
    lastUpdated: 'Just now',
    status: 'online',
    stationType: 'Automated Weather Station (AWS)'
  },
  {
    id: 'STN-RIVER-03',
    name: 'River Basin Bridge Stage Gauge 03',
    district: 'Southern River Delta',
    code: 'RIV-GAUGE-03',
    lat: 12.9450,
    lng: 80.1420,
    elevationM: 12,
    currentRainfallMmHr: 38.0,
    rainfall24hMm: 132.4,
    rainfallForecast6hMm: 41.5,
    temperatureC: 25.4,
    humidityPct: 93,
    windSpeedKmh: 28,
    windDirectionDeg: 75,
    windDirectionCardinal: 'ENE',
    pressureHpa: 997.0,
    waterLevelM: 5.45,
    dangerWaterLevelM: 5.20,
    floodRisk: 'severe',
    alertStatus: 'Emergency',
    lastUpdated: '2 mins ago',
    status: 'online',
    stationType: 'River Stage Gauge'
  },
  {
    id: 'STN-AWS-04',
    name: 'Southern Estuary Telemetry AWS 04',
    district: 'Southern River Delta',
    code: 'AWS-ESTUARY-04',
    lat: 12.8750,
    lng: 80.2200,
    elevationM: 4,
    currentRainfallMmHr: 34.5,
    rainfall24hMm: 118.0,
    rainfallForecast6hMm: 36.0,
    temperatureC: 26.0,
    humidityPct: 89,
    windSpeedKmh: 36,
    windDirectionDeg: 90,
    windDirectionCardinal: 'E',
    pressureHpa: 998.2,
    waterLevelM: 2.80,
    dangerWaterLevelM: 3.50,
    floodRisk: 'high',
    alertStatus: 'Watch',
    lastUpdated: '1 min ago',
    status: 'online',
    stationType: 'Hydrometric Telemetry'
  },
  {
    id: 'STN-AWS-05',
    name: 'Upper Dam Reservoir Sensor Array 05',
    district: 'Upper Ridge Catchment',
    code: 'DAM-RES-05',
    lat: 13.2100,
    lng: 80.0800,
    elevationM: 58,
    currentRainfallMmHr: 54.0,
    rainfall24hMm: 210.5,
    rainfallForecast6hMm: 72.0,
    temperatureC: 23.2,
    humidityPct: 98,
    windSpeedKmh: 45,
    windDirectionDeg: 55,
    windDirectionCardinal: 'NE',
    pressureHpa: 992.8,
    waterLevelM: 18.90,
    dangerWaterLevelM: 19.20,
    floodRisk: 'severe',
    alertStatus: 'Emergency',
    lastUpdated: 'Just now',
    status: 'online',
    stationType: 'Automated Weather Station (AWS)'
  },
  {
    id: 'STN-AWS-06',
    name: 'Hills Catchment Inflow Telemetry 06',
    district: 'Upper Ridge Catchment',
    code: 'HIL-AWS-06',
    lat: 13.1600,
    lng: 79.9900,
    elevationM: 85,
    currentRainfallMmHr: 49.5,
    rainfall24hMm: 186.0,
    rainfallForecast6hMm: 58.0,
    temperatureC: 22.8,
    humidityPct: 96,
    windSpeedKmh: 38,
    windDirectionDeg: 60,
    windDirectionCardinal: 'ENE',
    pressureHpa: 993.5,
    waterLevelM: 7.20,
    dangerWaterLevelM: 7.80,
    floodRisk: 'high',
    alertStatus: 'Warning',
    lastUpdated: '3 mins ago',
    status: 'online',
    stationType: 'Hydrometric Telemetry'
  },
  {
    id: 'STN-AWS-07',
    name: 'Industrial Park Underpass Monitor 07',
    district: 'Central Industrial Corridor',
    code: 'IND-AWS-07',
    lat: 13.0300,
    lng: 80.0600,
    elevationM: 22,
    currentRainfallMmHr: 23.0,
    rainfall24hMm: 76.5,
    rainfallForecast6hMm: 28.0,
    temperatureC: 25.8,
    humidityPct: 86,
    windSpeedKmh: 22,
    windDirectionDeg: 85,
    windDirectionCardinal: 'E',
    pressureHpa: 1000.1,
    waterLevelM: 1.40,
    dangerWaterLevelM: 2.20,
    floodRisk: 'moderate',
    alertStatus: 'Advisory',
    lastUpdated: 'Just now',
    status: 'online',
    stationType: 'Automated Weather Station (AWS)'
  },
  {
    id: 'STN-AWS-08',
    name: 'Northern Basin Agricultural AWS 08',
    district: 'Northern Agricultural Plain',
    code: 'AGR-AWS-08',
    lat: 13.2900,
    lng: 80.2200,
    elevationM: 14,
    currentRainfallMmHr: 12.0,
    rainfall24hMm: 39.5,
    rainfallForecast6hMm: 15.0,
    temperatureC: 27.2,
    humidityPct: 82,
    windSpeedKmh: 18,
    windDirectionDeg: 100,
    windDirectionCardinal: 'ESE',
    pressureHpa: 1002.5,
    waterLevelM: 0.85,
    dangerWaterLevelM: 2.00,
    floodRisk: 'low',
    alertStatus: 'Normal',
    lastUpdated: '2 mins ago',
    status: 'online',
    stationType: 'Automated Weather Station (AWS)'
  }
];

export const INUNDATION_ZONES: InundationZone[] = [
  {
    id: 'ZONE-01',
    name: 'Central Urban Lowlands & Canal Confluence',
    district: 'Metropolitan Coastal Basin',
    type: 'Low-Lying Urban Ward',
    waterDepthCm: 85,
    predictedPeakDepthCm: 125,
    peakDepthTime: 'In +2.5 Hours (17:30)',
    floodProbabilityPct: 96,
    riskLevel: 'severe',
    affectedPopulation: 145000,
    criticalInfrastructure: [
      'Substation Sector 4 (De-energization alert)',
      'General Hospital Underpass Access',
      'Metro Line 2 Underground Portal sump'
    ],
    drainageCapacityPct: 32,
    evacuationStatus: 'Mandatory Evacuation Enforced',
    lat: 13.0600,
    lng: 80.2400
  },
  {
    id: 'ZONE-02',
    name: 'River Floodplain & Estuary Marshlands',
    district: 'Southern River Delta',
    type: 'River Basin Floodplain',
    waterDepthCm: 110,
    predictedPeakDepthCm: 150,
    peakDepthTime: 'In +3.5 Hours (18:30)',
    floodProbabilityPct: 94,
    riskLevel: 'severe',
    affectedPopulation: 88000,
    criticalInfrastructure: [
      'State Highway Bridge 7 Causeway',
      'Drinking Water Pumping Station B',
      'Community Health Clinic'
    ],
    drainageCapacityPct: 24,
    evacuationStatus: 'Mandatory Evacuation Enforced',
    lat: 12.9500,
    lng: 80.1600
  },
  {
    id: 'ZONE-03',
    name: 'Expressway Interchange & Stormwater Drain Hub',
    district: 'Metropolitan Coastal Basin',
    type: 'Underpass / Transportation Node',
    waterDepthCm: 65,
    predictedPeakDepthCm: 90,
    peakDepthTime: 'In +1.5 Hours (16:30)',
    floodProbabilityPct: 88,
    riskLevel: 'high',
    affectedPopulation: 45000,
    criticalInfrastructure: [
      'Major Arterial Expressway Junction',
      'City Bus Depot 3',
      'Optical Fiber Underground Duct'
    ],
    drainageCapacityPct: 48,
    evacuationStatus: 'Voluntary Evacuation',
    lat: 13.0100,
    lng: 80.1900
  },
  {
    id: 'ZONE-04',
    name: 'Upper Reservoir Spillway Downstream Basin',
    district: 'Upper Ridge Catchment',
    type: 'River Basin Floodplain',
    waterDepthCm: 95,
    predictedPeakDepthCm: 140,
    peakDepthTime: 'In +4.0 Hours (19:00)',
    floodProbabilityPct: 92,
    riskLevel: 'severe',
    affectedPopulation: 38000,
    criticalInfrastructure: [
      'Secondary Dam Spillway Bridge',
      'Agricultural Power Feeder 11kV',
      'Rural Grain Warehouse'
    ],
    drainageCapacityPct: 38,
    evacuationStatus: 'Mandatory Evacuation Enforced',
    lat: 13.1800,
    lng: 80.0600
  },
  {
    id: 'ZONE-05',
    name: 'Industrial Park Storm Overflow Basin',
    district: 'Central Industrial Corridor',
    type: 'Industrial Catchment',
    waterDepthCm: 35,
    predictedPeakDepthCm: 50,
    peakDepthTime: 'In +5.0 Hours (20:00)',
    floodProbabilityPct: 62,
    riskLevel: 'moderate',
    affectedPopulation: 18000,
    criticalInfrastructure: [
      'Logistics Hub Warehouse 14',
      'Effluent Treatment Plant Perimeter'
    ],
    drainageCapacityPct: 68,
    evacuationStatus: 'Pre-alert Issued',
    lat: 13.0400,
    lng: 80.0700
  },
  {
    id: 'ZONE-06',
    name: 'North Canal Riparian Buffer Zone',
    district: 'Northern Agricultural Plain',
    type: 'Low-Lying Urban Ward',
    waterDepthCm: 15,
    predictedPeakDepthCm: 25,
    peakDepthTime: 'In +6.0 Hours (21:00)',
    floodProbabilityPct: 28,
    riskLevel: 'low',
    affectedPopulation: 6000,
    criticalInfrastructure: [
      'Local Village Primary Road',
      'Irrigation Sluice Gate 4'
    ],
    drainageCapacityPct: 88,
    evacuationStatus: 'None Required',
    lat: 13.2600,
    lng: 80.2000
  }
];

export const EARLY_WARNING_ALERTS: EarlyWarningAlert[] = [
  {
    id: 'ALERT-2026-RED-001',
    title: '🔴 RED ALERT: Extreme Heavy Rainfall & Flash Inundation',
    category: 'Extreme Heavy Rainfall (Red Alert)',
    severity: 'red',
    district: 'Metropolitan Coastal Basin & Upper Ridge Catchment',
    affectedAreas: [
      'Central Urban Wards 1 to 14',
      'Lowlands River Estuary Corridor',
      'Upper Reservoir Downstream Spillways',
      'Port Logistics Coastal Strip'
    ],
    expectedRainfall: '160 – 220 mm in next 24 Hours (Peak intensity > 70 mm/hr)',
    forecastPeriod: 'Next 24 Hours (Immediate Action Required)',
    issuedAt: '2026-08-30 08:30 AM (Updated 15 mins ago)',
    validUntil: '2026-08-31 08:30 AM',
    impacts: [
      'Severe urban waterlogging and submerged arterial underpasses',
      'River stage crossing extreme danger mark (5.45 m / 5.20 m baseline)',
      'Substantial traffic disruption and suspension of low-lying rail lines',
      'Backwater surge at stormwater outfalls during high tide'
    ],
    recommendedActions: [
      'Avoid all unnecessary travel; stay indoors on elevated floors',
      'Strictly avoid walking or driving through flooded roadways/underpasses',
      'Vulnerable residents in low-lying zones must relocate to designated emergency shelters',
      'Adhere strictly to official NDRF, SDRF, and Civil Defense advisories'
    ],
    issuingAuthority: 'State Meteorological Operations & Integrated Disaster Early Warning Center',
    alertIdCode: 'IMD-SDMA-EWS-2026-0830-RED',
    isLive: true
  },
  {
    id: 'ALERT-2026-ORG-002',
    title: '🟠 ORANGE ALERT: Heavy Downpour & River Stage Surge Watch',
    category: 'Flash Flood Watch',
    severity: 'orange',
    district: 'Southern River Delta',
    affectedAreas: [
      'Delta Basin Villages',
      'State Highway 7 Causeway',
      'Estuary Fish Landing Harbors'
    ],
    expectedRainfall: '115 – 150 mm in next 24 Hours',
    forecastPeriod: 'Next 18 Hours',
    issuedAt: '2026-08-30 07:00 AM',
    validUntil: '2026-08-31 01:00 AM',
    impacts: [
      'Moderate to heavy waterlogging in low-lying residential clusters',
      'Temporary inundation of causeways and culverts',
      'High surface runoff into river tributaries causing rapid surge'
    ],
    recommendedActions: [
      'Pre-position high-capacity dewatering pumps in vulnerable pockets',
      'Fishermen and small craft advised not to venture into estuary waters',
      'Monitor local civil defense radio and SMS bulletins'
    ],
    issuingAuthority: 'Regional Hydrological Warning Unit',
    alertIdCode: 'IMD-SDMA-EWS-2026-0830-ORG',
    isLive: true
  },
  {
    id: 'ALERT-2026-YEL-003',
    title: '🟡 YELLOW ADVISORY: Localized Waterlogging & Thunderstorm Squall',
    category: 'Urban Waterlogging Threat',
    severity: 'yellow',
    district: 'Central Industrial Corridor',
    affectedAreas: [
      'Industrial Sector 5 & 9 Drainage Outlets',
      'Freight Rail Underpasses'
    ],
    expectedRainfall: '60 – 90 mm in next 24 Hours',
    forecastPeriod: 'Next 12 Hours',
    issuedAt: '2026-08-30 06:15 AM',
    validUntil: '2026-08-30 06:15 PM',
    impacts: [
      'Localized water ponding in poorly drained road stretches',
      'Reduced visibility during sudden heavy squalls'
    ],
    recommendedActions: [
      'Drive with low-beam lights and maintain distance',
      'Clear perimeter storm grates to avoid localized blockages'
    ],
    issuingAuthority: 'Municipal Weather Operations Center',
    alertIdCode: 'IMD-SDMA-EWS-2026-0830-YEL',
    isLive: true
  }
];

export const DATA_SOURCES: DataSourceStatus[] = [
  {
    id: 'DS-SAT',
    name: 'Geostationary & Polar Meteorological Satellites',
    type: 'satellite',
    icon: 'Satellite',
    tag: 'INSAT-3DR / GOES-16 / Sentinel-3',
    description: 'High-frequency multispectral radiometric imaging providing cloud-top brightness temperatures, water vapor tracking, and convective cloud depth estimation.',
    provider: 'ISRO / NOAA / EUMETSAT Global Telemetry',
    updateFrequency: 'Every 10 Minutes',
    latencyMs: 140,
    status: 'Operational',
    activeNodes: 4,
    totalNodes: 4,
    metrics: [
      { label: 'Spatial Resolution', value: '1.0 km / pixel' },
      { label: 'Spectral Channels', value: '16 Multispectral Bands' },
      { label: 'Cloud Motion Vectors', value: '48,200 vectors/hr' },
      { label: 'Uptime', value: '99.98%' }
    ],
    technicalDetails: [
      'Thermal Infrared (TIR) band differential for convective storm cell tracking',
      'Hydro-estimator algorithm for instantaneous cloud-top rainfall rate',
      'Real-time automated parallax correction for coastal topography'
    ]
  },
  {
    id: 'DS-RADAR',
    name: 'Dual-Polarimetric Doppler Weather Radar (DWR)',
    type: 'radar',
    icon: 'Radio',
    tag: 'S-Band & X-Band Radar Network',
    description: 'Microwave radar reflectivity (dBZ), differential reflectivity (ZDR), and specific differential phase (KDP) for high-accuracy precipitation estimation and hydrometeor classification.',
    provider: 'National Weather Observation Division',
    updateFrequency: 'Every 3 Minutes (Rapid Volumetric Scan)',
    latencyMs: 85,
    status: 'Optimal',
    activeNodes: 6,
    totalNodes: 6,
    metrics: [
      { label: 'Radar Coverage', value: '250 km Radius / Radar' },
      { label: 'Volume Scan Rate', value: '14 Elevation Tilts / 3 min' },
      { label: 'Z-R Calibration', value: 'Pol-Z/KDP Optimized' },
      { label: 'Echo Intensity Max', value: '62.4 dBZ Recorded' }
    ],
    technicalDetails: [
      'Ground clutter filtering using spectral polarimetric algorithms',
      'Quantitative Precipitation Estimation (QPE) updated continuously at 500m grid',
      'Automated microburst and gust front detection engine'
    ]
  },
  {
    id: 'DS-STATIONS',
    name: 'Ground-Based Automated Weather Stations & IoT Gauges',
    type: 'station',
    icon: 'Thermometer',
    tag: '450+ High-Precision AWS & Tipping Bucket Gauges',
    description: 'Surface sensor array capturing real-time rainfall rate, 24h accumulation, air temperature, relative humidity, barometric pressure, wind vector, and river hydrometric levels.',
    provider: 'State Disaster Management Network & IoT Telemetry',
    updateFrequency: 'Every 60 Seconds',
    latencyMs: 45,
    status: 'Optimal',
    activeNodes: 442,
    totalNodes: 450,
    metrics: [
      { label: 'Tipping Accuracy', value: '0.1 mm Resolution' },
      { label: 'River Stage Gauges', value: '38 Ultrasonic Sensors' },
      { label: 'Transmission Mode', value: '4G LTE + Satellite Fallback' },
      { label: 'Field Reliability', value: '98.2%' }
    ],
    technicalDetails: [
      'Optical rain sensors paired with dual tipping buckets for zero-loss catch',
      'Solar-powered with 14-day internal lithium storage buffer',
      'Automated anomaly screening to filter physical blockage or bird interference'
    ]
  },
  {
    id: 'DS-NWP',
    name: 'Numerical Weather Prediction (NWP) Physics Models',
    type: 'nwp',
    icon: 'Cpu',
    tag: 'WRF-ARW 1km / ECMWF IFS / GFS Blended',
    description: 'High-resolution thermo-hydrodynamic numerical atmospheric simulations calculating mesoscale mass balance, moisture convergence, and boundary layer thermodynamics.',
    provider: 'High-Performance Supercomputing Weather Center',
    updateFrequency: 'Every 6 Hours (with 1-hr rapid assimilation)',
    latencyMs: 320,
    status: 'Operational',
    activeNodes: 128,
    totalNodes: 128,
    metrics: [
      { label: 'Model Grid Resolution', value: '1.2 km Nested Grid' },
      { label: 'Vertical Levels', value: '60 Atmospheric Levels' },
      { label: 'Assimilation Cycle', value: '3D-Var / EnKF Data Assim.' },
      { label: 'Forecast Horizon', value: '72 Hours Lead Time' }
    ],
    technicalDetails: [
      'Morrison 2-moment microphysics scheme for convective precipitation',
      'Noah-MP land surface model coupled with urban canopy modeling',
      'Continuous assimilation of local Doppler radar radial velocities'
    ]
  },
  {
    id: 'DS-AI',
    name: 'AI/ML Spatio-Temporal Prediction & Inundation Engine',
    type: 'ai_engine',
    icon: 'Sparkles',
    tag: 'Deep Neural Ensemble (ConvLSTM + Hydro-UNet)',
    description: 'Physics-informed deep learning models synthesizing satellite, radar nowcasts, IoT ground gauges, and digital elevation models (DEM) for rainfall nowcasting and 2D flood inundation depth mapping.',
    provider: 'Disaster AI Intelligence Core',
    updateFrequency: 'Continuous Real-Time Inference (< 15 sec)',
    latencyMs: 25,
    status: 'Optimal',
    activeNodes: 16,
    totalNodes: 16,
    metrics: [
      { label: 'Model Inference Time', value: '1.4 Seconds / Grid Frame' },
      { label: 'Nowcast Lead Time', value: '0 – 6 Hours Rapid + 24h Daily' },
      { label: 'Inundation Accuracy', value: '92.4% Verified CSI' },
      { label: 'Ensemble Members', value: '8 Deep Learning Architectures' }
    ],
    technicalDetails: [
      'Spatio-temporal optical flow with ConvLSTM memory units for cloud movement',
      'Hydrological routing using Shallow Water Equation (SWE) neural surrogates',
      'Dynamic thresholding with Bayesian Uncertainty Quantification'
    ]
  }
];

export const AI_MODELS: AIModelArchitecture[] = [
  {
    id: 'MODEL-CONVLSTM',
    name: 'RadarEcho-ConvLSTM (Spatio-Temporal Nowcaster)',
    category: 'Rainfall Nowcasting (0-3 Hours)',
    type: 'Convolutional Long Short-Term Memory Neural Network',
    inputSources: ['Doppler Radar Volumetric Scans (dBZ)', 'Satellite Infrared Imagery (TIR)', 'Ground AWS Rainfall Rates'],
    leadTime: '15 min to 180 min (15-min intervals)',
    spatialResolution: '500 meters grid',
    temporalResolution: '5 minutes',
    f1Score: 0.942,
    csiScore: 0.887,
    maeRainfallMm: 2.14,
    description: 'Captures spatial advection and temporal convective growth/decay cycles of storm cells to predict intense localized rainfall bursts up to 3 hours in advance.',
    workflowStep: 3
  },
  {
    id: 'MODEL-UNET-NWP',
    name: 'HydroPhysics-UNet (NWP + Multi-Sensor Fusion)',
    category: 'Short-Range Rainfall Forecast (3-24 Hours)',
    type: 'Physics-Informed Residual U-Net with Attention Gates',
    inputSources: ['WRF-ARW 1km Numerical Forecasts', 'Moisture Flux Convergence', 'Topographic DEM Elevation Grids', 'Historical AWS Series'],
    leadTime: '3 Hours to 24 Hours',
    spatialResolution: '1.0 km grid',
    temporalResolution: '1 Hour',
    f1Score: 0.918,
    csiScore: 0.841,
    maeRainfallMm: 4.80,
    description: 'Blends coarse numerical weather physics with hyper-local station feedback and terrain features to correct NWP spatial biases and predict 24-hour total rainfall accumulation.',
    workflowStep: 4
  },
  {
    id: 'MODEL-HYDRO-2D',
    name: 'InundationNet-2D (Hydrodynamic Surrogate Model)',
    category: 'Surface Flood & Water Depth Prediction',
    type: 'Graph Neural Network (GNN) + 2D Shallow Water Physics Surrogate',
    inputSources: ['Predicted Rainfall Intensities', 'LiDAR Digital Elevation Model (DEM)', 'Urban Drainage Network GeoJSON', 'River Stage Telemetry'],
    leadTime: '1 Hour to 12 Hours post-rainfall',
    spatialResolution: '10 meters (Urban street/ward level)',
    temporalResolution: '10 minutes',
    f1Score: 0.935,
    csiScore: 0.865,
    maeRainfallMm: 6.2, // representing depth error in cm
    description: 'Simulates street-level overland flow, drainage conduit surcharging, river overtopping, and low-lying ponding in real-time, predicting water depth down to 10cm accuracy.',
    workflowStep: 5
  },
  {
    id: 'MODEL-RISK-EVAL',
    name: 'DisasterRisk-XGBoost & Multi-Criteria Alert Engine',
    category: 'Early Warning & Risk Classification',
    type: 'Gradient Boosted Decision Trees + Bayesian Decision Rule',
    inputSources: ['Water Depth Predictions', 'Population Density Grids', 'Critical Infrastructure Assets', 'Road Inaccessibility Index'],
    leadTime: 'Continuous (Instantaneous on prediction update)',
    spatialResolution: 'Administrative Ward / District level',
    temporalResolution: 'Real-time',
    f1Score: 0.965,
    csiScore: 0.923,
    maeRainfallMm: 0.05,
    description: 'Translates raw hydrometeorological forecasts into actionable multi-tier warnings (Green/Yellow/Orange/Red) with automated impact matrices and emergency action triggers.',
    workflowStep: 6
  }
];

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
  {
    id: 'HIST-2023-CYCLONE',
    name: '2023 Severe Cyclonic Storm Michaung Inundation',
    date: 'Dec 03 – Dec 05, 2023',
    durationDays: 3,
    peakRainfall24hMm: 468.5,
    totalAccumulationMm: 684.0,
    affectedDistricts: ['Metropolitan Coastal Basin', 'Southern River Delta', 'Central Industrial Corridor'],
    maxInundationDepthM: 2.45,
    economicImpactEst: '$420 Million USD',
    meteorologicalCause: 'Slow-moving intense cyclonic storm stalling 90km off coastline with continuous convective band pumping moisture.',
    synopticPattern: 'Madden-Julian Oscillation (MJO) phase 3 with extreme sea surface temperatures (29.5°C) and strong low-level convergence.',
    aiForecastAccuracyRetrospective: 93.6
  },
  {
    id: 'HIST-2021-MONSOON',
    name: '2021 November Extreme Monsoonal Depression',
    date: 'Nov 07 – Nov 11, 2021',
    durationDays: 5,
    peakRainfall24hMm: 290.0,
    totalAccumulationMm: 540.2,
    affectedDistricts: ['Metropolitan Coastal Basin', 'Upper Ridge Catchment', 'Southern River Delta'],
    maxInundationDepthM: 1.85,
    economicImpactEst: '$260 Million USD',
    meteorologicalCause: 'Well-marked low-pressure area crossing near delta coast with widespread nocturnal mesoscale cloud clusters.',
    synopticPattern: 'Active Northeast Monsoon with anomalous easterly wave convergence along coastal trough.',
    aiForecastAccuracyRetrospective: 89.4
  },
  {
    id: 'HIST-2015-DELUGE',
    name: '2015 Historic Mega-Deluge & Reservoir Discharge Flood',
    date: 'Nov 30 – Dec 02, 2015',
    durationDays: 3,
    peakRainfall24hMm: 494.0,
    totalAccumulationMm: 1040.0,
    affectedDistricts: ['Metropolitan Coastal Basin', 'Upper Ridge Catchment', 'Southern River Delta', 'Central Industrial Corridor'],
    maxInundationDepthM: 3.80,
    economicImpactEst: '$3.0 Billion USD',
    meteorologicalCause: 'Super El-Niño year induced continuous stationary convective line delivering over 400mm in 14 hours over full catchment.',
    synopticPattern: 'Upper tropospheric divergence coupled with deep moisture feeder from Bay of Bengal.',
    aiForecastAccuracyRetrospective: 91.2
  },
  {
    id: 'HIST-2018-OCTOBER',
    name: '2018 Intense Flash Cloudburst Event',
    date: 'Oct 19, 2018',
    durationDays: 1,
    peakRainfall24hMm: 215.0,
    totalAccumulationMm: 228.0,
    affectedDistricts: ['Central Industrial Corridor', 'Metropolitan Coastal Basin'],
    maxInundationDepthM: 1.20,
    economicImpactEst: '$45 Million USD',
    meteorologicalCause: 'Hyper-localized thunderstorm cell forming over urban heat island within 45 minutes.',
    synopticPattern: 'High convective available potential energy (CAPE > 3200 J/kg) with sea breeze front collision.',
    aiForecastAccuracyRetrospective: 86.8
  }
];

export const HOURLY_FORECAST_SAMPLE: HourlyForecast[] = [
  { time: '12:00', timestamp: 1, rainfallMm: 38.5, cumulativeMm: 38.5, confidencePct: 96, rainProbabilityPct: 98, risk: 'high' },
  { time: '13:00', timestamp: 2, rainfallMm: 49.2, cumulativeMm: 87.7, confidencePct: 94, rainProbabilityPct: 99, risk: 'severe' },
  { time: '14:00', timestamp: 3, rainfallMm: 58.0, cumulativeMm: 145.7, confidencePct: 93, rainProbabilityPct: 99, risk: 'severe' },
  { time: '15:00', timestamp: 4, rainfallMm: 42.5, cumulativeMm: 188.2, confidencePct: 92, rainProbabilityPct: 95, risk: 'severe' },
  { time: '16:00', timestamp: 5, rainfallMm: 28.0, cumulativeMm: 216.2, confidencePct: 90, rainProbabilityPct: 90, risk: 'high' },
  { time: '17:00', timestamp: 6, rainfallMm: 18.5, cumulativeMm: 234.7, confidencePct: 88, rainProbabilityPct: 85, risk: 'moderate' },
  { time: '18:00', timestamp: 7, rainfallMm: 12.0, cumulativeMm: 246.7, confidencePct: 87, rainProbabilityPct: 75, risk: 'moderate' },
  { time: '19:00', timestamp: 8, rainfallMm: 8.5, cumulativeMm: 255.2, confidencePct: 85, rainProbabilityPct: 65, risk: 'low' },
  { time: '20:00', timestamp: 9, rainfallMm: 6.0, cumulativeMm: 261.2, confidencePct: 84, rainProbabilityPct: 55, risk: 'low' },
  { time: '21:00', timestamp: 10, rainfallMm: 4.5, cumulativeMm: 265.7, confidencePct: 83, rainProbabilityPct: 50, risk: 'low' },
  { time: '22:00', timestamp: 11, rainfallMm: 3.0, cumulativeMm: 268.7, confidencePct: 82, rainProbabilityPct: 40, risk: 'low' },
  { time: '23:00', timestamp: 12, rainfallMm: 2.0, cumulativeMm: 270.7, confidencePct: 80, rainProbabilityPct: 35, risk: 'low' }
];

export const DAILY_FORECAST_SAMPLE: DailyForecast[] = [
  { day: 'Today', date: 'Aug 30', maxRainfallMm: 195.0, expectedRainfallMm: 165.0, tempMaxC: 27, tempMinC: 23, floodRisk: 'severe', condition: 'Torrential Downpour / Red Alert' },
  { day: 'Tomorrow', date: 'Aug 31', maxRainfallMm: 120.0, expectedRainfallMm: 95.0, tempMaxC: 28, tempMinC: 24, floodRisk: 'high', condition: 'Heavy Monsoonal Showers' },
  { day: 'Monday', date: 'Sep 01', maxRainfallMm: 65.0, expectedRainfallMm: 45.0, tempMaxC: 30, tempMinC: 25, floodRisk: 'moderate', condition: 'Intermittent Rain / Squalls' },
  { day: 'Tuesday', date: 'Sep 02', maxRainfallMm: 28.0, expectedRainfallMm: 18.0, tempMaxC: 31, tempMinC: 26, floodRisk: 'low', condition: 'Scattered Showers' },
  { day: 'Wednesday', date: 'Sep 03', maxRainfallMm: 12.0, expectedRainfallMm: 8.0, tempMaxC: 32, tempMinC: 26, floodRisk: 'low', condition: 'Partly Cloudy' }
];

export function getRiskColorClass(risk: RiskLevel): {
  badge: string;
  text: string;
  bg: string;
  border: string;
  dot: string;
  iconBg: string;
} {
  switch (risk) {
    case 'severe':
      return {
        badge: 'bg-rose-950/80 text-rose-300 border-rose-600/60 ring-rose-500/30',
        text: 'text-rose-400',
        bg: 'bg-rose-950/40',
        border: 'border-rose-700/50',
        dot: 'bg-rose-500',
        iconBg: 'bg-rose-900/60 text-rose-300'
      };
    case 'high':
      return {
        badge: 'bg-amber-950/80 text-amber-300 border-amber-600/60 ring-amber-500/30',
        text: 'text-amber-400',
        bg: 'bg-amber-950/40',
        border: 'border-amber-700/50',
        dot: 'bg-amber-500',
        iconBg: 'bg-amber-900/60 text-amber-300'
      };
    case 'moderate':
      return {
        badge: 'bg-yellow-950/80 text-yellow-300 border-yellow-600/60 ring-yellow-500/30',
        text: 'text-yellow-400',
        bg: 'bg-yellow-950/40',
        border: 'border-yellow-700/50',
        dot: 'bg-yellow-400',
        iconBg: 'bg-yellow-900/60 text-yellow-300'
      };
    case 'low':
    default:
      return {
        badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-600/60 ring-emerald-500/30',
        text: 'text-emerald-400',
        bg: 'bg-emerald-950/40',
        border: 'border-emerald-700/50',
        dot: 'bg-emerald-400',
        iconBg: 'bg-emerald-900/60 text-emerald-300'
      };
  }
}

export const WEATHER_SCENARIOS = SCENARIOS;
export const HISTORICAL_FLOOD_EVENTS = HISTORICAL_EVENTS;
