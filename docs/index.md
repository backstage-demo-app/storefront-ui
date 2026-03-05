# Storefront UI

E-commerce storefront dashboard for managing payments and monitoring service health.

## Overview

Storefront UI is a React + TypeScript single-page application that serves as the frontend for the demo platform. It consumes the **gateway-api** provided by gateway-service to display dashboards, manage payments, and monitor service health.

## Architecture

```
storefront-ui (3001) → gateway-service (8081) → payment-service (8080)
```

All API calls go through gateway-service — the frontend never calls payment-service directly.

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application starts at [http://localhost:3001](http://localhost:3001).

### Building

```bash
npm run build
```

## Pages

| Route | Page | Description |
|---|---|---|
| `/` | Dashboard | Overview with payment stats and recent transactions |
| `/payments` | Payments | Full payment list with create and refund actions |
| `/health` | Services | Live health status and service topology view |

## API Integration

All API calls use the gateway-service base URL: `http://localhost:8081/api/gateway`

| Frontend Action | Gateway Endpoint | Method |
|---|---|---|
| Load dashboard | `/api/gateway/dashboard` | GET |
| List payments | `/api/gateway/payments?status=all` | GET |
| Create payment | `/api/gateway/payments` | POST |
| Refund payment | `/api/gateway/payments/{id}/refund` | POST |
| Check health | `/api/gateway/services/health` | GET |

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Library |
| TypeScript 5.5 | Type Safety |
| Vite 5.4 | Build Tool |
| React Router | Client-side Routing |
| Docker / Nginx | Containerization |

## Owner

This service is owned by **group:default/v-kings** and is part of the **demo-platform** system.
