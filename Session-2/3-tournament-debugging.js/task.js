function bestTwo(scores) {
  let first = 0;
  let second = 0;

  for (let i = 0; i < scores.length; i++) {
    const score = scores[i];

    if (score > first) {
      second = first;
      first = score;
    } else if (score > second) {
      second = score;
    }
  }

  return first + second;
}

function getWinner(players) {
  if (players.length === 0) return null;

  let winner = players[0];
  let bestTotal = bestTwo(winner.scores);

  for (let i = 1; i < players.length; i++) {
    const total = bestTwo(players[i].scores);

    if (total > bestTotal) {
      winner = players[i];
      bestTotal = total;
    }
  }

  return {
    name: winner.name,
    total: bestTotal,
    badge: getBadge(bestTotal),
  };
}

function getBadge(total) {
  return total >= 150 ? "Gold" : "Silver";
}

const players = [
  { name: "Sara", scores: [20, 100, 40] },
  { name: "Omar", scores: [80, 70, 30] },
  { name: "Lina", scores: [75, 75, 60] },
];

console.log("1. Best two");
console.log(bestTwo([60, 90, 80]));
console.log(bestTwo([95, 95, 10]));

console.log("2. Tie");
console.log(
  getWinner([
    { name: "Noor", scores: [85, 85, 20] },
    { name: "Ali", scores: [85, 85, 10] },
  ]),
);

console.log("3. Badge");
console.log(getBadge(149));
console.log(getBadge(150));
console.log(getBadge(151));

console.log("4. Tournament");
console.log(getWinner(players));
console.log(getWinner([]));
