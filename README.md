# Angular Learning Lab

A small Angular 20 application for learning core concepts by reading and changing working examples. The home page groups the examples into short lessons; the source and learning guides explain how each one fits together.

## Start here

You need Node.js 20 or newer and npm. From the project root:

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). The app uses JSONPlaceholder for its todo, comment, and photo examples, so those lists need an internet connection.

## Suggested learning path

1. Follow [`docs/LEARNING-PATH.md`](docs/LEARNING-PATH.md) in order. Each lesson points to the relevant component and gives you a small exercise.
2. Use [`docs/PROJECT-STRUCTURE.md`](docs/PROJECT-STRUCTURE.md) to learn where code belongs and how files are named.
3. Practice basic TypeScript in [`learning/typescript/`](learning/typescript/README.md).

## Useful commands

| Command | What it does |
| --- | --- |
| `npm start` | Starts the local development server |
| `npm test -- --no-watch` | Runs unit tests once |
| `npm run build` | Creates the production and server-rendered build |
| `npm run watch` | Rebuilds the development app when files change |

## Project map

```text
src/
  app/
    features/       Standalone UI examples, grouped by feature
    models/         Shared TypeScript interfaces
    app.ts          Root component and parent-owned example data
    app.html        Learning dashboard and lesson links
    app.scss        Dashboard styles
  main.ts           Browser entry point
  main.server.ts    Server-rendering entry point
  styles.scss       Global styles
docs/               Angular learning path and project conventions
learning/typescript/Small TypeScript exercises outside the Angular build
```

## Helpful references

- [Angular documentation](https://angular.dev/overview)
- [Angular tutorials](https://angular.dev/tutorials)
- [Angular CLI reference](https://angular.dev/tools/cli)
- [Angular component basics](https://angular.dev/essentials/components)
- [Angular signals](https://angular.dev/essentials/signals)
