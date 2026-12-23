# 09 – Diagnostics

## Topics

- [ ] Structured logs (JSON logs, log levels)
- [ ] Profiling (Chrome DevTools, `node --inspect`, `node --prof`)
- [ ] Measuring time (`console.time`, `performance.now`)
- [ ] Memory leaks (heap snapshots, common causes)

## Exercises

1. Replace `console.log` in a small script with JSON logs that have a level and a time.
2. Add a log level setting so `debug` logs can be turned off.
3. Time a slow function with `performance.now()`.
4. Profile a slow loop with DevTools and find the slowest line.
5. Write code that leaks memory on purpose (for example, a growing global array).
6. Find the leak with heap snapshots, then fix it.

## Project: refactor an earlier project

**Goal:** Pick one earlier project (expense-tracker-cli or inventory-system) and make it professional.

**Requirements**
- Split code into clear modules with one job each.
- Add unit tests for the main logic.
- Add ESLint and Prettier.
- Add structured logging.
- npm scripts for `start`, `test`, `lint` and `format`.

**Done when**
- [ ] All tests pass and lint is clean.
- [ ] Behaviour is the same as before.
- [ ] The repo README explains the new structure.
- [ ] Pushed to GitHub.

## My notes

