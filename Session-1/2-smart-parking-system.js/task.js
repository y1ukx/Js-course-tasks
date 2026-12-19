function calculateFee(minutes) {
  let fee = 0;

  if (minutes <= 15) {
    fee = 0;
  } else if (minutes <= 75) {
    let duration = (minutes - 15) / 15;

    let fullduration = parseInt(duration);

    if (duration > fullduration) {
      fullduration++;
    }

    fee = duration * 2;
  } else {
    let middleduration = 4;
    let extraMinutes = minutes - 75;

    let extraduration = parseInt(extraMinutes / 15);

    if (extraMinutes % 15 !== 0) {
      extraBlocks++;
    }

    fee = middleduration * 2 + extraduration * 3;
  }

  return fee;
}

function applyDiscounts(fee, isMember, hasCoupon) {
  let memberSaving = 0;
  let couponSaving = 0;

  if (isMember) {
    memberSaving = fee * 0.25;
  }

  if (hasCoupon) {
    couponSaving = 6;
  }

  let saving = memberSaving;

  if (couponSaving > saving) {
    saving = couponSaving;
  }

  let finalFee = fee - saving;

  if (finalFee < 0) {
    finalFee = 0;
  }

  return finalFee;
}

function calculateParkingFee(minutes, isMember, hasCoupon) {
  if (minutes < 0) {
    return null;
  }

  let fee = calculateBaseFee(minutes);

  if (fee > 30) {
    fee = 30;
  }

  let finalFee = applyDiscounts(fee, isMember, hasCoupon);

  return finalFee;
}

// Testing

console.log(calculateParkingFee(15, false, false));
console.log(calculateParkingFee(16, false, false));
console.log(calculateParkingFee(75, false, false));
console.log(calculateParkingFee(76, false, false));
console.log(calculateParkingFee(16, false, true));
console.log(calculateParkingFee(90, true, true));
console.log(calculateParkingFee(151, true, true));
console.log(calculateParkingFee(240, false, false));
console.log(calculateParkingFee(240, true, true));
console.log(calculateParkingFee(-10, true, false));