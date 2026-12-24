const { test } = require('node:test');
const assert = require('node:assert/strict');
const { powerGap } = require('./teamPower');

test('powerGap returns max totalPower minus min totalPower for unordered teams', () => {
  const teams = [{ totalPower: 30 }, { totalPower: 90 }, { totalPower: 10 }, { totalPower: 50 }];
  assert.equal(powerGap(teams), 80);
});

test('powerGap returns 0 for an empty array', () => {
  assert.equal(powerGap([]), 0);
});

test('powerGap returns 0 for a single team', () => {
  assert.equal(powerGap([{ totalPower: 42 }]), 0);
});
