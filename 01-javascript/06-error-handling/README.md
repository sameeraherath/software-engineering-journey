# 06 – Error Handling

## Topics

- [ ] `try` / `catch` / `finally`
- [ ] `throw` and the `Error` object
- [ ] Custom error classes
- [ ] Result pattern (`{ ok, value, error }`)
- [ ] When to throw vs. when to return an error

## Exercises

1. Parse a bad JSON string inside `try/catch` and print a friendly message.
2. Show that `finally` runs even when there is a `return` in `try`.
3. Write `divide(a, b)` that throws if `b` is 0.
4. Make a `ValidationError` class that extends `Error`.
5. Catch only `ValidationError` and let other errors keep going up.
6. Rewrite `divide` to return `{ ok: true, value }` or `{ ok: false, error }` instead of throwing.
7. Write in your notes when you would use each style.

## Project: inventory-system

**Goal:** A command-line inventory manager for a small shop.

**Requirements**
- Add, update, remove and list products (name, SKU, price, quantity).
- Sell and restock products.
- Custom errors for: product not found, not enough stock, invalid input.
- Clear messages for the user; the app never crashes on bad input.
- Low-stock warning.
- Save data to a JSON file.

**Done when**
- [ ] Every error case shows a clear message.
- [ ] The repo README lists the commands and error types.
- [ ] Pushed to GitHub.

## My notes

