import { merge } from "../src/merge";

describe("merge", () => {
  it("merges three interleaved collections in ascending order", () => {
    expect(merge([1, 4, 7], [9, 5, 2], [0, 3, 8])).toEqual([
      0, 1, 2, 3, 4, 5, 7, 8, 9,
    ]);
  });

  it("returns an empty array when all collections are empty", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("handles only collection_1 having values", () => {
    expect(merge([0, 1, 2], [], [])).toEqual([0, 1, 2]);
  });

  it("reverses collection_2 when it is the only one with values", () => {
    expect(merge([], [2, 1, 0], [])).toEqual([0, 1, 2]);
  });

  it("handles only collection_3 having values", () => {
    expect(merge([], [], [0, 1, 2])).toEqual([0, 1, 2]);
  });

  it("keeps duplicates within and across collections", () => {
    expect(merge([0, 1, 1], [1, 0, 0], [0, 1])).toEqual([
      0, 0, 0, 0, 1, 1, 1, 1,
    ]);
  });

  it("handles collections of different lengths", () => {
    expect(merge([5], [10, 8, 6, 4, 2, 0], [1, 3])).toEqual([
      0, 1, 2, 3, 4, 5, 6, 8, 10,
    ]);
  });

  it("handles collections whose ranges do not overlap", () => {
    expect(merge([7, 8], [5, 4], [0, 1])).toEqual([0, 1, 4, 5, 7, 8]);
  });

  it("compares by numeric value, not alphabetically", () => {
    expect(merge([2, 10], [100, 9], [1, 20])).toEqual([1, 2, 9, 10, 20, 100]);
  });

  it("does not modify the input collections", () => {
    const first = [1, 4];
    const second = [5, 2];
    const third = [0, 3];

    merge(first, second, third);

    expect(first).toEqual([1, 4]);
    expect(second).toEqual([5, 2]);
    expect(third).toEqual([0, 3]);
  });

  it("merges large collections", () => {
    const size = 100_000;
    const first = Array.from({ length: size }, (_, n) => n * 3);
    const second = Array.from({ length: size }, (_, n) => (size - 1 - n) * 3 + 1);
    const third = Array.from({ length: size }, (_, n) => n * 3 + 2);
    const expected = Array.from({ length: size * 3 }, (_, n) => n);

    expect(merge(first, second, third)).toEqual(expected);
  });
});
