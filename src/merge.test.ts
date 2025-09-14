import { describe, expect, test } from "@jest/globals";
import { merge } from "./merge.ts";

describe("test 'merge' function", () => {
  test("test one of the collections is empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [5, 2, 0];
    const collection_3: number[] = [1, 3, 4, 10];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      0, 1, 2, 3, 4, 5, 10,
    ]);
  });

  test("test two of the collections are empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [5, 2, 0];
    const collection_3: number[] = [];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([0, 2, 5]);
  });

  test("test all of the collections are empty", () => {
    const collection_1: number[] = [];
    const collection_2: number[] = [];
    const collection_3: number[] = [];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([]);
  });

  test("test negative numbers", () => {
    const collection_1: number[] = [-10, -5, -3, 4, 7];
    const collection_2: number[] = [6, 5, 2, -6];
    const collection_3: number[] = [0, 1, 3];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      -10, -6, -5, -3, 0, 1, 2, 3, 4, 5, 6, 7,
    ]);
  });

  test("test duplicated numbers", () => {
    const collection_1: number[] = [1, 3, 5, 7];
    const collection_2: number[] = [10, 7, 5, 3, -10];
    const collection_3: number[] = [0, 5, 7, 10];

    expect(merge(collection_1, collection_2, collection_3)).toEqual([
      -10, 0, 1, 3, 3, 5, 5, 5, 7, 7, 7, 10, 10,
    ]);
  });
});
