function bestStudySession(durations, availableTime) {
  let bestStart = -1;
  let bestCount = 0;
  let bestMinutes = 0;

  for (let i = 0; i < durations.length; i++) {
    let sum = 0;

    for (let j = i; j < durations.length; j++) {
      sum += durations[j];

      if (sum > availableTime) {
        break;
      }

      let count = j - i + 1;

      if (count > bestCount || (count === bestCount && sum > bestMinutes)) {
        bestStart = i;
        bestCount = count;
        bestMinutes = sum;
      }
    }
  }

  if (bestStart === -1) {
    return null;
  }

  return {
    start: bestStart + 1,
    end: bestStart + bestCount,
    count: bestCount,
    minutes: bestMinutes,
  };
}
const durations = [20, 10, 15, 5, 25, 10];
const availableTime = 40;

const result = bestStudySession(durations, availableTime);

console.log(result);

console.log(bestStudySession([20, 20, 60, 5, 5, 5], 40));

console.log(bestStudySession([10, 20, 10, 20], 30));

console.log(bestStudySession([5, 50, 5], 10));

console.log(bestStudySession([12, 8, 10], 30));

console.log(bestStudySession([10, 15, 20], 9));

console.log(bestStudySession([], 30));

console.log(bestStudySession([5, 5, 5, 5], 10));

console.log(bestStudySession([7, 8, 9], 15));

console.log(bestStudySession([3, 3, 3], 0));