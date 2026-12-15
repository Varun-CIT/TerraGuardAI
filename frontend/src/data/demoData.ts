import type { ActivityRecord, DataSource, Region, TimeMeasurement } from "../types";

export const regions: Region[] = [
  { id: "sj-042", name: "San Joaquin Basin", location: "California, USA", coordinates: [35.37, -119.02], deformationRate: -18.4, acceleration: -3.2, classification: "significant", screeningScore: 94, coherence: 0.82, lastAnalyzed: "2025-07-08T14:32:00Z" },
  { id: "cv-119", name: "Central Valley North", location: "California, USA", coordinates: [38.05, -121.4], deformationRate: -7.2, acceleration: -0.8, classification: "moderate", screeningScore: 88, coherence: 0.79, lastAnalyzed: "2025-07-08T13:58:00Z" },
  { id: "mj-004", name: "Mojave Sector 04", location: "California, USA", coordinates: [34.76, -116.08], deformationRate: -1.3, acceleration: 0.1, classification: "stable", screeningScore: 91, coherence: 0.86, lastAnalyzed: "2025-07-08T12:04:00Z" },
  { id: "st-061", name: "Salton Trough", location: "California, USA", coordinates: [33.32, -115.83], deformationRate: -5.8, acceleration: -0.6, classification: "moderate", screeningScore: 87, coherence: 0.76, lastAnalyzed: "2025-07-08T09:25:00Z" },
  { id: "sf-028", name: "Sierra Foothills", location: "California, USA", coordinates: [37.28, -120.12], deformationRate: 0.6, acceleration: 0.0, classification: "stable", screeningScore: 96, coherence: 0.89, lastAnalyzed: "2025-07-07T21:44:00Z" },
  { id: "tl-087", name: "Tulare Sub-basin", location: "California, USA", coordinates: [36.08, -119.32], deformationRate: -14.1, acceleration: -2.1, classification: "significant", screeningScore: 92, coherence: 0.81, lastAnalyzed: "2025-07-07T18:12:00Z" },
  { id: "im-033", name: "Imperial Valley", location: "California, USA", coordinates: [32.79, -115.57], deformationRate: -4.2, acceleration: -0.3, classification: "moderate", screeningScore: 84, coherence: 0.74, lastAnalyzed: "2025-07-07T15:42:00Z" },
  { id: "co-014", name: "Coachella Basin", location: "California, USA", coordinates: [33.72, -116.22], deformationRate: -2.0, acceleration: -0.1, classification: "stable", screeningScore: 90, coherence: 0.83, lastAnalyzed: "2025-07-07T11:18:00Z" },
];

const baseMeasurements: TimeMeasurement[] = [
  { date: "Jan 2024", displacement: -1.1, baseline: -0.7 }, { date: "Mar 2024", displacement: -2.4, baseline: -1.2 },
  { date: "May 2024", displacement: -3.8, baseline: -1.8 }, { date: "Jul 2024", displacement: -5.2, baseline: -2.4 },
  { date: "Sep 2024", displacement: -7.1, baseline: -3.1 }, { date: "Nov 2024", displacement: -8.4, baseline: -3.7 },
  { date: "Jan 2025", displacement: -10.7, baseline: -4.4 }, { date: "Mar 2025", displacement: -12.1, baseline: -5.0 },
  { date: "May 2025", displacement: -15.3, baseline: -5.8 }, { date: "Jul 2025", displacement: -18.4, baseline: -6.6 },
];

export function getMeasurements(regionId: string): TimeMeasurement[] {
  const region = regions.find((item) => item.id === regionId) ?? regions[0];
  const scale = Math.max(0.08, Math.abs(region.deformationRate) / 18.4);
  const direction = region.deformationRate >= 0 ? -1 : 1;
  return baseMeasurements.map((item) => ({
    ...item,
    displacement: Number((item.displacement * scale * direction).toFixed(1)),
    baseline: Number((item.baseline * Math.max(scale, 0.35) * direction).toFixed(1)),
  }));
}

export const activities: ActivityRecord[] = [
  { id: "a1", regionId: "sj-042", region: "San Joaquin Basin", code: "SJ-042", deformationRate: -18.4, classification: "significant", timestamp: "2025-07-08T14:32:00Z" },
  { id: "a2", regionId: "cv-119", region: "Central Valley North", code: "CV-119", deformationRate: -7.2, classification: "moderate", timestamp: "2025-07-08T13:58:00Z" },
  { id: "a3", regionId: "mj-004", region: "Mojave Sector 04", code: "MJ-004", deformationRate: -1.3, classification: "stable", timestamp: "2025-07-08T12:04:00Z" },
  { id: "a4", regionId: "tl-087", region: "Tulare Sub-basin", code: "TL-087", deformationRate: -14.1, classification: "significant", timestamp: "2025-07-08T09:32:00Z" },
  { id: "a5", regionId: "st-061", region: "Salton Trough", code: "ST-061", deformationRate: -5.8, classification: "moderate", timestamp: "2025-07-07T22:15:00Z" },
  { id: "a6", regionId: "sf-028", region: "Sierra Foothills", code: "SF-028", deformationRate: 0.6, classification: "stable", timestamp: "2025-07-07T18:45:00Z" },
  { id: "a7", regionId: "im-033", region: "Imperial Valley", code: "IM-033", deformationRate: -4.2, classification: "moderate", timestamp: "2025-07-07T15:42:00Z" },
];

export const dataSources: DataSource[] = [
  { id: "insar-los", name: "InSAR LOS Velocity Mosaic", provider: "TerraGuard demonstration pipeline", status: "ready", type: "Raster velocity field", coverage: "California demonstration extent", units: "mm/year", cadence: "Synthetic 12-day revisit", synthetic: true, updatedAt: "2025-07-08T12:00:00Z" },
  { id: "timeseries", name: "Persistent Scatterer Time Series", provider: "TerraGuard demonstration pipeline", status: "ready", type: "Point displacement series", coverage: "248 synthetic regions", units: "millimeters", cadence: "Synthetic 12-day revisit", synthetic: true, updatedAt: "2025-07-08T12:00:00Z" },
  { id: "dem", name: "Terrain Reference Model", provider: "Open topographic demonstration data", status: "ready", type: "Elevation raster", coverage: "Regional", units: "meters above ellipsoid", cadence: "Static reference", synthetic: false, updatedAt: "2025-06-21T00:00:00Z" },
  { id: "screening", name: "AI Screening Output", provider: "TerraGuard AI demonstration model", status: "processing", type: "Preliminary classification", coverage: "Monitored regions", units: "0–100 screening score", cadence: "Per analysis cycle", synthetic: true, updatedAt: "2025-07-08T14:32:00Z" },
];

export const portfolioSummary = { monitored: 248, averageRate: -6.8, anomalies: 37, highRisk: 12, stable: 168, moderate: 68, significant: 12 };
