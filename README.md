# Route handlers with a multi-part page extension get no client reference manifest

`next.config.js` sets `pageExtensions: ['worker.ts', 'ts', 'tsx']` and `output: 'standalone'`.
The only route handler is `app/api/hello/route.worker.ts`.

```sh
npm install
npm run build   # next build --webpack
```

**Result:** the build warns

```
⚠ Failed to copy traced files for .next/server/app/api/hello/route.js Error: ENOENT: no such file or directory,
  copyfile '.next/server/app/api/hello/route_client-reference-manifest.js' -> '.next/standalone/.next/server/app/api/hello/route_client-reference-manifest.js'
```

and `.next/server/app/api/hello/` has no `route_client-reference-manifest.js`.

**Control:** rename the file to `route.ts` and build again: no warning, and the manifest is there.
