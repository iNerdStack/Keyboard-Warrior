import { describe, expect, it } from 'vitest';
import { useTimerFormat } from '../../composables/useFormatTimer';

describe('useTimerFormat', () => {
  it('formats seconds as mm:ss', () => {
    expect(useTimerFormat(18)).toBe('00:18');
  });
});
