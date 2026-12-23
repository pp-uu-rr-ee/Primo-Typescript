import { merge } from "./merge";

const collection_1 = [1, 4, 7];
const collection_2 = [9, 5, 2];
const collection_3 = [0, 3, 8];

console.log("collection_1:", collection_1);
console.log("collection_2:", collection_2);
console.log("collection_3:", collection_3);
console.log("merged:", merge(collection_1, collection_2, collection_3));
