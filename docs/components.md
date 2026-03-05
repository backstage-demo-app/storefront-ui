# Components

## Application Structure

```
src/
├── main.tsx          # Application entry point
├── App.tsx           # Root component with routing, pages, and API logic
├── App.css           # Dashboard theme styles
└── index.css         # Global styles
```

## Pages

### Dashboard (`/`)

Displays an overview of the payment platform fetched from `/api/gateway/dashboard`:

- **Stats grid** — Total payments, revenue, completed, and refunded counts
- **Recent transactions table** — Last 5 payments with ID, order, amount, method, status, and date

### Payments (`/payments`)

Full payment management page using `/api/gateway/payments`:

- **Payment list** — All payments with ID, order, customer, amount, method, status, date
- **Create payment** — Generates a randomized test payment via POST
- **Refund** — One-click refund button on completed payments

### Services Health (`/health`)

Service topology and health monitoring using `/api/gateway/services/health`:

- **Topology view** — Visual diagram: storefront-ui → gateway-service → payment-service
- **Live status** — UP/DOWN indicators for each service
- **Raw health data** — JSON output from the health endpoint

## Shared Components

### Nav

Navigation bar with brand logo and links to Dashboard, Payments, and Services pages. Highlights the active route.

## Styling

The application uses a dashboard theme defined in `App.css`:

| Element | Description |
|---|---|
| `.nav` | Top navigation bar |
| `.stats-grid` | 4-column grid of stat cards |
| `.stat-card` | Individual stat with value and label |
| `.table` | Striped data table |
| `.badge` | Pill badge for payment methods |
| `.status` | Color-coded status indicator (completed=green, refunded=amber) |
| `.topology` | Service topology visualization |
| `.btn` | Action buttons (primary, warn, small variants) |

## Adding New Pages

1. Create a new component function in `App.tsx`
2. Add a `<Route>` in the `App` component
3. Add a nav link in the `Nav` component
