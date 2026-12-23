# 07 – Async JavaScript

## Topics

- [ ] Event loop (call stack, task queue, microtasks)
- [ ] Callbacks
- [ ] Promises (`then`, `catch`, `finally`)
- [ ] `async` / `await`
- [ ] `Promise.all`, `Promise.allSettled`, `Promise.race`
- [ ] `fetch`
- [ ] `AbortController` (cancel and timeout)
- [ ] Iterators and generators

## Exercises

1. Predict the order of output for `console.log`, `setTimeout(…, 0)` and `Promise.resolve().then(…)`. Then run it.
2. Write `wait(ms)` that returns a promise.
3. Turn a callback function into a promise-based one.
4. Rewrite a `.then()` chain with `async/await`.
5. Run 3 `wait` calls in a row, then with `Promise.all`. Compare the total time.
6. Fetch data from a public API and print one field.
7. Handle a failed `fetch` (bad URL and a 404). Note the difference.
8. Cancel a slow `fetch` after 2 seconds using `AbortController`.
9. Write a generator that gives the next ID each time you call it.
10. Make an object iterable so it works with `for...of`.

## Project: weather-app

**Goal:** Show the weather for a city using a public weather API.

**Requirements**
- The user enters a city name.
- Show current temperature, conditions and a 3-day forecast.
- Show a loading state and clear error messages (city not found, network error).
- Cancel the old request if a new search starts.
- API key in `.env`, never committed.

**Done when**
- [ ] It works for valid and invalid cities.
- [ ] No API key in the repo or its history.
- [ ] Pushed to GitHub.

## My notes

