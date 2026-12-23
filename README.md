# Merge Sorted Collections

A TypeScript function that merges three pre-sorted integer collections into one
ascending array, without using any sort function.

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

| Input          | Expected order          |
| -------------- | ----------------------- |
| `collection_1` | ascending (min to max)  |
| `collection_2` | descending (max to min) |
| `collection_3` | ascending (min to max)  |

## Prerequisites

- [Node.js](https://nodejs.org/) 20 or later (includes npm)

## Setup

Clone or download this repository, open a terminal in its folder, then install
the dependencies:

```bash
npm install
```

## Run the code

Compiles the project and runs the example in `src/index.ts`:

```bash
npm start
```

The last line of the output is the merged result: `0, 1, 2, 3, 4, 5, 7, 8, 9`.

## Run the unit tests

```bash
npm test
```

With a coverage report:

```bash
npm run test:coverage
```

## How it works

Each collection has a pointer at its smallest unused value. `collection_1` and
`collection_3` are read from the front, and `collection_2` from the back because
it is descending. Each step appends the smallest of the three values to the
result and moves that pointer, until every collection is used up.

- **Time:** O(n), where n is the total number of elements
- **Space:** O(n) for the result
- Duplicates are kept, and the inputs are not modified.

## Project structure

```
src/merge.ts         the merge function
src/index.ts         runnable example
tests/merge.test.ts  unit tests
```
