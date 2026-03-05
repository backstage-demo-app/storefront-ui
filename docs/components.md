# Components

## Application Structure

```
src/
├── main.tsx          # Application entry point
├── App.tsx           # Root component with routing
├── App.css           # Application styles
├── index.css         # Global styles
└── test/
    ├── setup.ts      # Test configuration
    └── App.test.tsx   # Component tests
```

## App Component

The root component sets up React Router and renders the home page.

### Props

The `App` component does not accept any props. It serves as the root routing component.

### Routes

| Path | Component | Description       |
| ---- | --------- | ----------------- |
| `/`  | `Home`    | Main landing page |

## Styling

The application uses CSS Modules with a card-based layout system.
Global styles are defined in `index.css` and component-specific styles in `App.css`.

### Design Tokens

| Token         | Value                        | Usage             |
| ------------- | ---------------------------- | ----------------- |
| Primary Color | `#36baa2`                    | Links and accents |
| Text Color    | `#213547`                    | Body text         |
| Card Shadow   | `0 2px 8px rgba(0,0,0,0.08)` | Card elevation    |

## Adding New Components

1. Create a new file in `src/` (e.g., `src/MyComponent.tsx`)
2. Add a route in `App.tsx` if it needs its own page
3. Add tests in `src/test/`
