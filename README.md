# Explorables

One-off explorable explanations: each page takes one idea and builds it up a step at a time, with figures you change as you read.

https://jasonayoder.github.io/explorables/

A static site: React, TypeScript and Vite, with no server.

```sh
npm install
npm run dev      # http://localhost:5173, with an example page
npm test
npm run build    # static site in dist/
```

`docs/explorables.md` has the design principles, `docs/new-explorable.md` how to add a page. The kit started as a copy of the one in
[BBE-web-education](https://github.com/argoshell/BBE-web-education).

Every push to `main` is tested and deployed by `.github/workflows/pages.yml` (Settings → Pages → Source: GitHub Actions).
