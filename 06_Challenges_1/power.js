// Write a function called power which accepts a base and an exponent.
// The function should return the power of the base to the exponent.
// This function should mimic the functionality of Math.pow for integer exponents.

export const power = (base, pow) => {
  if (pow === 0) return 1;
  if (pow < 0) return 1 / power(base, -pow);
  return base * power(base, pow - 1);
};
