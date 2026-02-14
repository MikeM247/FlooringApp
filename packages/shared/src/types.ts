export type Role = 'customer' | 'admin';

export interface Point {
  x: number;
  y: number;
}

export interface MeasurementResult {
  areaSqM: number;
  perimeterM: number;
  wastePercent: number;
  areaWithWasteSqM: number;
}

export type VisualizationStatus = 'pending' | 'processing' | 'complete';

export interface VisualizationResult {
  previewUrl: string;
  outputUrl?: string;
  status: VisualizationStatus;
}
