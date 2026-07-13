# calculator_ts

A spec-driven web calculator written in TypeScript.

The logic is built test-first against a written spec and covered by Jest.

## Scripts

```bash
npm install
npm test
npm run build
```

- `npm test` — run the Jest suite.
- `npm run build` — compile TypeScript to `dist/`.
- `npm run lint` — lint OpenAPI specs with Spectral.

## Notes

The previous `dist/` and `node_modules/` directories were committed by mistake; they are now ignored and should be regenerated locally.
