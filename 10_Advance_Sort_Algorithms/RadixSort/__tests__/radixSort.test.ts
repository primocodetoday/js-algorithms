import { digitCount, getDigit, mostDigits } from '../helpers';
import { radixSort } from '../radixSort';

it('digit helpers count powers of ten', () => {
  expect(getDigit(132578, 0)).toBe(8);
  expect(digitCount(0)).toBe(1);
  expect(digitCount(1)).toBe(1);
  expect(digitCount(10)).toBe(2);
  expect(digitCount(1000)).toBe(4);
  expect(mostDigits([332578, 21, 543, 2344, 87521])).toBe(6);
});

it('radixSort() sorts positive integers', () => {
  expect(radixSort([3221, 1, 10, 9680, 577, 7, 5622, 4793, 203, 82, 599, 743, 4127])).toStrictEqual([
    1, 7, 10, 82, 203, 577, 599, 743, 3221, 4127, 4793, 5622, 9680,
  ]);
  expect(radixSort([100, 10, 2, 1])).toStrictEqual([1, 2, 10, 100]);
});
