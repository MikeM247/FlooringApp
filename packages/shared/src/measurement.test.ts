import { describe, expect, it } from 'vitest';
import { computeMeasurement } from './measurement';

describe('computeMeasurement', () => {
  it('computes area, perimeter and waste totals', () => {
    const result = computeMeasurement({
      polygon: [
        { x: 0, y: 0 },
        { x: 400, y: 0 },
        { x: 400, y: 300 },
        { x: 0, y: 300 },
      ],
      calibration: { pixels: 100, meters: 1 },
      wastePercent: 10,
    });

    expect(result.areaSqM).toBeCloseTo(12, 5);
    expect(result.perimeterM).toBeCloseTo(14, 5);
    expect(result.areaWithWasteSqM).toBeCloseTo(13.2, 5);
  });
});
