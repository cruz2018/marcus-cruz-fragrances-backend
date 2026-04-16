# Frontend Stack Plan — Marcus Cruz Fragrance (Confluence‑Style)

## Purpose
Define the technology stack and architecture for the public website and admin dashboard.

## Requirements
- Modern, responsive UI for catalog, user auth, and admin features
- Easy integration with existing NestJS backend API
- SEO‑friendly and fast performance
- Scalable for future features (e.g., e‑commerce, analytics)

## Stack Options

### 1. Next.js (React)
- **Why:** Industry standard for SSR/SSG, SEO, and API integration
- **Features:**
  - Server‑side rendering (SSR) and static site generation (SSG)
  - Built‑in routing, API routes, and middleware
  - Easy integration with backend via fetch/Axios
  - Rich ecosystem (UI libraries, auth, analytics)
- **Recommended for:** Public catalog, user dashboard, admin portal

### 2. Vue.js (Nuxt)
- **Why:** Flexible, fast, and developer‑friendly
- **Features:**
  - SSR/SSG with Nuxt
  - Component‑driven UI
  - Good ecosystem for forms, state, and UI
- **Recommended for:** If team prefers Vue

### 3. SvelteKit
- **Why:** Lightweight, fast, and modern
- **Features:**
  - SSR/SSG
  - Minimal bundle size
  - Simple state management
- **Recommended for:** Small teams, rapid prototyping

## Decision
**Next.js (React) is recommended** for Marcus Cruz Fragrance:
- Best balance of performance, SEO, and developer experience
- Easy to hire React/Next.js devs
- Strong community and plugin support

## Architecture Overview
- **Pages:** Home, Catalog, Fragrance Detail, Login/Register, User Dashboard, Admin
- **API Integration:** Fetch/Axios calls to NestJS backend
- **UI Library:** Tailwind CSS or Material UI for fast styling
- **Auth:** JWT‑based, integrated with backend
- **Deployment:** Vercel, Netlify, or similar

## Next Steps
1. Scaffold Next.js project
2. Set up API integration and auth
3. Build catalog and user flows
4. Add admin features

---

_This plan is documented for technical and business stakeholders. See docs/website/ for updates._
