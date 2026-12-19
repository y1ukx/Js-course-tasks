function rewardsReport(calculatePoints, ...purchases) {
  const isAcceptable = (amount) => amount > 0;

  const Acceptable = purchases.filter(isAcceptable);
  const points = Acceptable.map((amount) => calculatePoints(amount));
  const total = points.reduce((sum, point) => sum + point, 0);
  return {
    points: points,
    totalPoints: total,
    validPurchases: Acceptable.length,
  };
}

const standard = (amount) => amount;
const special = (amount) => (amount >= 50 ? amount * 2 : amount);

console.log(rewardsReport(standard, 10, 20, 50));
console.log(rewardsReport(special, -10, 0, -50));