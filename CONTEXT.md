# 🌌 Project Context: LUMINA Storefront & Workspace

This document serves as a guide to help human developers and AI pair programmers navigate the repository architecture, code abstractions, and state flow conventions.

---

## 1. System Topology & Architecture

LUMINA is built as a single-page reactive application using Next.js 15 and Tailwind CSS v4. Rather than relying on a database or persistent server, it maintains a hoisted client state context that syncs stock catalogs and user directories.

```mermaid
graph TD
    A[Root: App / page.tsx] -->|lifted products state| B[CollectionsView]
    A -->|lifted products state| C[AdminView]
    A -->|lifted users state| C
    A -->|customizer callbacks| D[ConfigureView]
    A -->|cart items list| E[BagView]
```

### Core Architecture Principles:
* **Unidirectional State Flow**: The source of truth for products, cart, and users lives in [app/page.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/page.tsx) and is passed down as props.
* **Component Modularity**: View segments are separated cleanly inside [app/components/](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/components/) with type contracts defined in [app/types.ts](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/types.ts).
* **Static Build Targets**: The project is optimized to compile cleanly as a static Next.js production bundle.

---

## 2. Directory Map & Entrypoints

Below is an overview of the key code entrypoints:

* **[app/page.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/page.tsx)**: Main Orchestrator. Coordinates view switching (`ViewType`), manages global React state, and holds modal trigger toggles.
* **[app/components/AdminView.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/components/AdminView.tsx)**: Administrative dashboard. Implements interactive CRUD actions for stock catalog lists and user directories.
* **[app/components/CollectionsView.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/components/CollectionsView.tsx)**: Public storefront catalog. Displays active product items and supports adding products directly to the checkout bag.
* **[app/components/ConfigureView.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/components/ConfigureView.tsx)**: Interactive configurator. Features custom finish styling, storage, and warranty additions.
* **[app/components/BagView.tsx](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/components/BagView.tsx)**: Shopping bag and checkout summary.
* **[app/types.ts](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/types.ts)**: Central types dictionary. Declares contracts for `Product`, `CartItem`, `User`, and `ViewType`.
* **[app/globals.css](file:///c:/Users/cooolbite/Desktop/luminiaaa/luminiaa/app/globals.css)**: Tailwind v4 styles, custom animation keyframes, and color variables.

---

## 3. Tech Stack Breakdown

* **Framework**: Next.js 15 (App Router, Client-first rendering)
* **Language**: TypeScript (Strict checks active)
* **Styling**: Tailwind CSS v4.0 + PostCSS
* **Animation & Motion**: `motion` (Framer Motion)
* **Icons**: Google Material Symbols CDN-loaded in HTML header
