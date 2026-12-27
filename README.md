# summit_wanderlust

A React website built with Vite and Tailwind CSS.

## Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally

## Hosting

The site runs on Cloudflare Workers static assets (`wrangler.jsonc`). Cloudflare runs `npm run build` and `npm run deploy` on every push to `main`. Redirects are in `public/_redirects` and headers in `public/_headers`. Videos go through `cloudflare/worker.mjs`, because Safari needs byte ranges to play them.
