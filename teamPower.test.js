const test = require('node:test');
const assert = require('node:assert/strict');
const { powerGap } = require('./teamPower');

test('returns max totalPower minus min totalPower', () => {
  const teams = [{ totalPower: 30 }, { totalPower: 100 }, { totalPower: 55 }];
  assert.equal(powerGap(teams), 70);
});

test('returns 0 for an empty array', () => {
  assert.equal(powerGap([]), 0);
});

test('returns 0 for a single team', () => {
  assert.equal(powerGap([{ totalPower: 42 }]), 0);
});

test('handles negative totalPower values', () => {
  assert.equal(powerGap([{ totalPower: -10 }, { totalPower: 5 }]), 15);
});
