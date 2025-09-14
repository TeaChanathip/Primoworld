import { merge } from "./merge.js";

const collection_1: number[] = [-10, -5, -3, 4, 7];
const collection_2: number[] = [6, 5, 2, -6];
const collection_3: number[] = [0, 1, 3];

const merged_collection = merge(collection_1, collection_2, collection_3);

console.log(`collection_1: ${collection_1}`);
console.log(`collection_2: ${collection_2}`);
console.log(`collection_3: ${collection_3}`);
console.log(`merged collection: ${merged_collection}`);
