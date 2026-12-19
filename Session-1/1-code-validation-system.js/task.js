function validateCode(code) {
  code = code.trim();

  if (code.length !== 8) {
    return "Invalid Format";
  }

  if (code.substring(0, 2) !== "JS" && code.substring(0, 2) !== "CS") {
    return "Invalid Format";
  }

  if (code[2] !== "-" || code[6] !== "-") {
    return "Invalid Format";
  }

  if (
    isNaN(Number(code[3])) ||
    isNaN(Number(code[4])) ||
    isNaN(Number(code[5]))
  ) {
    return "Invalid Format";
  }

  if (code.substring(3, 6) === "000") {
    return "Invalid Format";
  }

  if (isNaN(Number(code[7]))) {
    return "Invalid Format";
  }

  const digit1 = Number(code[3]);
  const digit2 = Number(code[4]);
  const digit3 = Number(code[5]);

  const result = (digit1 * 1 + digit2 * 2 + digit3 * 3) % 10;

  if (result !== Number(code[7])) {
    return "Invalid Check Digit";
  }

  return "Valid";
}
console.log(validateCode("JS-482-6"));
console.log(validateCode(" CS-123-4 "));
console.log(validateCode("JS-007-1"));
console.log(validateCode("JS-482-9"));
console.log(validateCode("IT-482-6"));
console.log(validateCode("JS-000-0"));
console.log(validateCode("JS-4A2-6"));
console.log(validateCode("JS482-6"));
console.log(validateCode("js-482-6"));
console.log(validateCode("JS-482-X"));