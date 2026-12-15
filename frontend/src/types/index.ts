export type RiskLevel = "stable" | "moderate" | "significant";

export interface Region {
  id: string;
  name: string;
  location: string;
  coordinates: [number, number];
  deformationRate: number;
  acceleration: number;
  classification: RiskLevel;
  screeningScore: number;
  coherence: number;
  lastAnalyzed: string;
}

export interface TimeMeasurement {
  date: string;
  displacement: number;
  baseline: number;
}

export interface ActivityRecord {
  id: string;
  regionId: string;
  region: string;
  code: string;
  deformationRate: number;
  classification: RiskLevel;
  timestamp: string;
}

export interface DataSource {
  id: string;
  name: string;
  provider: string;
  status: "ready" | "processing" | "offline";
  type: string;
  coverage: string;
  units: string;
  cadence: string;
  synthetic: boolean;
  updatedAt: string;
}

// ML Anomaly Screening Response

export type AnomalyClassification =
  | "anomaly"
  | "elevated"
  | "typical";

export interface AnomalyFeatures {
  deformationRate: number;
  acceleration: number;
  coherence: number;
}

export interface AiScreeningResult {
  regionId: string;
  regionName: string;
  anomalyScore: number;
  modelPrediction: "anomaly" | "normal";
  classification: AnomalyClassification;
  features: AnomalyFeatures;
  insights: string[];
  model: string;
  dataset: string;
  interpretation: string;
}
export interface InSARHotspot {
  clusterId: number;
  pixels: number;
  meanResidualLosCm: number;
  peakAbsoluteLosCm: number;
  meanCoherence: number;
  latitude: number;
  longitude: number;
  signalType: string;
  datePair: string;
  status: string;
}

export interface InSARResponse {
  source: string;
  area: string;
  datePair: string;
  intervalDays: number;
  measurementType: string;
  unit: string;
  totalHotspots: number;
  status: string;
  scientificNote: string;
  hotspots: InSARHotspot[];
}