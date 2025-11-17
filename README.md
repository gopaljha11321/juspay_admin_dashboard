## JusPay Frontend Assignment – SaaS Dashboard

This project implements the Figma design for the **UI Developer Assignment** SaaS dashboard using React and TypeScript, with a focus on pixel-perfect implementation, smooth motion, and clean architecture.

### Tech stack

- **React 18 + TypeScript**
- **Vite** for fast dev/build
- Modern **CSS** with design tokens and CSS variables for light/dark themes

### Project structure (high level)

- `src/app` – application root (`App.tsx`) and providers
- `src/context` – shared context (e.g. `ThemeContext`)
- `src/components` – reusable layout and UI primitives
- `src/features/payments` – payments dashboard feature (summary cards, filters, table)
- `src/services` – mocked API layer
- `src/styles` – global styles and design tokens
- `src/utils` – formatting and sorting utilities

### Getting started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build:

```bash
npm run preview
```

Then open the printed URL in your browser.

### Features implemented

- **Pixel-focused layout** inspired by the shared Figma file, with:
  - Sidebar navigation
  - Top bar with avatar and dark mode toggle
  - Raised cards for key KPIs
  - Detailed payments table
- **Light / dark theme** with persisted preference (`localStorage`) and CSS variables.
- **Payments dashboard**:
  - Summary cards (total volume, success rate, average ticket size, pending settlements)
  - Search by customer, order ID, or payment ID
  - Filters by status and payment method
  - Sortable table columns (date, customer, amount)
  - Pagination over mocked data
- **Motion & microinteractions**:
  - Hover transitions on cards, table rows, sidebar entries, and buttons
  - Animated sidebar collapse/expand
  - Subtle theme toggle animation

### Design decisions

- A **feature-first architecture** (`features/payments`) keeps domain logic, data hooks, and UI co-located while UI primitives live in `components/ui`.
- **ThemeContext** manages global theme state and syncs a `data-theme` attribute on `<body>` so CSS variables can switch palettes without re-render-heavy logic.
- A small **mock API layer** (`services/api/paymentsApi.ts`) simulates latency to showcase loading states and microinteractions.
- Utility functions (`formatCurrency`, `formatDateTime`, `sortBy`) keep components focused on layout and behavior rather than formatting logic.

You can deploy the built `dist` folder to Vercel, Netlify, or GitHub Pages. Configure the platform to run `npm run build` and serve the `dist` output.




# juspay_admin_dashboard
