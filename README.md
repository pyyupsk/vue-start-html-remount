# vue-start-html-remount

A minimal TanStack Vue Start app. `Html` from `@tanstack/vue-router` remounts the page after hydration.

```bash
npm install
npm run dev
```

Open http://localhost:3000 and the browser console. The console shows:

```text
Home mounted
Home mounted
```

The heading animation also plays twice. `npm run build && npm run preview` gives the same result.

After hydration, `Html` adds the head `Teleport` and returns a `Fragment` in place of the `Body` vnode that it hydrated. The root vnode type changes, so Vue mounts the page again.
