# 10 – TypeScript

## Topics

- [ ] Core types (primitives, arrays, tuples, unions, literal types)
- [ ] Type narrowing (`typeof`, `in`, `instanceof`, discriminated unions)
- [ ] Interfaces and type aliases
- [ ] Generics
- [ ] `tsconfig.json` (`strict`, `target`, `module`, `outDir`)

## Exercises

1. Add types to a simple `add(a, b)` function.
2. Type an array of user objects with an interface.
3. Write a function that takes `string | number` and narrows it.
4. Make a discriminated union for shapes (circle, square) and write `area(shape)`.
5. Write a generic `first<T>(items: T[])` function.
6. Write a generic `Result<T>` type for the result pattern from section 06.
7. Turn on `strict` mode and fix every error it shows.

## Project: weather-app in TypeScript

**Goal:** Convert your weather-app to TypeScript.

**Requirements**
- `strict` mode on.
- Types for all API responses.
- No `any` (use `unknown` and narrow it).
- Build with `tsc` (or a bundler) using npm scripts.

**Done when**
- [ ] `tsc` runs with zero errors.
- [ ] The app works the same as before.
- [ ] Pushed to GitHub.

## My notes

