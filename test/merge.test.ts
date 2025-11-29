import { merge } from '../src/merge';

describe('merge function', () => {
  it('should merge arrays correctly', () => {
    const c1 = [9, 7, 5, 3];
    const c2 = [0, 2, 4];
    const c3 = [1, 6, 8];

    const expected = [0,1,2,3,4,5,6,7,8,9];
    expect(merge(c1, c2, c3)).toEqual(expected);
  });
});