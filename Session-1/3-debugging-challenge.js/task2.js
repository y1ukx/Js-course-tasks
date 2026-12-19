function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);
  if (points < 0 || points > 100) return null;
  let bonus = 0;
  if (hasBonus) {
    bonus = 5;
  }
  const total = points + bonus;
  if (total >= 90 && solved === 5) {
    return "Finalist";
  }
  if (total >= 60 && solved >= 3) {
    return "Qualified";
  }

  return "Eliminated";
}
console.log(classifyPlayer("85", 5, true));
console.log(classifyPlayer("85", 5, false));
console.log(classifyPlayer("55", 3, true));
console.log(classifyPlayer("55", 3, false));
console.log(classifyPlayer("90", 4, false));
console.log(classifyPlayer("95", 2, false));
console.log(classifyPlayer("100", 5, true));
console.log(classifyPlayer("0", 0, false));
console.log(classifyPlayer("-1", 5, true));
console.log(classifyPlayer("101", 5, false));

console.log(classifyPlayer("89", 5, true));

console.log(classifyPlayer("59", 3, true));

console.log(classifyPlayer("15", 2, true));