import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy Gemini AI initialization helper
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
}

// REST API Endpoints for Disaster Weather Platform
app.get('/api/health', (req, res) => {
  res.json({
    status: 'operational',
    service: 'AI/ML Heavy Rainfall & Inundation Early Warning API',
    uptimeSeconds: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Dynamic AI Meteorological Advisory Endpoint powered by Gemini (or fallback if key not configured)
app.post('/api/ai/meteorological-advisory', async (req, res) => {
  try {
    const { district, rainfallMmHr, accumulated24hMm, riverStageM, riskLevel, scenarioName } = req.body;
    const ai = getGeminiClient();

    if (ai) {
      const prompt = `You are the Chief Hydrometeorological Intelligence Officer for a State Disaster Management Authority.
Provide a concise, highly professional 3-bullet emergency tactical briefing and warning advisory based on the following real-time parameters:
- District/Region: ${district || 'Metropolitan Coastal Basin'}
- Current Rainfall Rate: ${rainfallMmHr || 48.5} mm/hr
- 24-Hour Accumulated Rainfall: ${accumulated24hMm || 164.2} mm
- River Stage Water Level: ${riverStageM || 4.82} meters
- Current Assessed Flood Risk: ${riskLevel || 'severe'}
- Synoptic Scenario: ${scenarioName || 'Deep Convective Cloudburst'}

Structure your response with:
1. SYNOPTIC ASSESSMENT: Key meteorological risk factor and short-term evolution.
2. HYDROLOGIC & INUNDATION THREAT: Low-lying wards, drainage choke points, and water depth expectation.
3. TACTICAL DISASTER MITIGATION ACTION: Direct instructions for emergency responders, evacuation priority, and public safety.

Keep it strictly factual, professional, authoritative, and under 150 words.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return res.json({
        success: true,
        advisoryText: response.text || 'Advisory synthesized from multi-sensor AI forecast.',
        generatedAt: new Date().toISOString(),
        isAiGenerated: true
      });
    }

    // Fallback rule-based synthetic tactical advisory
    const fallbackAdvisory = `SYNOPTIC ASSESSMENT: Radar-derived convective cell moving ENE at 24 km/h with core reflectivity of 58 dBZ delivering intense rainfall rate of ${rainfallMmHr || 48.5} mm/hr.
HYDROLOGIC & INUNDATION THREAT: River stage is at ${riverStageM || 4.82}m, exceeding the critical danger mark. Urban runoff coefficient > 0.85 with projected street inundation depths of 60–125 cm in low-lying sectors.
TACTICAL MITIGATION ACTION: Enforce mandatory evacuation in identified red-zone floodplains, mobilize 350+ heavy dewatering pumps at major subway and hospital underpasses, and maintain live coordination with SDRF/NDRF task forces.`;

    res.json({
      success: true,
      advisoryText: fallbackAdvisory,
      generatedAt: new Date().toISOString(),
      isAiGenerated: false
    });
  } catch (error: any) {
    console.error('Error generating AI advisory:', error);
    res.json({
      success: true,
      advisoryText: 'High probability of severe localized waterlogging and flash river surge across low-lying catchments over the next 4–6 hours. Emergency response teams placed on Level-4 Red Alert.',
      generatedAt: new Date().toISOString(),
      isAiGenerated: false
    });
  }
});

// Telemetry status endpoint
app.get('/api/telemetry/sources', (req, res) => {
  res.json({
    satellites: { active: 4, total: 4, status: 'Optimal', latency: '140ms' },
    radars: { active: 6, total: 6, status: 'Optimal', latency: '85ms' },
    weatherStations: { active: 442, total: 450, status: 'Optimal', latency: '45ms' },
    nwpSupercomputingNodes: { active: 128, total: 128, status: 'Operational', latency: '320ms' },
    aiPredictionInferenceEngines: { active: 16, total: 16, status: 'Online (<1.4s)', latency: '25ms' }
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AI Early Warning & Inundation System server running on http://localhost:${PORT}`);
  });
}

startServer();
