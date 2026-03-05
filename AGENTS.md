# AGENTS.md

## Cursor Cloud specific instructions

This is a React + TypeScript Movie App (TMDB Client) built with Vite. See `README.md` for basic setup steps and `package.json` for available scripts.

### Key environment requirement

The app requires a TMDB API key. A `.env` file must exist at the repo root with:

```
VITE_TMDB_KEY=<your TMDB API key>
```

The secret should be provided as the `VITE_TMDB_KEY` environment variable. The update script writes it to `.env` automatically. Without a valid key, all API calls return 401 and the app shows "Unable to fetch movies."

### Running the app

- `npm run dev` starts the Vite dev server on port 3000.
- No backend services, databases, or Docker are needed.

### Lint and build caveats

- `npm run lint` has pre-existing warnings/errors (unused vars, `no-explicit-any`, etc.) with `--max-warnings 0` — expect a non-zero exit code.
- `npm run build` runs `tsc` before `vite build`. TypeScript strict checks (`noUnusedLocals`, `noUnusedParameters`) cause pre-existing errors. Vite dev server bypasses these and works fine.

### Storybook

- `npm run storybook` is defined in `package.json` but the `.storybook/` directory is missing — Storybook will not run without additional setup.
