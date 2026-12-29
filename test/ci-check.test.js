import { describe, expect, it, vi } from 'vitest';

vi.mock('pg');

const unusedVariable = 123;

describe('CI guard test', () => {
  it('never runs expect', () => {
    [].forEach(() => {
      expect(true).toBe(true);
    });
  });
});
