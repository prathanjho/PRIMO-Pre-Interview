import { merge } from '../src/merge';

describe('merge', () => {
  test('merges three non-empty sorted arrays correctly', () => {
    const c1 = [0, 2, 5, 9];
    const c2 = [1, 3, 6, 8];
    const c3 = [10, 7, 4, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test('handles all empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  test('handles one or two empty arrays', () => {
    expect(merge([], [1, 3, 5], [])).toEqual([1, 3, 5]);
    expect(merge([0, 4], [], [6, 2])).toEqual([0, 2, 4, 6]);
    expect(merge([], [], [9, 5, 1])).toEqual([1, 5, 9]);
  });

  test('handles duplicate values across and within arrays', () => {
    const c1 = [1, 1, 2, 2];
    const c2 = [2, 2, 3, 3];
    const c3 = [3, 2, 1, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 1, 1, 2, 2, 2, 2, 2, 3, 3, 3]);
  });

  test('handles arrays of different lengths', () => {
    const c1 = [10];
    const c2 = [0, 1, 2, 3, 4, 5];
    const c3 = [100, 50];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 5, 10, 50, 100]);
  });

  test('does not mutate the input arrays', () => {
    const c1 = [1, 3, 5];
    const c2 = [2, 4, 6];
    const c3 = [9, 7, 0];

    merge(c1, c2, c3);

    expect(c1).toEqual([1, 3, 5]);
    expect(c2).toEqual([2, 4, 6]);
    expect(c3).toEqual([9, 7, 0]);
  });
});