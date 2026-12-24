/**
 * Returns the gap between the strongest and weakest team.
 * @param {{ totalPower: number }[]} teams
 * @returns {number} Max totalPower minus min totalPower, or 0 when teams is empty.
 */
function powerGap(teams) {
  if (teams.length === 0) return 0;
  const powers = teams.map((team) => team.totalPower);
  return Math.max(...powers) - Math.min(...powers);
}

module.exports = { powerGap };
