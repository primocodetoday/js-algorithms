# Repository Guidelines

Study notebook of JavaScript and TypeScript algorithms and data structures (@README.md). Numbered lesson folders are the repo.

## Hard rules

- Keep pseudocode, `// O(n^2)` notes, and live `console.log` examples (@09_Basic_Sort_Algorithms/bubbleSort.ts). Do not comment them out or delete them.
- `npm test` is `vitest run --coverage` and must exit. Watch mode is `npm run test:watch` (@package.json). `test-all` is the same command.
- Named-export the unit and test it from a sibling `__tests__` file (stacks and queues use `__test__`). Keep naive and refactor as two exports (`same1`, `same2` in @03_Problem_Solving_Patterns/frequencyPattern1.ts).
- No `for...in`, and no `eslint-disable` for `no-restricted-syntax` or `guard-for-in`. Use `Object.keys` or `Object.entries`. Do not move lessons under `src/` or drop the `01_`–`17_` and `99_` prefixes.

## Build, test, and development commands

- `npm install` — install Vitest and the ESLint 7 toolchain (@package.json).
- `npm test` — full suite once, with coverage. Must exit.
- `npm run test:watch` — watch mode, with coverage.
- `npm run make-badges` — rewrite the shields in @README.md.
- `npx vitest run path/to/file.test.ts` — one file (@vitest.config.ts).

## Project structure

Lessons run from `01_Timing_Our_Code` through `17_Priority_Queue`, then `99_Advent_Of_Code_2020`. Lesson code is TypeScript. Lists, trees, heaps, stacks, and queues are classes: @11_Singly_Linked_Lists/SinglyLinkedList.ts, @12_Doubly_Linked_Lists/DoublyLinkedLists.ts, @13_Stacks_&_Queues/Stacks/Stack.ts, @13_Stacks_&_Queues/Queues/Queue.ts, @14_Binary_Search_Trees/BinarySearchTree.ts, @16_Binary_Heaps/MaxBinaryHeap.ts, @17_Priority_Queue/PriorityQueue.ts. Tree walks live in `15_Tree_traversal`. Tests sit in `__tests__` as `*.test.ts`. Stack and queue tests sit in `__test__` and still match `include` in @vitest.config.ts because the filename ends in `.test.ts`. Coverage ignores `01_Timing_Our_Code`, `02_Problem_Solving_Approach`, `05_Recursion/callstack_example.ts`, and `07_Challenges_2/objFormat.ts`. There is no build script; `npm test` does not emit `dist/`.

## Coding style

@tsconfig.json is `strict`, `target` `es2019`, `moduleResolution` `bundler`, `skipLibCheck`. @.prettierrc.json: semicolons, single quotes, trailing commas, width 120, indent 2. @.eslintrc.json extends `airbnb-base` and `prettier` and turns off `no-console`, `no-plusplus`, `no-param-reassign`, `import/prefer-default-export`, and `max-classes-per-file`. `prefer-const` also sets `endOfLine`, which ESLint 7 rejects, so `./node_modules/.bin/eslint` exits at startup. Do not bump ESLint to hide that. Tests run on Vitest (@vitest.config.ts). There is no Babel config and no Jest config.

## Testing

Thresholds in @vitest.config.ts are lines 90 and statements 90. Coverage includes every `.ts` file outside the ignore list, so a new untested lesson fails `npm test`. Name the case after the behavior (@06_Challenges_1/__tests__/recursionChallenges.test.ts).

## Commits and pull requests

Commits are `dev: <what landed>` or a sentence (`Fix unfinished algorithms and make the test suite exit.`). Dependabot uses `build(deps):`. CI in @.github/workflows/ci.yml runs `npm run typecheck` and `npm test` on push and pull request. Pull requests target `master`.
