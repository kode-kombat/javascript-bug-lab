# JavaScript: Why Did That Change?

Original runnable examples for the Kode Kombat tutorial series. Requires Node.js22 or later; no package installation, API keys or network needed to run the examples. Familiar character names are example people, not lore prerequisites.

```bash
node lessons/14-js-missing-item.cjs
node lessons/15-js-numeric-sort.cjs
node lessons/16-js-shallow-copy.cjs
```

Each file executes fresh examples and assertions, including deliberately incorrect code marked as such. A PASS means the observed behavior matched the expected example, not that the deliberately buggy version is a recommended implementation.

1. Missing search results: -1 means not found to indexOf, but a position from the end to splice. Guard before mutating; choose first versus all matches.
2. Numeric sorting: choose a comparator and decide whether to mutate the input. toSorted creates a separate shallow array.
3. Nested copying: spread creates a new outer object but may share nested objects. Copy the changed path or choose a suitable supported deep-copy strategy.

Website explanations: https://kodekombat.com/learn . Companion videos release separately; a practice file being available does not imply its video is public yet.

License: MIT. Copyright2026 Kode Kombat.
