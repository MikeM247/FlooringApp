import type { Point, VisualizationStatus } from './types';

export function buildTexturePreviewStyle(textureUrl: string, maskPolygon: Point[]): string {
  const clipPath = maskPolygon.map((point) => `${point.x}% ${point.y}%`).join(', ');
  return `background-image:url(${textureUrl});background-size:cover;clip-path:polygon(${clipPath});`;
}

export function simulateVisualizationLifecycle(createdAtMs: number, nowMs: number): VisualizationStatus {
  const elapsed = nowMs - createdAtMs;
  if (elapsed > 4000) return 'complete';
  if (elapsed > 1500) return 'processing';
  return 'pending';
}
