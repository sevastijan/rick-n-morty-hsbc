# Rick & Morty SPA

Single Page Application built with **React 18 + TypeScript**, powered by **TanStack Query, TanStack Router, and TanStack Table**.  
The app consumes the public [Rick & Morty API](https://rickandmortyapi.com/documentation) and provides a paginated character list with filters and a dedicated character details page.

---

## ✨ Features

- Fetch data from the public Rick & Morty REST API
- Paginated list of characters
- User-selectable page size
- Filtering:
  - by **name**
  - by **status** (Alive / Dead / Unknown)
- Persist pagination and filters in the **URL** (state survives refresh and can be shared)
- **Clear** button to reset all filters
- **Refresh** button to re-fetch the current page
- Character details on a dedicated route (`/character/:id`)
- Error handling and loading states
- 100% type safety with **TypeScript + Zod** (no `any`, no `as`)

---

## 🛠️ Tech Stack

- **React 18+**
- **TypeScript**
- **Vite** (development/build)
- **TanStack Query v5** – data fetching, caching, invalidation
- **TanStack Router v1** – routing + typed search params
- **TanStack Table** – tabular character list
- **Zod** – runtime schema validation for API responses
- No mandatory UI library – styling left minimal

---

## 📦 Setup & Run

```bash
# Install dependencies
pnpm install    # or npm install / yarn install

# Development
pnpm dev

# Production build
pnpm build

# Preview build
pnpm preview
```
