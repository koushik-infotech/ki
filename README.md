# Koushik Infotech Enterprise CMS Portal

An enterprise-grade, high-performance, full-stack Content Management System (CMS) and public portal engineered for **Koushik Infotech**—a leading mobile software agency specializing in native Android, iOS, and Kotlin Multiplatform application engineering.

This system is built from the ground up for edge environments (Cloudflare Workers, Cloudflare Pages, D1 Databases, and R2 Object buckets) while maintaining absolute compatibility with standard Node.js/Express full-stack servers.

---

## 🛠️ Technology Stack & Edge Architecture

### Frontend (Client SPA)
* **Vite + React 19** with custom fast router parsing for high-contrast UX transitions.
* **Tailwind CSS** with cohesive modern typography pairings (Space Grotesk headers and JetBrains Mono code tags).
* **Lucide Icons** for vector imagery across all device profiles.

### Backend (Server API)
* **Node.js Express & TypeScript** compiled via `esbuild` for ultra-fast startup times and full ESM compatibility.
* **SaaS Database Layer**: Unified CRUD handlers representing Cloudflare D1/KV storage patterns, persistent to `/src/db/data.json` for development.
* **Zero-Trust Access**: Simulated token-free secure administrative login handshake with detailed event audit trailing.

---

## 🚀 Installation & Local Development

### Prerequisites
* **Node.js** (v18.0.0 or higher recommended)
* **NPM** (v9.0.0 or higher)

### Setup Steps
1. **Clone and Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Parameters**:
   Copy `.env.example` to `.env` and fill in API coordinates (such as Gemini keys or server routes):
   ```bash
   cp .env.example .env
   ```

3. **Launch Local Live Server**:
   Spins up Express APIs, serves static HTML in dev mode, and tracks local file changes:
   ```bash
   npm run dev
   ```
   Open your browser to [http://localhost:3000](http://localhost:3000) to view the live portal.

4. **Compile Production Bundle**:
   Bundles client assets into `dist/` and compiles TypeScript Express server into a standalone CommonJS bundle (`dist/server.cjs`):
   ```bash
   npm run build
   ```

5. **Start Production Service**:
   ```bash
   npm run start
   ```

---

## ☁️ Cloudflare Edge Deployment Guide

The Koushik Infotech CMS is architected to execute seamlessly inside the Cloudflare distributed ecosystem:

### 1. Cloudflare Workers (Backend REST API)
Deploy `server.ts` to Cloudflare Workers using the Hono or Express wrapper:
```bash
npx wrangler deploy server.ts --name koushik-api
```

### 2. Cloudflare D1 Relational SQL Database
Initialize a secure D1 database instance:
```bash
npx wrangler d1 create koushik-db
```
Configure your wrangler configuration to bind the database:
```toml
[[d1_databases]]
binding = "DB"
database_name = "koushik-db"
database_id = "your-d1-unique-id"
```

### 3. Cloudflare R2 Object Storage (Media Manager)
Create a bucket for high-resolution images, direct APK files, and store screenshots:
```bash
npx wrangler r2 bucket create koushik-media-bucket
```

---

## ⚙️ REST API Endpoints Overview

The backend server exposes clean, JSON-compliant endpoints supporting standard CRUD:

| Endpoint | Method | Role | Description |
|---|---|---|---|
| `/api/apps` | `GET` | Public | Retrieve active published play store profiles |
| `/api/apps` | `POST` / `PUT` | Admin | Upsert app store specifications and ratings |
| `/api/blogs` | `GET` | Public | Retrieve published articles and engineering insights |
| `/api/contacts` | `POST` | Public | Submit client inquiry consultation sessions |
| `/api/settings` | `GET` | Public | Read branding logo URLs, WhatsApp phone numbers, and SEO keywords |
| `/robots.txt` | `GET` | Crawler | Serves live robot crawlers instructions from memory |
| `/app-ads.txt` | `GET` | Play Store | Authorize programmatic Play Store ad monetization |
| `/sitemap.xml` | `GET` | Crawler | Dynamically lists all custom pages, blog posts, and app slugs |

---

## 🛡️ WCAG AA Accessibility Compliance

Our corporate templates adhere strictly to modern compliance targets:
* **Interactive Focus Markers**: Focusable buttons include a `44px` minimum pointer target width for touch devices.
* **Typography Scaling**: Body sizes adjust dynamically to prevent screen overflows when text magnifying is activated.
* **Referrer Security Policies**: Image elements explicitly utilize `referrerPolicy="no-referrer"` to prevent domain leakage.

---

## 📜 Licensing

Distributed under the **MIT License**. Refer to `/LICENSE` in standard enterprise repositories for terms.
