import { describe, expect, test } from "@jest/globals";
import { merge } from "./merge.ts";

describe("test 'merge' function", () => {
  test("test one of collection is empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [5, 2, 0];
    const collection_3: number[] = [1, 3, 4];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 3, 4, 5,
    ]);
  });
});
