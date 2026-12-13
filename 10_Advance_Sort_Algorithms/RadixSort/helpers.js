export const getDigit = (num, i) => {
  return Math.floor((Math.abs(num) / 10 ** i) % 10);
};

// log10 mis-counts 1 and exact powers of ten.
export const digitCount = (num) => String(Math.abs(num)).length;

export const mostDigits = (array) => {
  let maxDigits = 0;
  for (let i = 0; i < array.length; i++) {
    maxDigits = Math.max(maxDigits, digitCount(array[i]));
  }
  return maxDigits;
};
