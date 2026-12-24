'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { powerGap } = require('./teamPower');

// Spec clauses:
// 1. teamPower.js (CommonJS) exports powerGap(teams)
// 2. teams is [{ totalPower: number }] -> returns max(totalPower) - min(totalPower)
// 3. empty array -> returns 0
describe('powerGap', () => {
  it('returns 0 for an empty array', () => {
    assert.strictEqual(powerGap([]), 0);
  });

  it('returns max totalPower minus min totalPower for multiple teams', () => {
    const teams = [
      { totalPower: 120 },
      { totalPower: 45 },
      { totalPower: 300 },
      { totalPower: 180 },
    ];
    assert.strictEqual(powerGap(teams), 255);
  });

  it('returns 0 for a single team', () => {
    assert.strictEqual(powerGap([{ totalPower: 75 }]), 0);
  });

  it('returns 0 when all teams have the same totalPower', () => {
    const teams = [
      { totalPower: 50 },
      { totalPower: 50 },
      { totalPower: 50 },
    ];
    assert.strictEqual(powerGap(teams), 0);
  });

  it('handles zero, negative, and decimal totalPower values', () => {
    const teams = [
      { totalPower: -10.5 },
      { totalPower: 0 },
      { totalPower: 14.5 },
    ];
    assert.strictEqual(powerGap(teams), 25);
  });
});
