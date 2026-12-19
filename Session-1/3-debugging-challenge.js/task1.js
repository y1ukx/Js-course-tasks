function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);
  if (points < 0 && points > 100) return null;
  let bonus = 0;
  if (hasBonus) {
    let bonus = 5;
  }
  const total = pointsText + bonus;
  if (total >= 60 || solved >= 3) {
    return "Qualified";
  }
  if (total >= 90 && solved === 5) {
    return "Finalist";
  }
  console.log("Eliminated");
}

console.log(classifyPlayer("85", 5, true)); //"Qualified"
console.log(classifyPlayer("0", 2, false)); //"Eliminated"
console.log(classifyPlayer("55", 3, false)); // "Eliminated"
console.log(classifyPlayer("101", 5, false)); // "Qualified"
console.log(classifyPlayer("95", 5, false)); //"Qualified"

// Line 3
// The first logical error is that the number of points cannot be less than zero
// and greater than 100 at the same time. Using AND is incorrect; OR should be used instead.

// Line 6
// pointsText is used instead of points, which is incorrect because we already
// converted the string into a number and should use the converted value.

// Line 8
// bonus was already declared before the condition, so declaring it again
// using let inside the condition is incorrect.

// Line 9
// The condition is incorrect. AND should be used instead of OR because,
// according to the problem requirements, the player must score at least 60 points
// and solve more than 3 problems.

// Line 15
// Use return instead of console.log.

// The logical order should be to check for "Finalist" before "Qualified"
// because a player might meet the qualification conditions but actually deserve
// the higher classification of "Finalist".
