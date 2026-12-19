function createPlaylist(durations, maxDuration = 20) {
  // Here is the first mistake: the problem statement mentions that we must preserve the original array.
  // Using this method would affect the original array, so we use ... to create a copy
  // without modifying the original array.
  const sorted = [...durations];

  // Here is the second mistake: we are sorting the array without specifying a sorting condition.
  // JavaScript will treat the array elements as strings, which can result in incorrect sorting.
  sorted.sort((a, b) => a - b);

  // According to the problem statement, the condition should be greater than or equal to
  // the entered value, not strictly greater than it.
  const selected = sorted.filter((duration) => duration <= maxDuration);

  // Here is the third mistake: we used Arrow Functions with curly braces,
  // so we must use return; otherwise, nothing will be returned.
  // Alternatively, we can remove the curly braces and it will work correctly.
  const totalMinutes = selected.reduce(
    (total, duration) => total + duration,
    0,
  );

  return { selected, totalMinutes };
}

const durations = [12, 4, 20, 9, 25, 4];
console.log(createPlaylist(durations));
console.log(durations);

console.log(createPlaylist([10, 2, 5, 30], 10));
console.log(createPlaylist([25, 30, 40], 20));
console.log(createPlaylist([8, 8, 8], 8));
console.log([]);
console.log(createPlaylist([100, 5, 20, 3]));