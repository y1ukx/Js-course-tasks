function minBoxes(items, largeBoxes, smallBoxes) {
  if (items === 0) {
    return 0;
  }

  let maxLarge = items / 5;

  if (maxLarge > largeBoxes) {
    maxLarge = largeBoxes;
  }

  let large = maxLarge - (maxLarge % 1);

  let small = (items - large * 5) / 3;

  if (small % 1 === 0 && small <= smallBoxes) {
    return large + small;
  }

  large = large - 1;
  small = (items - large * 5) / 3;

  if (large >= 0 && small % 1 === 0 && small <= smallBoxes) {
    return large + small;
  }

  large = large - 1;
  small = (items - large * 5) / 3;

  if (large >= 0 && small % 1 === 0 && small <= smallBoxes) {
    return large + small;
  }

  return -1;
}
console.log(minBoxes(0, 2, 3));
console.log(minBoxes(15, 3, 5));
console.log(minBoxes(11, 2, 2));
console.log(minBoxes(12, 2, 4));
console.log(minBoxes(14, 3, 3));
console.log(minBoxes(19, 4, 3));

console.log(minBoxes(24, 4, 2));
console.log(minBoxes(25, 2, 6));
console.log(minBoxes(7, 10, 10));
console.log(minBoxes(8, 0, 3));
console.log(minBoxes(30, 3, 6));

console.log(minBoxes(1000000, 199999, 5));
