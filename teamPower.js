/**
 * Returns the difference between the highest and lowest totalPower among teams.
 * @param {{ totalPower: number }[]} teams
 * @returns {number} 0 when teams is empty.
 */
function powerGap(teams) {
  if (teams.length === 0) return 0;
  const powers = teams.map((team) => team.totalPower);
  return Math.max(...powers) - Math.min(...powers);
}

module.exports = { powerGap };
