# Veces

Free, no-login Spanish practice for CEFR A1 to B2 with spaced repetition — hosted at [veces.meertens.dev](https://veces.meertens.dev/).

Inspired by [Tokidoki](https://tokidoki.meertens.dev/).

## Running locally

Pure static HTML, CSS, and JavaScript — no build step required:

```bash
python3 -m http.server 8080
```

## Tests

```bash
for f in test_*.js; do node "$f"; done
```

## Learning path

`path.html` is an ordered A1 → B2 course of 26 units (`lesson.html?u=<id>`), each with goals, grammar notes, 16 words, an 8-question quiz, 8 translation sentences, and a linked verb chapter and story. Each level ends in a 20-question checkpoint.

Unit content lives in `curriculum-a1.js` … `curriculum-b2.js`; `curriculum-data.js` assembles it and feeds the unit vocabulary, sentences and grammar points into the Vocabulary, Sentences and Cheatsheet pages. Extra stories are in `stories-extra.js`. To add a unit, append an object to the level file — `test_data.js` checks its shape and links.
