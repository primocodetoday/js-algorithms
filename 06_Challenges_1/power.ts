// Write a function called power which accepts a base and an exponent.
// The function should return the power of the base to the exponent.
// This function should mimic the functionality of Math.pow

export const power = (base: number, pow: number): number => {
  if (pow === 0) return 1;
  return base * power(base, pow - 1);
};

console.log(power(2, 0));
console.log(power(2, 2));
console.log(power(2, 4));
