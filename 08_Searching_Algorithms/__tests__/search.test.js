import { binarySearch } from '../binarySearch';
import { linearSearch } from '../linearSearch';
import { searchString } from '../stringSearch';

it('linearSearch() returns the index or -1', () => {
  expect(linearSearch([3, 1, 5, 12, 7, 2, 8, 6, 4], 7)).toBe(4);
  expect(linearSearch([3, 1, 5], 9)).toBe(-1);
});

it('binarySearch() returns the index or -1', () => {
  expect(binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 9)).toBe(8);
  expect(binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 1)).toBe(0);
  expect(binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 10)).toBe(-1);
});

it('searchString() counts matches, including one that ends the string', () => {
  expect(searchString('dummy', 'dummy')).toBe(1);
  expect(searchString('xxdummy', 'dummy')).toBe(1);
  expect(searchString('dummy dummy', 'dummy')).toBe(2);
  expect(searchString('ab', 'abc')).toBe(-1);
});
