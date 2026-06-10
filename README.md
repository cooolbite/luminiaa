# 🌌 LUMINA: Professional Photography Storefront & Admin Shell

[![Next.js Framework](https://img.shields.io/badge/Next.js-15.1.0-black?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React Version](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![AI Integration](https://img.shields.io/badge/Gemini_AI-Powered-FF6B6B?style=for-the-badge&logo=google-gemini&logoColor=white)](https://ai.google.dev/)
[![License MIT](https://img.shields.io/badge/license-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

Welcome to **LUMINA**, a state-of-the-art open-source digital storefront and administration panel designed for the LUMINA Professional Series camera and lens ecosystems. This repository showcase next-gen frontend engineering, glassmorphism design layouts, and fully dynamic client state propagation.

---

## ✨ Features at a Glance

* **🎨 360° Interactive Product Customizer**: Includes dynamic mouse-tilt perspective tracking that adjusts the 3D-feeling layout as the cursor moves over target elements.
* **🔧 Workspace Admin Control Center**: A central administration panel to:
  * Manage catalog stock (search, add, edit, or delete items in real-time).
  * Directory user permissions (suspend/activate users, manage role tiers).
  * Inspect key metrics telemetry (simulated revenue charts and telemetry logs).
* **🛒 High-Fidelity Checkout Bag**: Stateful shopping bag calculations with dynamic option pricing adjustments.
* **💫 Premium Motion Choreography**: Built using `motion` (Framer Motion) for fluid tab transitions, fade-in-up alerts, and active feedback states.
* **🌐 Multilingual Setup**: Includes standard layouts prepared for localization.

---

## 🛠️ System Architecture

LUMINA utilizes lifted React states for global data propagation. Any updates performed within the administrative console take effect immediately across all other active client viewports:

```mermaid
graph TD
    A[App Component - page.tsx State] -->|Products State| B(CollectionsView)
    A -->|Products State| C(AdminView)
    A -->|Users State| C
    A -->|Cart State| D(BagView)
    A -->|Cart Actions| E(ConfigureView)
  
    C -->|onAdd/onEdit/onDelete| A
    C -->|onToggleStatus| A
    E -->|onAddToBag| A
    B -->|onAddToBag| A
```

---

## 🚀 Quick Start & Installation

### Prerequisites

Ensure you have **Node.js** (v18.0.0 or later) and **npm** installed.

### Installation

1. **Clone the repository**:

   ```bash
   git clone https://github.com/cooolbite/luminiaa.git
   cd luminiaa
   ```

2. **Install all dependencies**:

   ```bash
   npm install
   ```

3. **Configure Environment variables**:
   Create a `.env.local` file by copying the example:

   ```bash
   cp .env.example .env.local
   ```

   *(Ensure you populate your `GEMINI_API_KEY` to unlock AI product telemetry generation features).*
4. **Launch local dev environment**:

   ```bash
   npm run dev
   ```

   The storefront is now active at [http://localhost:3000](http://localhost:3000).

---

## 🤖 AI Telemetry & Assistant Integration

LUMINA integrates with the `@google/genai` SDK to offer generative AI features. If a `GEMINI_API_KEY` is provided:

* **Product Insights**: Autogenerate product description enhancements directly from the Admin Panel.
* **Telemetry Suggestions**: Real-time analysis of stock value data to generate actionable administrative tips.

---

## 🤝 Contribution Guidelines

We welcome contributions from the global community! To contribute:

1. Fork this repository.
2. Create your feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add some amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
