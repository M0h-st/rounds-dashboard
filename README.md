# rounds Dashboard (Angular 20)

Mobile-first, zoneless, signal-driven rewrite of `cp_dashboard.html`.

## Run

```bash
cd dashboard
npm start
```

Open http://localhost:4200 — try `/users` too.

---

## Mentor challenges — answers

### 1. Mock → `HttpClient` + `httpResource`

**Problem:** hardcoding arrays in the store couples UI to fake data.

**Answer:** put JSON under `public/api/`, fetch with `httpResource`.

```ts
readonly overview = httpResource<DashboardOverviewDto>(() => '/api/dashboard.json');
readonly stats = computed(() => this.overview.value()?.stats ?? []);
```

| Layer | Tool | Why |
|-------|------|-----|
| Sync UI (tab, sidebar open) | `signal` | Instant, local, no network |
| Async server data | `httpResource` | Loading/error/value as signals |
| Streams (search, WS) | RxJS | Cancellation, operators |

**Anti-pattern:** wrapping every HTTP call in a `BehaviorSubject` by habit.

**TanStack Query?** Use it when you need stale-while-revalidate, shared cache across many features, and retries. For one dashboard GET, `httpResource` is enough.

### 2. Users as a lazy route

**Problem:** Users as a tab ships inside the dashboard chunk forever.

**Answer:**

```ts
{ path: 'users', loadComponent: () => import('...').then(m => m.UsersPage) }
```

Tabs = same feature, local mode.  
Routes = separate feature → separate JS chunk → better TTI on first paint.

Click **Users** in the sidebar → `/users` downloads only that chunk.

### 3. Design tokens as CSS variables

**Problem:** hex colors in Tailwind config cannot change at runtime.

**Answer:** define tokens on `:root`, map Tailwind to the vars:

```css
:root { --color-bg: #0d0d0d; }
```

```js
colors: { kimi: { bg: 'var(--color-bg)' } }
```

Swap theme later with `[data-theme="light"] { --color-bg: #fff; }` — no rebuild of class names.

---

## Architecture

```
src/app/
  core/           # shell, models, store, mock nav list
  features/
    dashboard/    # lazy overview
    users/        # lazy users table
  shared/ui/      # icon atom
public/api/       # fake backend JSON
```
