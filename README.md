# LUMINA Photography Storefront — Onboarding Guide

Welcome to the **LUMINA** project! This repository contains a premium, high-fidelity digital catalog and e-commerce experience for the LUMINA Professional Series camera and lens ecosystems. 

This guide will help you understand the architecture, setup the development environment, and make your first contributions.

---

## 1. Project Overview & Tech Stack

LUMINA is built as a highly interactive, fluid frontend storefront application utilizing modern React and Next.js features.

* **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with PostCSS integration
* **Type System**: TypeScript
* **Icons**: Google Material Symbols Outlined (CDN-loaded in `globals.css`)

---

## 2. Directory Structure

```text
luminiaa/
├── app/                  # Main Next.js application folder
│   ├── components/       # UI View segments
│   │   ├── BagView.tsx        # Shopping bag & checkout flow
│   │   ├── CollectionsView.tsx # Catalog grid and item list
│   │   ├── ConfigureView.tsx   # Premium 360-tilt product customizer
│   │   └── HomeView.tsx        # Hero landing page
│   ├── data.ts           # Product details and starting states
│   ├── globals.css       # Tailwind directives & design system tokens
│   ├── layout.tsx        # Root HTML shell & SEO Metadata configuration
│   ├── page.tsx          # Main View Controller & core state machine
│   └── types.ts          # TypeScript interfaces (Product, CartItem, etc.)
├── next.config.ts        # Next.js configurations
├── postcss.config.mjs    # PostCSS configs for Tailwind v4 integration
├── tsconfig.json         # TypeScript compiler configurations
└── package.json          # Node scripts and dependencies
```

---

## 3. Getting Started

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or later recommended) and **npm** installed on your machine.

### Installation & Run

1. **Clone the repository** and navigate to the project directory.
2. **Install all packages**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Copy `.env.example` to create your local variables configuration file:
   ```bash
   cp .env.example .env.local
   ```
   *(Ensure you populate `GEMINI_API_KEY` in `.env.local` if you are using AI assistant features.)*
4. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the application.

---

## 4. Key Development Workflows

### A. How to Add a New Product to the Catalog
1. Open [app/data.ts](file:///c:/Users/cooolbite/Desktop/luminiaa/app/data.ts).
2. Append a new product object to the `collectionsProducts` array following the `Product` type contract from [app/types.ts](file:///c:/Users/cooolbite/Desktop/luminiaa/app/types.ts).
3. The catalog interface in `CollectionsView` will automatically parse and display the new item.

### B. Adjusting Colors and Design System
* The website's harmony is dictated by custom theme variables. 
* Open [app/globals.css](file:///c:/Users/cooolbite/Desktop/luminiaa/app/globals.css) and look at the `@theme` block.
* You can update core colors like `--color-primary` or surface/text variables (`--color-surface-background`, `--color-on-surface`) to quickly modify styling accents application-wide.

### C. Implementing New Modals
* Modals are managed in [app/page.tsx](file:///c:/Users/cooolbite/Desktop/luminiaa/app/page.tsx).
* Add your modal name to the `activeModal` state union:
  ```typescript
  const [activeModal, setActiveModal] = useState<'specs' | 'design' | 'studio' | 'archive' | 'my-new-modal' | null>(null);
  ```
* Render the modal component conditionally at the bottom of the JSX tree, following the style of existing dialog slide-overs.

---

## 5. Build & Verification

Before opening a pull request, run a production compilation verify sequence to ensure everything builds correctly:
```bash
npm run build
```
This script will execute static route checking, run TypeScript compiler checks, and compile optimized bundles.
