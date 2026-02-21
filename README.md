# FashionHub – Women's & Girls' Clothing

A modern e-commerce frontend for women's and girls' fashion (sarees, kurtis, dresses, ethnic wear). Built with **Next.js 15**, **React 19**, and **Tailwind CSS**.

## Features

- **Home**: Hero, featured categories, featured products, testimonials
- **Category & product pages**: Grid/list views, filters, product detail with gallery
- **Cart & wishlist**: Sidebar cart, persistent cart (localStorage), wishlist
- **Checkout flow**: Cart → Checkout → (placeholder for payment)
- **Policy pages**: Shipping, returns, privacy, terms, cookies, FAQ, help, size guide
- **Account**: Order history and profile placeholder
- **SEO**: Sitemap, robots.txt, metadata, Open Graph
- **Production-ready**: Error boundaries, 404, security headers, env example

## Getting started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

The production build currently skips ESLint and TypeScript strict checks (`next.config.ts`) so it completes on all environments. To enforce them, set `eslint.ignoreDuringBuilds` and `typescript.ignoreBuildErrors` to `false` and fix any reported issues.

## Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Full public URL of the site (e.g. `https://yourdomain.com`). Used for sitemap, robots, and Open Graph. |

Optional: add any API keys or feature flags (see `.env.example`).

## Production checklist

Before going live:

1. **Set `NEXT_PUBLIC_SITE_URL`** in your hosting environment to your real domain.
2. **Replace placeholder content**: product data, images, and copy are sample data; connect to your CMS or API.
3. **Payments**: Checkout is UI-only; integrate Stripe, Razorpay, or your payment provider.
4. **Analytics**: Add your analytics (e.g. GA) via `NEXT_PUBLIC_*` or a script in the layout.
5. **Error monitoring**: In `src/app/error.tsx` and `src/app/global-error.tsx`, uncomment and configure your error reporting (e.g. Sentry).
6. **HTTPS**: Ensure the app is served over HTTPS (handled by Vercel/Netlify/etc. by default).

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Set `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables.
4. Deploy.

### Other platforms

- **Docker**: Use the official [Next.js Docker example](https://github.com/vercel/next.js/tree/canary/examples/with-docker) and set env vars in the container.
- **Node**: Run `npm run build && npm start` with `NODE_ENV=production` and `PORT` set as needed.

## Project structure

```
src/
├── app/              # App Router pages and layouts
│   ├── not-found.tsx # 404 page
│   ├── error.tsx     # Error boundary
│   ├── global-error.tsx
│   ├── loading.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── (pages)
├── components/       # React components
├── contexts/         # Cart, Wishlist
├── lib/              # Utils (e.g. formatPrice)
└── middleware.ts     # Security headers
```

## License

Private. All rights reserved.
