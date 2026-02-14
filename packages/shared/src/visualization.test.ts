import { describe, expect, it } from 'vitest';
import { simulateVisualizationLifecycle } from './visualization';

describe('simulateVisualizationLifecycle', () => {
  it('moves from pending to processing to complete', () => {
    const start = 1000;
    expect(simulateVisualizationLifecycle(start, 1200)).toBe('pending');
    expect(simulateVisualizationLifecycle(start, 3000)).toBe('processing');
    expect(simulateVisualizationLifecycle(start, 6000)).toBe('complete');
  });
});
