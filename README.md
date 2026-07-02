# calculator_ts

![tests](https://github.com/dkcb/calculator_ts/actions/workflows/ci.yml/badge.svg)

A small **web-based calculator** with its core math logic written in **TypeScript** and covered by **Jest** tests. Built as a spec-driven development (SDD) exercise: behavior is defined first in [`specs/calculator-spec.md`](specs/calculator-spec.md), then implemented and tested against it.

## Features

- Basic arithmetic: add, subtract, multiply, divide (with divide-by-zero guard)
- USD → EUR currency conversion
- Plain HTML/CSS GUI with a TypeScript logic layer (`src/CalculatorLogic.ts`)
- Unit tests with Jest (`tests/`)

## Stack

TypeScript · Jest · Prettier · Spectral (spec linting)

## Getting started

```bash
npm install      # install dependencies
npm test         # run the Jest test suite
npm run build    # compile TypeScript (tsc) to dist/
```

Open `src/index.html` in a browser to use the calculator GUI.

## Layout

| Path | Purpose |
|---|---|
| `src/CalculatorLogic.ts` | Core arithmetic + conversion logic |
| `src/app.ts` | Wires the logic to the DOM |
| `src/index.html`, `src/style.css` | GUI |
| `tests/` | Jest unit tests |
| `specs/calculator-spec.md` | The written specification driving the implementation |
