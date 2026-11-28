import { describe, expect, it } from 'vitest';
import { formatMinutes } from './format.js';

describe('formatMinutes', () => {
  it('shows minutes only below one hour', () => {
    expect(formatMinutes(55)).toBe('55 min');
  });

  it('shows hours and minutes for dungeon times', () => {
    expect(formatMinutes(75)).toBe('1h 15 min');
  });

  it('omits zero minutes on exact hours', () => {
    expect(formatMinutes(60)).toBe('1h');
  });

  it('omits zero hours at zero minutes', () => {
    expect(formatMinutes(0)).toBe('0 min');
  });
});
