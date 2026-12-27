# Sales Analytics Dashboard

A responsive, single-page sales analytics dashboard built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**. It explores monthly sales revenue and order counts for **2022, 2023, and 2024** using mock demo datasets, switchable Bar/Line/Pie charts, dynamically calculated statistics, and a custom minimum-sales threshold filter.

The codebase is organized around **Atomic Design** so that UI elements stay small, reusable, and easy to extend.

> **Demo data notice:** All figures in this project are mock/demo data generated for demonstration purposes. They are inspired by common retail and e-commerce seasonal patterns, but they are **not real company data** and were **not downloaded from Kaggle** or any other source.

---

## Overview

The dashboard is available at [`/dashboard`](http://localhost:3000/dashboard); the root route `/` redirects there. A user can:

1. Pick a year (2022, 2023, or 2024).
2. Review Total Revenue, Total Orders, and Average Monthly Revenue for the months currently shown.
3. Switch between Bar, Line, and Pie charts.
4. Enter a minimum monthly sales amount to filter which months are displayed, with validation, a match counter, and a Reset button.

Dashboard state lives entirely in local React state on the client; there is no backend, database, authentication, or global state library. All monetary values are in **US Dollars (USD)**.

---

## Features

- **Year selection** — toggle between the 2022, 2023, and 2024 datasets.
- **Dynamic statistics** — Total Revenue, Total Orders, and Average Monthly Revenue are computed from the displayed monthly records (never hardcoded). The cards also show how many of the year's 12 months are included.
- **Interactive charts** — Bar, Line, and Pie charts rendered with Recharts, each with:
  - Responsive sizing via `ResponsiveContainer`
  - Custom tooltip showing the month and USD revenue
  - Legend (series legend for Bar/Line, month legend for Pie)
  - USD currency formatting (full values in tooltips, compact values on the Y axis)
  - A clear empty state when no months match
- **Custom sales threshold filter** — enter a minimum monthly sales amount in USD:
  - Only months with `sales >= threshold` are shown
  - Applies to every chart type, the statistics cards, and the month count
  - The threshold is kept when switching years or chart types
  - Invalid input (non-numeric or negative) shows an inline error and leaves the full year displayed
  - An empty input or `0` applies no filter
  - A **Reset** button clears the threshold and restores all months
- **Match counter** — a badge shows `N of 12 months` for the current selection; it turns red when no months match.
- **Responsive layout** — fixed sidebar on large screens, compact top bar and full-width segmented controls on tablet and mobile.
- **Accessible controls** — labelled inputs, `aria-pressed` toggle buttons, `aria-invalid` and described error messages (`role="alert"`), visible focus rings, and semantic landmarks/headings.
- **Atomic component architecture** — atoms, molecules, organisms, templates, and pages.
- **Future-ready data layer** — mock datasets are read through one data-access module that can later be replaced by an API call.

---

## Technologies

| Technology | Version | Purpose |
| --- | --- | --- |
| [Next.js](https://nextjs.org) (App Router) | 15.5.31 | Routing, Server/Client Components, build tooling (Turbopack) |
| [React](https://react.dev) | 19.1.0 | Functional components and hooks |
| [TypeScript](https://www.typescriptlang.org) | 5.x (strict) | Type-safe application code |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Utility-first styling and responsive layout |
| [Recharts](https://recharts.org) | 3.11.3 | Bar, Line, and Pie charts |
| [Lucide React](https://lucide.dev) | 1.96.0 | Icons |
| [Geist](https://vercel.com/font) | via `next/font/google` | Sans-serif typography |
| ESLint + `eslint-config-next` | 9.x / 15.5.31 | Linting |
| npm | — | Package manager |

No shadcn/ui, state-management library, data-fetching library, or testing framework is installed.

---

## Screenshots

Screenshots are captured from the production build using the mock datasets.

**Desktop (1440px, 2024 Bar chart)**

![Sales Analytics Dashboard on desktop](public/screenshots/dashboard-desktop.png)

**Mobile (390px, 2024 Bar chart)**

![Sales Analytics Dashboard on mobile](public/screenshots/dashboard-mobile.png)

Source files: `public/screenshots/dashboard-desktop.png` and `public/screenshots/dashboard-mobile.png`. Line and Pie views are available from the **Chart type** selector in the dashboard.

---

## Architecture

### Atomic Design layers

| Layer | Location | Contents |
| --- | --- | --- |
| **Atoms** | `src/components/atoms/` | `Button`, `Input`, `Badge`, `ChartTooltip` |
| **Molecules** | `src/components/molecules/` | `StatCard`, `YearSelector`, `ChartTypeSelector`, `SalesFilter`, `DashboardHeader` (page title block) |
| **Organisms** | `src/components/organisms/` | `DashboardHeader` (top app bar), `DashboardSidebar`, `StatisticsSection`, `SalesChart` (plus individual chart components), `SalesOverview` (interactive dashboard section) |
| **Templates** | `src/components/templates/` | `DashboardLayout` (sidebar + top bar + main content shell) |
| **Pages** | `src/app/` | `/dashboard` page and the `/` redirect |

### Server and Client Components

- **Server Components by default:** the `/dashboard` page, `DashboardLayout`, `DashboardSidebar`, the top-bar `DashboardHeader`, the heading molecule, and metadata/root layout.
- **Client boundary:** `SalesOverview` (`"use client"`) is the single interactive orchestrator. It uses the `useSalesData` hook and renders the statistics, controls toolbar, and sales chart. `SalesChart` and the chart components also declare `"use client"` because Recharts requires a client runtime.

### State and data flow

```
useSalesData (src/hooks/use-sales-data.ts)
├── state: selectedYear (default 2024), chartType (default "bar"), thresholdInput (raw string)
├── useMemo: yearData          = getSalesByYear(selectedYear)
├── useMemo: threshold         = validateThresholdInput(thresholdInput)
├── useMemo: filteredData      = filterByMinimumSales(yearData, threshold.value)
├── useMemo: summary           = calculateSalesSummary(filteredData)
└── useCallback: resetFilter   = setThresholdInput("")
```

- All statistics and charts are derived from `filteredData`, so year changes, chart switches, and threshold edits stay in sync.
- When the threshold input is invalid, `threshold.value` is `null` and the full year is displayed while the error message is shown.
- Chart components are state-free and receive `data` and `chartType` through props.

---

## Folder Structure

```text
Sales-Analytics-Dashboard/
│
├── public/
│   └── screenshots/
│       ├── dashboard-desktop.png
│       └── dashboard-mobile.png
│
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx              # /dashboard route (Server Component)
│   │   ├── globals.css               # Tailwind import, light theme tokens, font
│   │   ├── layout.tsx                # Root layout, Geist fonts, metadata
│   │   └── page.tsx                  # / -> redirect to /dashboard
│   │
│   ├── components/
│   │   ├── atoms/
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── chart-tooltip.tsx
│   │   │   └── input.tsx
│   │   │
│   │   ├── molecules/
│   │   │   ├── chart-type-selector.tsx
│   │   │   ├── dashboard-header.tsx
│   │   │   ├── sales-filter.tsx
│   │   │   ├── stat-card.tsx
│   │   │   └── year-selector.tsx
│   │   │
│   │   ├── organisms/
│   │   │   ├── dashboard-header.tsx   # Top app bar
│   │   │   ├── dashboard-sidebar.tsx
│   │   │   ├── sales-chart.tsx        # SalesChart + Bar/Line/Pie charts
│   │   │   ├── sales-overview.tsx     # Client orchestrator
│   │   │   └── statistics-section.tsx
│   │   │
│   │   └── templates/
│   │       └── dashboard-layout.tsx
│   │
│   ├── data/
│   │   ├── sales-2022.ts             # Mock monthly data for 2022
│   │   ├── sales-2023.ts             # Mock monthly data for 2023
│   │   ├── sales-2024.ts             # Mock monthly data for 2024
│   │   └── sales-data.ts             # Centralized data-access module
│   │
│   ├── hooks/
│   │   └── use-sales-data.ts         # Local dashboard state + memoized derivations
│   │
│   ├── lib/
│   │   ├── sales-utils.ts            # Formatting, summary, filtering, validation
│   │   └── utils.ts                  # cn() class-name helper
│   │
│   └── types/
│       └── sales.ts                  # SalesData, SalesSummary, SalesYear, ChartType
│
├── AGENTS.md
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── .gitignore
```

---

## Installation and Setup

**Prerequisites:** Node.js 18.18 or later and npm.

```bash
git clone https://github.com/DevMohim/Sales-Analytics-Dashboard.git
cd Sales-Analytics-Dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000); you will be redirected to [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

> Replace the clone URL with your own fork's URL if you are working from a fork.

---

## Development and Production Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with Turbopack at `http://localhost:3000` |
| `npm run lint` | Runs ESLint across the project |
| `npx tsc --noEmit` | Runs the TypeScript type checker without emitting files |
| `npm run build` | Creates an optimized production build |
| `npm start` | Serves the production build at `http://localhost:3000` |

Production workflow:

```bash
npm run build
npm start
```

Run `npm run build` before `npm start`. Avoid running `npm run dev` and `npm run build` (or `npm start`) at the same time against the same project, because both use the `.next` directory. If the dev server reports stale build errors, stop it, delete `.next`, and run `npm run dev` again.

---

## Mock Dataset

- **Location:** `src/data/sales-2022.ts`, `src/data/sales-2023.ts`, `src/data/sales-2024.ts`.
- **Shape:** 12 monthly records per year (January–December), all using the same `SalesData` interface from `src/types/sales.ts`:

```ts
export interface SalesData {
  month: string;
  sales: number;  // monthly revenue in US Dollars (USD)
  orders: number; // number of orders in the month
}
```

- **Nature of the data:** realistic-looking demo values created for this project, with seasonal patterns (for example spring and November–December peaks) and gradual year-over-year growth. They are **not** real sales data and were **not** downloaded from Kaggle.
- **Currency:** all revenue values are in USD and formatted with `Intl.NumberFormat` (`en-US`, `currency: "USD"`). The mock figures were derived from illustrative BDT amounts at a **fixed demo rate of 1 USD = 120 BDT** and rounded to whole dollars; this is not a live exchange rate.
- **Access layer:** components and hooks never import year files directly. They use `src/data/sales-data.ts`:

| Export | Purpose |
| --- | --- |
| `SALES_YEARS` | Available years in display order (`[2022, 2023, 2024]`) |
| `getAvailableYears()` | Returns a copy of the available years |
| `getSalesByYear(year)` | Returns the year's monthly records, or `[]` for an unsupported year |
| `isSalesYear(value)` | Type guard that narrows a number to `SalesYear` |

To connect a real API later, replace the implementation of these functions without touching the UI.

- **Utilities (`src/lib/sales-utils.ts`):**
  - `formatUSD(amount)` — full currency, e.g. `$6,183`
  - `formatCompactUSD(amount)` — compact axis labels, e.g. `$6.2K`
  - `formatNumber(value)` — thousands-separated counts, e.g. `12,476`
  - `calculateSalesSummary(data)` — totals and average; returns zeros for an empty dataset
  - `filterByMinimumSales(data, minimum)` — records with `sales >= minimum`; `null`/non-finite/non-positive thresholds return all records
  - `validateThresholdInput(raw)` — returns `{ value, error }`; empty input is valid and means “no threshold”

- **Current totals (unfiltered):**

| Year | Total Revenue (USD) | Total Orders | Average Monthly Revenue (USD) |
| --- | --- | --- | --- |
| 2022 | $87,884 | 9,878 | $7,324 |
| 2023 | $101,725 | 11,135 | $8,477 |
| 2024 | $118,034 | 12,476 | $9,836 |

---

## Chart Implementation

Charts are implemented in `src/components/organisms/sales-chart.tsx` using Recharts.

| Component | Description |
| --- | --- |
| `SalesBarChart` | Indigo vertical bars with rounded tops (max width 44px) |
| `SalesLineChart` | Indigo monotone line with small dots and a ringed active dot |
| `SalesPieChart` | Donut chart with a 12-colour palette and month legend |
| `SalesChart` | Card shell (title, description, icon) that renders the chart matching the `chartType` prop |

Shared details:

- **Props-driven:** every chart accepts `data: readonly SalesData[]`, optional `height` (default `320`), and `className`. They hold no dashboard state.
- **Responsiveness:** each chart is wrapped in Recharts' `ResponsiveContainer` with `width="100%"` and a fixed pixel height. Month ticks are shortened to three letters and thin out automatically on narrow screens.
- **Tooltip:** `ChartTooltip` (`src/components/atoms/chart-tooltip.tsx`) renders the month, a colour marker, the series name, and the value formatted as full USD (for example, `January · Sales (USD) · $8,183`). The Pie chart tooltip shows the month and USD amount.
- **Legends:** Bar and Line charts show a `Sales (USD)` legend; the Pie chart lists the displayed months.
- **Axes:** the X axis shows month names, the Y axis uses compact USD ticks (for example, `$0`, `$3.5K`, `$7K`, `$10.5K`, `$14K` for the 2024 dataset), and horizontal gridlines use a dashed slate stroke.
- **Empty state:** if `data` is empty (for example, a threshold above every month), every chart renders a dashed panel with an icon and “No sales data to display” instead of an empty plot.
- **Selection logic:** `SalesChart` chooses the chart with a simple `chartType` check (`"bar"`, `"line"`, `"pie"`). The same filtered dataset is passed to whichever chart is active, so all three respond identically to year and threshold changes.

---

## Future Improvements

The following are **not implemented** and are listed only as possible next steps:

- Replace mock data with a real API or database and add asynchronous loading, error, and retry states.
- Persist the selected year, chart type, and threshold in the URL query string for shareable views.
- Add year-over-year comparisons, growth indicators, and quarter-level aggregation.
- Export the filtered dataset or chart as CSV/PNG.
- Add a data-table view of monthly records alongside the charts.
- Add automated tests (unit tests for `sales-utils`, component tests for filtering and chart switching, end-to-end tests for the dashboard).
- Add dark mode and further accessibility refinements such as reduced-motion handling and richer chart descriptions.
- Promote Card and Select patterns into shared atoms if more pages need them.

---

## GitHub Repository

- **Repository:** [https://github.com/DevMohim/Sales-Analytics-Dashboard](https://github.com/DevMohim/Sales-Analytics-Dashboard)
- **Default branch:** `main`
- **Clone URL:** `https://github.com/DevMohim/Sales-Analytics-Dashboard.git`

No secrets, API keys, or environment credentials are committed. Environment files are excluded through `.gitignore`.
