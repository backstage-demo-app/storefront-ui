# Deployment

## Docker

### Building the Image

```bash
docker build -t storefront-ui:latest .
```

### Running the Container

```bash
docker run -p 3001:3001 storefront-ui:latest
```

### Multi-Stage Build

The Dockerfile uses a multi-stage build:

1. **Build stage**: Uses `node:20-alpine` to install dependencies and build the Vite app
2. **Production stage**: Uses `nginx:alpine` to serve the static files

This results in a minimal production image (~30MB).

## CI/CD Pipeline

The GitHub Actions pipeline (`.github/workflows/ci.yml`) runs on every push and PR:

```
Install → Lint → Test → Build → Docker Build
```

### Pipeline Steps

| Step         | Description       | Trigger          |
| ------------ | ----------------- | ---------------- |
| Install      | `npm ci`          | Always           |
| Lint         | `npm run lint`    | Always           |
| Test         | `npm test`        | Always           |
| Build        | `npm run build`   | Always           |
| Docker Build | Build & tag image | Main branch only |

## Environment Variables

| Variable | Description      | Default            |
| -------- | ---------------- | ------------------ |
| `PORT`   | Application port | 3001 |

## Nginx Configuration

The nginx config (`nginx.conf`) includes:

- SPA routing support (`try_files` with `/index.html` fallback)
- Health check endpoint at `/health`
- Configured to listen on port `3001`
