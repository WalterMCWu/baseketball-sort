function powerGap(teams) {
  if (teams.length === 0) return 0;
  const powers = teams.map((team) => team.totalPower);
  return Math.max(...powers) - Math.min(...powers);
}

module.exports = { powerGap };
