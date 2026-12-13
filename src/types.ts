export type HealthCategory = 'Healthy' | 'Moderate' | 'Stressed';

export interface Field {
  id: string;
  name: string;
  region: string;
  crop: string;
  areaHectares: number;
  ndvi: number;
  category: HealthCategory;
  healthyPercentage: number;
  moderatePercentage: number;
  stressedPercentage: number;
  lastAnalyzed: string;
}

export interface NdviPoint {
  date: string;
  ndvi: number;
}

export interface PredictionResponse {
  field_name: string;
  ndvi: number;
  crop_health: string;
  healthy_percentage: number;
  stressed_percentage: number;
  recommendation: string;
}

export interface RecommendationItem {
  id: string;
  fieldId: string;
  fieldName: string;
  issue: string;
  reason: string;
  action: string;
  priority: 'High' | 'Medium' | 'Low';
  ndvi: number;
  category: HealthCategory;
  concerns: string[];
}
