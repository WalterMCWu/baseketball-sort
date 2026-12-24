'use strict';

function powerGap(teams) {
  if (teams.length === 0) {
    return 0;
  }

  let minPower = teams[0].totalPower;
  let maxPower = teams[0].totalPower;

  for (let i = 1; i < teams.length; i += 1) {
    const power = teams[i].totalPower;
    if (power < minPower) {
      minPower = power;
    }
    if (power > maxPower) {
      maxPower = power;
    }
  }

  return maxPower - minPower;
}

module.exports = { powerGap };
