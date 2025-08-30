# Users Directory – React + Vite + TypeScript + shadcn/ui

A small, clean app that fetches users from the public API and lets you search + filter by **name**, **city**, and **company**. Built with React Router, Tailwind, and shadcn/ui components. Uses pnpm scripts.

## Quickstart

```bash
pnpm i
pnpm dev
```

Build for production:

```bash
pnpm build && pnpm preview
```

## What’s inside

- **React + Vite + TypeScript**
- **React Router** (1 route – Users)
- **Tailwind + shadcn/ui** (Button, Input, Select, Card, Badge, Skeleton)
- **Clean UX**: responsive cards, debounced search, AND-combined filters, clear-all, refresh, loading skeletons, and error state.

## Notes

- Data source: https://jsonplaceholder.typicode.com/users
- Filters use AND logic (name AND city AND company).
- “Clear” resets all filters. “Refresh” re-fetches the API.
