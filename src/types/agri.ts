export type Language = 'en' | 'te' | 'hi';

export type SeverityLevel = 'low' | 'moderate' | 'high';

export interface ConfidenceFeature {
  feature: string;
  impact: number; // e.g. 45 (%)
  description: string;
}

export interface ActionWindow {
  recommendedTime: string; // e.g. "Tomorrow, 7:00 AM – 10:00 AM"
  dateLabel: string; // e.g. "Tomorrow"
  timeWindow: string; // e.g. "7:00 AM - 10:00 AM"
  reasoning: string;
  weatherRiskLevel: SeverityLevel;
  weatherRiskNote: string;
}

export interface CropDiagnosis {
  id: string;
  cropName: string;
  diseaseName: string;
  scientificName?: string;
  confidence: number; // e.g. 91
  severity: SeverityLevel;
  symptoms: string[];
  immediateActions: string[];
  treatment: {
    organic: string[];
    chemical: string[];
  };
  confidenceFeatures: ConfidenceFeature[];
  riskFactors: string[];
  weatherInteraction: string;
  actionWindow: ActionWindow;
  imageUrl: string;
  scannedAt: string;
  healthScore: number; // 0 - 100
}

export interface ForecastDay {
  day: string;
  highTemp: number;
  lowTemp: number;
  condition: string;
  rainProb: number;
  humidity: number;
  icon: 'sun' | 'cloud' | 'rain' | 'cloud-sun';
}

export interface WeatherInfo {
  locationName: string;
  state: string;
  temperature: number;
  condition: string;
  humidity: number;
  rainProbability: number;
  windSpeed: number;
  uvIndex: number;
  forecast: ForecastDay[];
  isSimulated: boolean;
  lastUpdated: string;
}

export interface CropItem {
  id: string;
  name: string;
  variety: string;
  growthStage: string;
  healthStatus: 'Healthy' | 'Needs Attention' | 'At Risk';
  diseaseRisk: 'Low' | 'Moderate' | 'High';
  lastScanDate: string;
  plantedDate: string;
  acreage: number;
  imageUrl?: string;
}

export interface DiseaseRiskItem {
  id: string;
  riskType: string;
  level: SeverityLevel;
  reason: string;
  score: number;
  affectedCrops: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedActions?: string[];
}

export interface SmartAlert {
  id: string;
  type: 'warning' | 'info' | 'success' | 'danger';
  title: string;
  message: string;
  timestamp: string;
}

export interface DemoScenario {
  id: string;
  name: string;
  crop: string;
  disease: string;
  severity: SeverityLevel;
  imageUrl: string;
  description: string;
  diagnosis: CropDiagnosis;
}
