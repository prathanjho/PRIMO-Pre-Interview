Merge Sorted Arrays (TypeScript)
Implements merge(collection_1, collection_2, collection_3): number[] to merge three sorted integer arrays into a single ascending-sorted array without using any built-in sort or reverse functions.

collection_1: sorted ascending (min to max)

collection_2: sorted ascending (min to max)

collection_3: sorted descending (max to min)

Uses a three-pointer merge running in O(n1 + n2 + n3) time and O(n1 + n2 + n3) space.

Prerequisites
Node.js v18 or higher

npm (included with Node.js)

Setup Dependencies
git clone https://github.com//.git
cd 
npm install

Execute Code
npm start

Or build and run separately:

npm run build
node dist/index.js

Run Unit Tests
npm test

With coverage report:

npm run test:coverage
