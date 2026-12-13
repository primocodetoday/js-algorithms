export const getDigit = (num: number, i: number): number => {
  return Math.floor((Math.abs(num) / 10 ** i) % 10);
};

console.log(getDigit(132578, 0));

// log10 mis-counts 1 and exact powers of ten.
export const digitCount = (num: number): number => String(Math.abs(num)).length;

console.log(digitCount(332578));

export const mostDigits = (array: number[]): number => {
  let maxDigits = 0;
  for (let i = 0; i < array.length; i++) {
    maxDigits = Math.max(maxDigits, digitCount(array[i]));
  }
  return maxDigits;
};

console.log(mostDigits([332578, 21, 543, 2344, 87521]));
