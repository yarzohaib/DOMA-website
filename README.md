# DOMA — Premium Furniture Marketplace

A modern multi-vendor e-commerce platform for premium furniture and home décor. Customers can discover, visualize, and purchase furniture while vendors manage their products, orders, and storefronts through dedicated dashboards.

**Live Site:** https://thedoma.shop

**Backend API:** https://doma-backend.onrender.com

---

## Features

### Customer

- Browse products by category with filtering and search
- Detailed product pages with 3D/AR model support
- Shopping cart, wishlist, and checkout flow
- SafePay payment integration (success/cancel handling)
- Google OAuth and email/password authentication
- AI-powered furniture redesign tool (`/redesign`)
- View individual vendor storefronts

### Vendor

- Dashboard with revenue charts and order statistics
- Add and manage product listings
- Track and fulfill customer orders
- Manage vendor profile and store information

---

## Tech Stack

| Category  | Technologies                                    |
| --------- | ----------------------------------------------- |
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling   | Tailwind CSS 4, Radix UI, Lucide React          |
| Charts    | Recharts                                        |
| Auth      | Google OAuth (`@react-oauth/google`), JWT       |
| Payments  | SafePay                                         |
| Linting   | ESLint 9                                        |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <repo-url>
cd fyp-frontend
npm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=<your-backend-url>
NEXT_PUBLIC_GOOGLE_CLIENT_ID=<your-google-client-id>

SAFEPAY_API_KEY=<your-safepay-api-key>
SAFEPAY_SECRET_KEY=<your-safepay-secret-key>
SAFEPAY_WEBHOOK_SECRET=<your-safepay-webhook-secret>
SAFEPAY_ENVIRONMENT=sandbox
SAFEPAY_REDIRECT_URL=<backend-url>/api/payments/safepay/confirm
SAFEPAY_CANCEL_URL=<backend-url>/api/payments/safepay/cancel
SAFEPAY_FRONTEND_SUCCESS_URL=<site-url>/payment/success
SAFEPAY_FRONTEND_CANCEL_URL=<site-url>/payment/cancel
```

### Running Locally

```bash
npm run dev       # Development server at http://localhost:3000
npm run build     # Production build
npm start         # Start production server
npm run lint      # Run ESLint
```

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # Login, signup, forgot password
│   ├── (customer)/       # Cart, checkout, wishlist, profile
│   ├── (vendor)/         # Dashboard, add product, orders
│   ├── products/         # Product catalog and detail pages
│   ├── store/[id]/       # Individual vendor storefronts
│   ├── redesign/         # AI furniture redesign tool
│   └── payment/          # Payment success/cancel pages
├── components/           # Reusable UI and feature components
├── contexts/             # AuthContext, CartContext
├── hooks/                # useBackendCart, useWishlist
└── lib/
    ├── payload.ts        # All backend API calls
    ├── Types.ts          # TypeScript type definitions
    └── utils.ts          # Shared utilities
```

---

## Architecture

- **Route Groups** — `(auth)`, `(customer)`, and `(vendor)` organize pages by role without affecting URLs
- **Server & Client Components** — Server components handle data fetching; client components handle interactivity
- **Global State** — Auth and cart state managed via React Context
- **Static Revalidation** — Product pages revalidate every 60 seconds

---

## Deployment

The frontend is deployed on [Vercel](https://vercel.com). Set all environment variables in the Vercel project settings before deploying.

```bash
npm run build
```
