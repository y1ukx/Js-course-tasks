function findBalancedTeam(levels, teamSize) {
  if (teamSize < 2 || teamSize > levels.length) {
    return null;
  }

  const sortedLevels = [...levels];

  sortedLevels.sort((a, b) => a - b);

  let bestTeam = [];
  let bestDifference = null;
  let bestTotal = 0;

  for (let i = 0; i <= sortedLevels.length - teamSize; i++) {
    let team = [];
    let total = 0;

    for (let j = i; j < i + teamSize; j++) {
      team.push(sortedLevels[j]);
      total += sortedLevels[j];
    }

    let difference = team[teamSize - 1] - team[0];

    if (
      bestDifference === null ||
      difference < bestDifference ||
      (difference === bestDifference && total > bestTotal)
    ) {
      bestTeam = team;
      bestDifference = difference;
      bestTotal = total;
    }
  }

  return {
    team: bestTeam,
    difference: bestDifference,
    total: bestTotal,
  };
}

const levels = [91, 54, 70, 90, 55, 100, 56, 92];
console.log(findBalancedTeam(levels, 3));

console.log(findBalancedTeam([80, 95, 80, 100, 80], 3));

console.log(findBalancedTeam([10, 12, 50, 52], 2));

console.log(findBalancedTeam([5, 10, 15, 20, 25], 3));
console.log(findBalancedTeam([40, 40, 50, 50], 2));
console.log(findBalancedTeam([10, 20], 3));
