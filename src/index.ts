import { merge } from './merge';

const collection_1 = [0, 2, 5, 9];
const collection_2 = [1, 3, 5, 8, 10];
const collection_3 = [12, 7, 4, 2, 0];

const merged = merge(collection_1, collection_2, collection_3);
console.log('Merged result:', merged);