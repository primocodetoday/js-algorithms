import { power } from '../power';
import { productOfArray } from '../productOfArray';
import { recursiveRange } from '../recursiveRange';

it('power() returns the base raised to a non-negative exponent', () => {
  expect(power(2, 0)).toBe(1);
  expect(power(2, 2)).toBe(4);
  expect(power(2, 4)).toBe(16);
});

it('productOfArray() multiplies every element', () => {
  expect(productOfArray([2])).toBe(2);
  expect(productOfArray([1, 2, 3])).toBe(6);
  expect(productOfArray([1, 2, 3, 10])).toBe(60);
  expect(productOfArray([])).toBe(1);
});

it('recursiveRange() sums 0 through n', () => {
  expect(recursiveRange(6)).toBe(21);
  expect(recursiveRange(10)).toBe(55);
});
