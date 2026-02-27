# PhonePe Delegate – AI Shopping Assistant

This repository contains the interactive UI prototypes for **PhonePe Delegate**, a concept feature that brings an AI-powered shopping assistant into the PhonePe mobile app. The AI agent can converse with users, search for products, compare prices across sellers, build a cart, and complete UPI payments — all within a chat-based interface.

The workspace includes **two versions** of the prototype, each designed for different demo scenarios.

---

## Repository Structure

```
Phonepay/
├── phonepe-ui/                 # Version 1 – Single Phone Demo
│   └── ...
├── phonepe-ui copy/            # Version 2 – Dual Phone Demo (enhanced)
│   └── ...
└── README.md                   # This file
```

---

## Projects

### 1. `phonepe-ui/` — Single Phone Demo

A single phone frame UI that showcases the complete AI shopping flow:

- Realistic iPhone-style device frame with dynamic island
- Lock screen with power button toggle and delivery notification
- Full onboarding flow: KYC setup → verification → AI welcome
- Conversational AI shopping for groceries and electronics
- Smart cart with seller comparison and savings breakdown
- UPI PIN payment screen and order confirmation

**Best for:** Quick walkthrough of the end-to-end shopping experience.

> See [`phonepe-ui/README.md`](phonepe-ui/README.md) for full details.

---

### 2. `phonepe-ui copy/` — Dual Phone Demo (Enhanced)

An enhanced version with two phone frames displayed side by side:

- **Left phone** – The main PhonePe Delegate app
- **Right phone** – A lock screen that receives real-time stacking notifications

Additional features over the single phone version:
- **Birthday Party Planning** – An entire second AI flow where the agent plans a kid's birthday (venue, menu, cake, decorations, entertainment, booking, payment)
- **Live notification bridge** – Notifications propagate from the app phone to the lock screen phone in real time
- **Dynamic lock screen** – Time and date on the lock screen update contextually
- **Production build** included in `build/` directory for easy deployment

**Best for:** Presentations and demos where the audience needs to see both the app interaction and lock screen notifications simultaneously.

> See [`phonepe-ui copy/README.md`](phonepe-ui%20copy/README.md) for full details.

---

## Quick Comparison

| Feature | `phonepe-ui` | `phonepe-ui copy` |
|---|---|---|
| Phone layout | Single phone | Dual phones side by side |
| Lock screen | Power button toggle | Always visible (right phone) |
| Notifications | Post-screen-off only | Real-time stacking |
| Shopping flows | Grocery + electronics | Grocery + electronics + birthday party |
| Notification bridge | None | App → lock screen callback |
| Production build | Not included | Included |

---

## Tech Stack

Both projects share the same technology stack:

| Technology | Version | Purpose |
|---|---|---|
| **React** | 19.x | UI framework |
| **Framer Motion** | 12.x | Animations & page transitions |
| **Lucide React** | 0.562+ | SVG icon library |
| **Create React App** | 5.x | Build tooling & dev server |

---

## Getting Started

### Prerequisites

- **Node.js** v16 or later
- **npm** or **yarn**

### Running Either Project

```bash
# Single phone demo
cd phonepe-ui
npm install
npm start

# Dual phone demo
cd "phonepe-ui copy"
npm install
npm start
```

Both projects run on [http://localhost:3000](http://localhost:3000) by default.

---

## Screen Flow Overview

```
┌────────────┐    ┌──────────────┐    ┌────────────────────┐    ┌───────────────┐
│ HomeScreen │───▶│ SetupAIScreen│───▶│ VerificationScreen │───▶│ SuccessScreen │
└────────────┘    └──────────────┘    └────────────────────┘    └───────┬───────┘
                                                                        │
                                                                        ▼
┌──────────────────┐    ┌───────────────────┐    ┌──────────────┐    ┌───────────────┐
│ OrderSuccessScreen│◀──│   UPIPinScreen    │◀──│ AIResultScreen│◀──│ AIShoppingScreen│
└──────────────────┘    └───────────────────┘    └──────────────┘    └───────────────┘
```

---

## Notes

- Both projects are **UI prototypes / demos** — no backend, APIs, or real payment processing.
- All conversations, product data, and vendor information are hardcoded to simulate the user experience.
- Designed for **demo and presentation** purposes to showcase the PhonePe Delegate concept.