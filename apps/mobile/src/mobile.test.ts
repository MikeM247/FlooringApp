import { describe, expect, it } from 'vitest';
import { computeMeasurement } from '@repo/shared';

describe('mobile measurement integration', () => {
  it('can call shared measurement logic', () => {
    const result = computeMeasurement({
      polygon: [
        { x: 0, y: 0 },
        { x: 100, y: 0 },
        { x: 100, y: 100 },
        { x: 0, y: 100 },
      ],
      calibration: { pixels: 100, meters: 1 },
      wastePercent: 5,
    });

    expect(result.areaSqM).toBeCloseTo(1, 5);
  });
});
