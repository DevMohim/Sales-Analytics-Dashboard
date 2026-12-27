# Sales Analytics Dashboard

A modern, responsive **Sales Analytics Dashboard** built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Recharts**. It presents yearly sales analytics for **2022, 2023, and 2024** using interactive charts and mock sales datasets, and it is structured around **Atomic Design** principles so that components stay small, reusable, and easy to extend.

> **Demo data notice:** All sales figures in this project are **mock/demo data** created for demonstration purposes. They are inspired by common retail/e-commerce datasets but were **not** downloaded from Kaggle or any other source.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Key Features](#2-key-features)
3. [Screenshots](#3-screenshots)
4. [Technologies Used](#4-technologies-used)
5. [Project Folder Structure](#5-project-folder-structure)
6. [Installation Instructions](#6-installation-instructions)
7. [Local Development](#7-local-development)
8. [Production Build](#8-production-build)
9. [Sales Dataset Explanation](#9-sales-dataset-explanation)
10. [Chart Implementation](#10-chart-implementation)
11. [Future Improvements](#11-future-improvements)
12. [GitHub Repository](#12-github-repository)

---

## 1. Project Overview

The Sales Analytics Dashboard is a single-page analytics application available at `/dashboard`. It lets a user pick a year, review dynamically calculated revenue statistics, visualise monthly sales with different chart types, and filter the displayed months with a custom minimum-sales threshold.

The project is intentionally front-end only: it uses local mock data, a lightweight data-access module, and React hooks for local state. There is no backend, database, or global state library, which keeps the architecture simple, professional, and easy to maintain.

**Goals**

- Demonstrate Atomic Design (atoms → molecules → organisms → templates → pages).
- Build reusable, modular React components with strict TypeScript.
- Provide interactive data visualisation with Recharts.
- Deliver a clean, accessible, responsive dashboard UI for desktop, tablet, and mobile.
- Keep a clear separation of concerns between data, business logic, and presentation.

---

## 2. Key Features

- **Year selection** — switch between 2022, 2023, and 2024 datasets.
- **Dynamic statistics** — Total Revenue, Total Orders, and Average Monthly Revenue are calculated from the selected year's dataset (never hardcoded).
- **Three chart types** — Bar, Line, and Pie charts, switchable at any time.
- **Interactive charts** — tooltips, legends, responsive containers, BDT currency formatting, and graceful empty states.
- **Custom sales threshold filter** — enter a minimum monthly sales amount to filter the displayed months; includes input validation and a reset option. Works with every chart type.
- **Reusable summary cards** — consistent presentation of key metrics.
- **Atomic component architecture** — atoms, molecules, organisms, templates, and pages.
- **Responsive layout** — optimised for desktop, tablet, and mobile.
- **Accessible controls** — keyboard-friendly inputs and selectors with clear labels and feedback.
- **Future-ready data layer** — mock data is accessed through a single module that can be swapped for an API later.

---

## 3. Screenshots

Screenshots are captured from the production build using the mock demo datasets.

### Desktop (1440px, Bar chart)

![Sales Analytics Dashboard on desktop showing 2024 bar chart](public/screenshots/dashboard-desktop.png)

### Mobile (390px)

![Sales Analytics Dashboard on mobile](public/screenshots/dashboard-mobile.png)

Screenshots live in `public/screenshots/`. Line and Pie charts are available from the Chart Type selector in the dashboard.

---

## 4. Technologies Used

| Technology | Purpose |
| --- | --- |
| [Next.js 15](https://nextjs.org) (App Router) | Framework, routing, server components |
| [React 19](https://react.dev) | Functional components and hooks |
| [TypeScript](https://www.typescriptlang.org) (strict) | Type-safe application code |
| [Tailwind CSS v4](https://tailwindcss.com) | Utility-first styling and responsive design |
| [Recharts](https://recharts.org) | Bar, Line, and Pie charts |
| [Lucide React](https://lucide.dev) | Icons |
| ESLint (`eslint-config-next`) | Linting and code quality |
| npm | Package management |
| Git & GitHub | Version control and hosting |

No unnecessary dependencies (state libraries, UI kits, backend services) are introduced.

---

## 5. Project Folder Structure

```text
sales-analytics-dashboard/
│
├── public/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── atoms/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── badge.tsx
│   │   │   └── chart-tooltip.tsx
│   │   │
│   │   ├── molecules/
│   │   │   ├── stat-card.tsx
│   │   │   ├── year-selector.tsx
│   │   │   ├── chart-type-selector.tsx
│   │   │   ├── sales-filter.tsx
│   │   │   └── dashboard-header.tsx
│   │   │
│   │   ├── organisms/
│   │   │   ├── dashboard-sidebar.tsx
│   │   │   ├── dashboard-header.tsx
│   │   │   ├── sales-overview.tsx
│   │   │   ├── sales-chart.tsx
│   │   │   └── statistics-section.tsx
│   │   │
│   │   └── templates/
│   │       └── dashboard-layout.tsx
│   │
│   ├── data/
│   │   ├── sales-2022.ts
│   │   ├── sales-2023.ts
│   │   ├── sales-2024.ts
│   │   └── sales-data.ts
│   │
│   ├── hooks/
│   │   └── use-sales-data.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   └── sales-utils.ts
│   │
│   └── types/
│       └── sales.ts
│
├── AGENTS.md
├── README.md
├── package.json
├── tsconfig.json
└── .gitignore
```

### Architecture at a glance

| Layer | Responsibility |
| --- | --- |
| **Atoms** | Smallest reusable UI elements: Button, Input, Badge, Chart Tooltip. |
| **Molecules** | Focused combinations of atoms: Year Selector, Chart Type Selector, Sales Filter, Stat Card, Dashboard Header. |
| **Organisms** | Larger reusable sections: Statistics Section, Sales Chart, Sales Overview, Dashboard Sidebar, Dashboard Header section. |
| **Templates** | Page-level layout defining the overall dashboard structure. |
| **Pages** | Route entry points: `/` (redirects to `/dashboard`) and `/dashboard`. |
| **Data** | Mock monthly sales records for 2022–2024, one file per year, accessed through the centralized `sales-data.ts` module. |
| **Hooks** | `use-sales-data` holds local dashboard state (year, chart type, threshold) and memoised derived values. |
| **Lib** | Pure utility functions: currency formatting, summary calculations, filtering, validation, `cn` class helper. |
| **Types** | Shared TypeScript interfaces such as `SalesData`. |

---

## 6. Installation Instructions

**Prerequisites:** Node.js 18.18+ (Node 20 LTS recommended) and npm.

```bash
git clone https://github.com/DevMohim/Sales-Analytics-Dashboard.git
cd Sales-Analytics-Dashboard
npm install
npm run dev
```

Then open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

---

## 7. Local Development

Start the development server with Turbopack:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and navigate to `/dashboard`. The page hot-reloads as you edit files.

Useful checks while developing:

```bash
npm run lint     # ESLint
npx tsc --noEmit # TypeScript type check
```

---

## 8. Production Build

Build and run the optimised production bundle:

```bash
npm run build
npm start
```

The production server runs on [http://localhost:3000](http://localhost:3000) by default.

---

## 9. Sales Dataset Explanation

- The dashboard ships with **three separate mock datasets**: `sales-2022.ts`, `sales-2023.ts`, and `sales-2024.ts`.
- Each dataset contains **12 monthly records (January–December)** with the same structure:

```ts
export interface SalesData {
  month: string;
  sales: number;  // monthly revenue in BDT
  orders: number; // number of orders in the month
}
```

- All monetary values are in **Bangladeshi Taka (BDT)** and are formatted as currency in the UI.
- The numbers are **realistic-looking demo values** generated for this assignment. They are not real company data and were **not downloaded from Kaggle**; they only take inspiration from common retail/e-commerce dataset patterns (seasonal peaks, gradual year-over-year growth).
- Datasets are kept in separate files so each year can be edited independently, and they share one consistent structure so chart and statistics components work identically across years.
- **Data access:** a selector (e.g. `getSalesByYear(year)`) returns the matching dataset. Components never import year files directly, so this selector can later be replaced by an API call without touching the UI.
- **Derived values:** Total Revenue, Total Orders, Average Monthly Revenue, and filtered records are computed from the selected dataset with utility functions — nothing is hardcoded.
- **Filtering:** when a threshold is entered, only months whose `sales` is greater than or equal to the threshold are shown. Statistics reflect the filtered view, and an empty state is displayed when no months match.

---

## 10. Chart Implementation

Charts are built with **Recharts** inside a reusable `SalesChart` organism. The component receives data via props and does not own dashboard state, so it can be reused with any dataset.

- **Chart types:** Bar, Line, and Pie, selected through the Chart Type Selector molecule.
- **State flow:** `use-sales-data` owns the selected year, chart type, and threshold. It derives the filtered dataset with `useMemo`, and the same filtered data is passed to all three chart types.
- **Currency formatting:** tooltips and axes format `sales` as BDT currency via a shared formatter in `lib/sales-utils.ts`.
- **Tooltips & legends:** each chart includes an accessible tooltip and an appropriate legend (series legend for Bar/Line, month legend for Pie).
- **Responsiveness:** every chart is wrapped in Recharts' `ResponsiveContainer` so it resizes with its parent on desktop, tablet, and mobile.
- **Pie chart notes:** the Pie chart plots each month's sales as a slice, using an accessible colour palette.
- **Empty states:** if the dataset or filtered result is empty (for example, a threshold higher than every month's sales), the chart area renders a clear "no data" message instead of an empty canvas.
- **Client boundary:** only the interactive dashboard subtree is a Client Component (`"use client"`); the `/dashboard` page and layout remain Server Components by default.

---

## 11. Future Improvements

- Replace mock data with a real sales API or database and add date-range filtering.
- Add loading skeletons and error states once data is fetched asynchronously.
- Add quarter/year-over-year comparisons and growth indicators.
- Allow exporting the filtered dataset or chart as CSV/PNG.
- Add unit tests for `sales-utils` and component tests for filters and chart switching.
- Persist the selected year, chart type, and threshold in the URL query string for shareable views.
- Add dark mode and additional accessibility refinements (reduced motion, richer ARIA descriptions).
- Add pagination or a data table view of monthly records.

---

## 12. GitHub Repository

- **Repository name:** `Sales-Analytics-Dashboard` (suggested name: `sales-analytics-dashboard`)
- **Repository link:** [https://github.com/DevMohim/Sales-Analytics-Dashboard](https://github.com/DevMohim/Sales-Analytics-Dashboard)

To clone and run the project locally:

```bash
git clone https://github.com/DevMohim/Sales-Analytics-Dashboard.git
cd Sales-Analytics-Dashboard
npm install
npm run dev
```

No secrets, API keys, or environment credentials are committed. Environment files are excluded via `.gitignore`.
