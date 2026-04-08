# Chini Halwai Sweet Shop

## Overview

Full-stack eCommerce website for Chini Halwai — a traditional Indian sweet shop in Morena (M.P.) founded in 1983. Features a 3D-animated homepage with floating sweets, 255+ products, cart system, and admin panel.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19 + Vite + Tailwind CSS + Framer Motion
- **3D Animation**: Canvas API (floating sweet shapes)
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Brand Details

- **Name**: Chini Halwai
- **Founded**: 1983
- **Founder**: Kishanlal Mangal Ji
- **Proprietor**: Amit Mangal
- **Location**: Station Road, Morena (M.P.)
- **Contact**: +91 94251-21297, +91 6266432105

## Pages

- `/` — Homepage with floating sweets animation, featured products, brand story
- `/products` — Full product grid with 255+ items, filters, search, sort
- `/products/:id` — Product detail page
- `/cart` — Cart with checkout form
- `/about` — Brand story, founder memorial, location, contact
- `/admin` — Admin panel: product CRUD, order management, stats

## Database Schema

- `products` — id, name, description, price, category, image_url, weight, in_stock, featured, created_at
- `orders` — id, customer_name, customer_phone, customer_email, delivery_address, items (jsonb), total_amount, status, created_at

## Categories

- Ladoo (50 products)
- Barfi (46 products)
- Kaju (45 products)
- Namkeen (51 products)
- Gift Box (63 products)

## Assets

- Logo: `attached_assets/Screenshot_2026-04-08_214131_1775664966001.png`
- Founder photo: `attached_assets/WhatsApp_Image_2026-04-08_at_4.58.55_PM_1775665019510.jpeg`
- Shop interior: `attached_assets/WhatsApp_Image_2026-04-08_at_4.58.55_PM_(1)_1775665025198.jpeg`
- Product images: AI-generated via Pollinations AI (https://image.pollinations.ai/)
