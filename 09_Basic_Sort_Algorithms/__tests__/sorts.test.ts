import { bubbleSort } from '../bubbleSort';
import { insertionSort } from '../insertionSort';
import { numCompare } from '../jsSort';
import { selectionSort } from '../selectionSort';

const unsorted = [3, 1, 5, 12, 7, 2, 8, 6, 4];
const sorted = [1, 2, 3, 4, 5, 6, 7, 8, 12];

it('bubbleSort() sorts in place', () => {
  expect(bubbleSort([...unsorted])).toStrictEqual(sorted);
});

it('selectionSort() sorts in place', () => {
  expect(selectionSort([...unsorted])).toStrictEqual(sorted);
});

it('insertionSort() sorts in place', () => {
  expect(insertionSort([...unsorted])).toStrictEqual(sorted);
  expect(insertionSort([5, 3, 1])).toStrictEqual([1, 3, 5]);
});

it('numCompare() sorts numbers numerically', () => {
  expect([10, 1, 2].sort(numCompare)).toStrictEqual([1, 2, 10]);
});
