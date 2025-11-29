export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const c1 = [...collection_1].reverse();
  const c2 = [...collection_2];
  const c3 = [...collection_3];

  const result: number[] = [];
  let i = 0, j = 0, k = 0;

  while (i < c1.length || j < c2.length || k < c3.length) {
    const val1 = i < c1.length ? c1[i] : Infinity;
    const val2 = j < c2.length ? c2[j] : Infinity;
    const val3 = k < c3.length ? c3[k] : Infinity;

    if (val1 <= val2 && val1 <= val3) {
      result.push(val1); i++;
    } else if (val2 <= val1 && val2 <= val3) {
      result.push(val2); j++;
    } else {
      result.push(val3); k++;
    }
  }

  return result;
}