const { test } = require('node:test');
const assert = require('node:assert/strict');
const teamPower = require('./teamPower');

test('teamPower exports powerGap through module.exports', () => {
  assert.equal(typeof teamPower.powerGap, 'function');
});

test('powerGap returns 0 for an empty array', () => {
  assert.equal(teamPower.powerGap([]), 0);
});

test('powerGap returns the max totalPower minus the min totalPower', () => {
  const teams = [{ totalPower: 30 }, { totalPower: 10 }, { totalPower: 50 }];
  assert.equal(teamPower.powerGap(teams), 40);
});

test('powerGap returns 0 for a single team', () => {
  assert.equal(teamPower.powerGap([{ totalPower: 25 }]), 0);
});
