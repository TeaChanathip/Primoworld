// The function returns sorted array by ascending.
// Given collection_1, collection_3 already sorted from min(0) to max
//       collection_2 already sorted from max to min(0)
// Time complexity = O(n)
// Note: I use 'number' instead of 'Int32Array' for the ease of development
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  let pt_1: number = 0; // pointer to item in collection_1
  let pt_2: number = collection_2.length-1; // collection_2 is sorted by descending
  let pt_3: number = 0;

  const total_size =
    collection_1.length + collection_2.length + collection_3.length;
  const sorted_collection: number[] = new Array(total_size);

  for (let i = 0; i < total_size; i++) {
    const item_1: number | undefined = collection_1[pt_1];
    const item_2: number | undefined = collection_2[pt_2];
    const item_3: number | undefined = collection_3[pt_3];

    let min_item: number | undefined = item_1;
    let min_collection: number = 1;

    if (min_item === undefined || (item_2 !== undefined && item_2 < min_item)) {
      min_item = item_2;
      min_collection = 2;
    }

    if (min_item === undefined || (item_3 !== undefined && item_3 < min_item)) {
      min_item = item_3;
      min_collection = 3;
    }

    // Note: There's no way that every items are undefined at the same time.

    sorted_collection[i] = min_item!;
    if (min_collection == 1) pt_1 += 1;
    if (min_collection == 2) pt_2 -= 1;
    if (min_collection == 3) pt_3 += 1;
  }

  return sorted_collection;
}
