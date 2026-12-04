<div align="center">
  <img src="./public/logo.png" alt="AquaSphere Logo" width="160" />

  # AquaSphere

  ### From Pond to Profit.
  **Know Your Crop. Know Your Cost. Choose Your Buyer.**

  A unified B2B digital platform for Vannamei shrimp farm management, crop intelligence, harvest planning, and transparent farmer-buyer procurement.

  ![Next.js](https://img.shields.io/badge/Next.js_16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
  ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
  ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
  ![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
  ![Status](https://img.shields.io/badge/Status-Active_MVP-16A34A?style=for-the-badge)
  ![Hackathon](https://img.shields.io/badge/Built_for-SolveX_Hackathon-0891B2?style=for-the-badge)

  [Overview](#overview) · [Key Features](#key-features) · [Architecture](#system-architecture) · [Project Structure](#project-structure) · [Getting Started](#getting-started) · [Roadmap](#development-roadmap)
</div>

---

## Overview

**AquaSphere** is an aquaculture management and shrimp trading platform designed for coastal Vannamei shrimp farmers and commercial seafood buyers across Andhra Pradesh (Bhimavaram / West Godavari, Nellore, Krishna, Prakasam, Bapatla, East Godavari).

By connecting daily pond operations and real farm/pond land registries with harvest marketplaces and landed-cost procurement tools, AquaSphere empowers both sides of the trade:
- **Farmers**: Track active ponds, daily water quality, feed, growth sampling, expenses, and compare buyer offers by **net realization**.
- **Buyers**: Discover upcoming harvests, inspect farmer-shared crop traceability, compare suppliers by **total landed cost**, negotiate structured offers, and track purchase orders & payments.

> Our mission is to make shrimp farming and procurement more manageable, transparent, and economically informed.

---

## Problem Statement

Shrimp farmers often face fragmented pond records, rising feed and power costs, uncertain harvest timing, and opaque buyer pricing where headline rates hide transport and deduction costs. Meanwhile, buyers struggle to find verified harvest availability, consistent shrimp count/kg, and transparent landed costs.

AquaSphere bridges both sides:
- **Farmer-side intelligence**: *Which buyer offer gives me the best net realization?*
- **Buyer-side intelligence**: *Which harvest gives me the best total landed procurement outcome?*

---

## Key Features

### 1. OTP Authentication & Role-Based Portals
- Mobile OTP login & registration powered by **Message Central (VerifyNow v3)** with HMAC-signed HTTP-only session cookies (`AUTH_SECRET`) and MongoDB persistence.
- Supports **Farmer** and **Buyer** accounts (`Individual trader`, `Seafood wholesaler`, `Processing company`, `Exporter`, `Retail distributor`, `Procurement agent`).
- Shared Profile page (`/dashboard/profile`) and role-specific portals (`/farmer/*` and `/buyer/*`).

### 2. Farmer Portal (`/farmer/*`)
- **Farmer Dashboard (`/farmer/dashboard`)**: Multi-farm switcher, KPIs (Active Ponds, DOC, Expenses, Biomass, Cost/kg, Projected Net Profit), Quick Actions modal, Recharts growth & expense analytics, water quality cards, and buyer offer comparison.
- **Farm Details & Area Registry (`/farmer/farm-details`)**: MongoDB-backed multi-farm and multi-pond manager accessible from the profile navbar menu — supports recording individual pond areas (Acres & Hectares), total farm land area (auto-summed or custom with bunds/reserve), and whole-farmer combined area.
- **Dedicated Farmer Modules**: `/farmer/farms`, `/farmer/ponds`, `/farmer/records`, `/farmer/water-quality`, `/farmer/feed`, `/farmer/growth`, `/farmer/expenses`, `/farmer/analytics`, `/farmer/harvest`, `/farmer/simulator`, `/farmer/marketplace`, `/farmer/listings`, `/farmer/offers`, `/farmer/orders`, `/farmer/reports`, `/farmer/notifications`, `/farmer/settings`.

### 3. Buyer Portal (`/buyer/*`)
- **Buyer Procurement Dashboard (`/buyer/dashboard`)**: Active listings, active offers, confirmed orders, total purchase value, interactive Recharts market price trend & clickable size-wise daily pricing (`30`–`80 count/kg`), new farm listings, recent offers, and upcoming deliveries.
- **Marketplace & Crop Traceability (`/buyer/marketplace`, `/buyer/marketplace/[listingId]`)**: Filter harvests by district, count/kg, quantity, and lab-report status; inspect farmer-shared DOC, growth sampling, and water quality logs without exposing private farmer expenses; submit structured purchase offers with live **Buyer Landed Cost** & **Farmer Net Realization** calculation.
- **Landed Cost Comparison & Harvest Calendar (`/buyer/compare`, `/buyer/harvests`, `/buyer/saved`)**: Side-by-side landed cost calculator comparing transport, handling, effective ₹/kg, and savings; interactive December 2026 harvest calendar; saved harvest bookmarks.
- **Procurement Requirements (`/buyer/requirements`, `/buyer/requirements/new`)**: Publish quantity, count range, target price, and district criteria with rule-based farm supply matching.
- **Offers, Negotiations, Orders, Deliveries & Payments (`/buyer/offers`, `/buyer/negotiations`, `/buyer/orders`, `/buyer/deliveries`, `/buyer/payments`)**: Full offer revision history, 1-click PO generation upon counter acceptance, 6-stage order/delivery milestone updates, and payment reconciliation ledger (NEFT/RTGS, Bank Transfer, UPI, Cash).
- **Analytics, Reports & Business Profile (`/buyer/analytics`, `/buyer/reports`, `/buyer/profile`)**: Recharts procurement volume, landed cost, and count-share visualizations, CSV export, and GSTIN/FSSAI/MPEDA compliance profile backed by MongoDB (`buyer_workspaces` & `users`).

### 4. Bilingual Experience & Public Marketplace
- Instant **English / తెలుగు (Telugu)** switching across the landing page, Farmer Portal, and Buyer Portal.
- Public landing page (`/`) with interactive Harvest Simulator and Marketplace showcase (`/marketplace`).

---

## Technology Stack

| Layer | Technology |
| --- | --- |
| Full-stack framework | Next.js 16.5 (App Router, Turbopack, Cache Components) |
| Language | TypeScript |
| UI & Styling | React 19, Tailwind CSS v4 |
| Icons & Animation | Lucide React, Motion |
| Data Visualization | Recharts |
| Database | MongoDB Atlas (official `mongodb` Node.js driver) |
| Authentication & OTP | Message Central VerifyNow v3 + HMAC-SHA256 HTTP-only sessions |
| Localization | Custom English & Telugu (`తెలుగు`) support |
| Deployment | Vercel |

---

## System Architecture

```mermaid
flowchart TD
    F[Farmer] --> UI[Next.js 16 App Router Web App]
    B[Buyer] --> UI
    UI --> API[Next.js Route Handlers]
    API --> OTP[Message Central VerifyNow OTP]
    API --> AUTH[HMAC Session Cookies & Role Guards]
    AUTH --> FM[Farmer Portal & Farm Registry]
    AUTH --> BP[Buyer Procurement Workspace]
    FM --> DB[(MongoDB Atlas)]
    BP --> DB
```

---

## Project Structure

```text
solvex_hackathon/
├── public/
│   ├── logo.png
│   └── images/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/          # send-otp, verify-otp, session, profile, logout
│   │   │   ├── buyer/         # workspace persistence API
│   │   │   └── farmer/        # farm-details MongoDB API
│   │   ├── buyer/             # dashboard, marketplace, compare, harvests, offers, orders, payments, analytics, profile
│   │   ├── farmer/            # dashboard, farm-details, farms, ponds, records, simulator, marketplace, offers, orders
│   │   ├── dashboard/         # role redirector & shared profile page
│   │   ├── login/
│   │   ├── register/
│   │   ├── marketplace/
│   │   ├── globals.css
│   │   └── page.tsx
│   ├── components/
│   │   ├── buyer/             # BuyerSidebar, BuyerHeader, dashboard widgets, marketplace forms
│   │   ├── farmer/            # FarmerSidebar, FarmerHeader, dashboard widgets, farm-details builder
│   │   ├── dashboard/         # DashboardHeader, ProfileClient
│   │   ├── landing/           # Hero, FeaturesBento, HarvestSimulator, Navbar, Footer
│   │   └── ui/                # LanguageContext, MotionPrimitives
│   ├── hooks/                 # useBuyerPortal, useFarmerPortal
│   ├── lib/                   # auth, mongodb, messageCentral, farmDetails, farmAreaUtils, buyerStore
│   ├── models/                # buyer.ts, farmer.ts
│   └── services/              # buyerDemoData.ts, farmerDemoData.ts
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20+ and `npm`
- MongoDB Atlas cluster (or local MongoDB instance)
- Message Central account (`https://cpaas.messagecentral.com/`) for live SMS OTP (or set `OTP_DEV_FALLBACK=true` for local testing)

### Installation

```bash
git clone <YOUR_REPOSITORY_URL>
cd solvex_hackathon
npm install
```

Create a `.env.local` file from `.env.example` and configure your credentials:

```bash
cp .env.example .env.local
```

Required environment variables (see [.env.example](./.env.example)):
- `MONGODB_URI`
- `MONGODB_DB` (`aquasphere`)
- `AUTH_SECRET`
- `MESSAGE_CENTRAL_CUSTOMER_ID`
- `MESSAGE_CENTRAL_AUTH_TOKEN`
- `MESSAGE_CENTRAL_PASSWORD` *(or `MESSAGE_CENTRAL_KEY`)*
- `MESSAGE_CENTRAL_EMAIL`
- `MESSAGE_CENTRAL_BASE_URL` (`https://cpaas.messagecentral.com/`)
- `OTP_DEV_FALLBACK` (`true` for local dev, `false` for production)

> Never commit `.env.local` or private credentials to GitHub.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Lint & Production Build

```bash
npm run lint
npm run build
```

---

## Development Roadmap

- [x] Project initialization and AquaSphere UI design system
- [x] Responsive landing page, English/Telugu switch, and interactive Harvest Simulator
- [x] Message Central OTP authentication and role-based access control (Farmer & Buyer)
- [x] Farmer Portal dashboard, crop analytics, water/feed/growth/expense logging, and offer comparison
- [x] MongoDB-backed Farm Details & Area Registry (multi-farm, multi-pond, pond & whole-farmer areas)
- [x] Buyer Procurement Portal (dashboard, price trends, marketplace, crop traceability, landed-cost comparison, requirements matching, structured offers, PO & delivery tracking, payments, analytics)
- [ ] Cloudinary media upload integration for profile & pond harvest photos
- [ ] Real-time farmer-to-buyer live listing publication sync across accounts
- [ ] PWA offline enhancements and hackathon cloud deployment

---

## Data Privacy and Responsible Use

AquaSphere keeps private farmer expenses, margins, and competing buyer offers confidential. Shared crop records improve transparency for buyers but do not independently certify food safety or export eligibility. Demonstration listings, prices, and analytics values are clearly provided as illustrative sample data.

---

## Hackathon

Built for the **SolveX Hackathon** to empower Vannamei shrimp farmers and coastal aquaculture buyers with transparent crop economics and procurement intelligence.

---

<div align="center">
  <strong>AquaSphere</strong><br />
  Smarter Farming. Transparent Trading. Better Decisions.<br /><br />
  Built with purpose for the aquaculture community.
</div>
