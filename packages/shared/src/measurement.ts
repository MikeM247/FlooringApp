import type { MeasurementResult, Point } from './types';

export function computePolygonAreaPixels(points: Point[]): number {
  if (points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const current = points[i]!;
    const next = points[(i + 1) % points.length]!;
    sum += current.x * next.y - next.x * current.y;
  }
  return Math.abs(sum) / 2;
}

export function computePerimeterPixels(points: Point[]): number {
  if (points.length < 2) return 0;
  let total = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i]!;
    const b = points[(i + 1) % points.length]!;
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}

export function calibrationMetersPerPixel(pixels: number, meters: number): number {
  return meters / pixels;
}

export function computeMeasurement(input: {
  polygon: Point[];
  calibration: { pixels: number; meters: number };
  wastePercent: number;
}): MeasurementResult {
  const mpp = calibrationMetersPerPixel(input.calibration.pixels, input.calibration.meters);
  const areaSqM = computePolygonAreaPixels(input.polygon) * mpp * mpp;
  const perimeterM = computePerimeterPixels(input.polygon) * mpp;
  const areaWithWasteSqM = areaSqM * (1 + input.wastePercent / 100);

  return {
    areaSqM,
    perimeterM,
    wastePercent: input.wastePercent,
    areaWithWasteSqM,
  };
}
