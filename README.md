# Liminal

**Spaces between places.**

Liminal is a small web app for creating and wandering personal liminal spaces — those uncanny, empty, in-between environments that feel familiar and wrong at the same time.

## Concept

- **Describe a space** — a feeling, a memory, an empty terminal at 3am.
- **Watch it manifest** — a procedural generative scene (perspective, pillars, lights, fog) derived from your text and chosen palette.
- **Leave echoes** — click anywhere to place a short note. Future wanderers will find it floating in the atmosphere.
- **No accounts, no likes, no feed** — just atmosphere and quiet traces.

Everything is stored locally in your browser (Zustand + localStorage). The four seed spaces are shared as a starting point.

## Stack

- [TanStack Start](https://tanstack.com/start) (React + Vite + file-based routing)
- Tailwind CSS v4
- Zustand (persisted state)
- Lucide icons
- Procedural canvas rendering (no external art assets)

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/     Header, Footer, ThemeToggle, LiminalCanvas
  lib/            types, zustand store + seed spaces
  routes/         index, create, explore, space/$id
```

## License

MIT
