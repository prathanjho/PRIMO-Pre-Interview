# Merge Sorted Arrays (TypeScript)

[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Jest](https://img.shields.io/badge/Tests-Jest-C21325?logo=jest&logoColor=white)](https://jestjs.io/)
[![Node](https://img.shields.io/badge/Node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

Implements `merge(collection_1, collection_2, collection_3): number[]` to merge three pre-sorted integer arrays into a single ascending array **without calling any built-in `sort()` or `reverse()` functions**.

> **Algorithm:** Three-pointer merge reading `collection_1` and `collection_2` forward from index `0` and `collection_3` backward from its last index.

| Input | Order | Pointer Direction |
| :--- | :--- | :--- |
| `collection_1` | Ascending (`min` -> `max`) | Forward (`0` -> `length - 1`) |
| `collection_2` | Ascending (`min` -> `max`) | Forward (`0` -> `length - 1`) |
| `collection_3` | Descending (`max` -> `min`) | Backward (`length - 1` -> `0`) |

- **Time Complexity:** `O(n1 + n2 + n3)`
- **Space Complexity:** `O(n1 + n2 + n3)`

## Prerequisites

- **Node.js** v18 or higher
- **npm** (bundled with Node.js)

## Setup Dependencies

```bash
git clone [https://github.com/](https://github.com/)<your-username>/<your-repo>.git
cd <your-repo>
npm install
Execute Code
Bash


npm start
Or build and run separately:

Bash


npm run build
node dist/index.js
Run Unit Tests
Bash


npm test
With coverage report:

Bash


npm run test:coverage
