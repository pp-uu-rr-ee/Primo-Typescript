/**
 * Merges three pre-sorted integer collections into one ascending array,
 * without using any sort function.
 *
 * Time: O(n), where n is the total number of elements.
 * Space: O(n) for the result. The inputs are not modified.
 *
 * @param collection_1 sorted ascending (min to max)
 * @param collection_2 sorted descending (max to min)
 * @param collection_3 sorted ascending (min to max)
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];

  let i = 0;
  let j = collection_2.length - 1; // descending, so its smallest value is last
  let k = 0;

  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    // An exhausted collection yields Infinity, so it is never picked
    // while another collection still has values.
    const a = i < collection_1.length ? collection_1[i] : Infinity;
    const b = j >= 0 ? collection_2[j] : Infinity;
    const c = k < collection_3.length ? collection_3[k] : Infinity;

    if (a <= b && a <= c) {
      result.push(a);
      i++;
    } else if (b <= c) {
      result.push(b);
      j--;
    } else {
      result.push(c);
      k++;
    }
  }

  return result;
}
