# PhonePe Delegate – AI Shopping Assistant (Single Phone Demo)

A React-based interactive prototype simulating **PhonePe Delegate**, an AI-powered shopping assistant integrated into the PhonePe mobile app. This version showcases a **single-phone demo** with a realistic phone frame, lock screen notifications, and a full end-to-end AI shopping flow.

---

## Overview

PhonePe Delegate lets users delegate their shopping tasks to an AI agent within the PhonePe app. The agent can search for products, compare prices across sellers, build a cart, and complete payment — all through a conversational chat interface.

### Key Features

- **Realistic Phone Frame** – The app renders inside a phone-shaped frame with a dynamic island, status bar, and lock screen with push notification simulation.
- **AI Shopping Chat** – A guided conversational UI where the AI agent helps users discover and purchase items (e.g., groceries, headphones).
- **Voice Input** – Simulated microphone input with live transcript display.
- **Smart Cart** – AI-curated cart with price comparison, trust scores, savings calculation, and seller ratings.
- **UPI Payment Flow** – 4-digit UPI PIN entry screen with auto-submission and payment processing animation.
- **Order Success & Lock Screen Notification** – Post-payment order confirmation and a lock screen notification delivered after the screen turns off.
- **Smooth Animations** – Page transitions, typing indicators, and UI interactions powered by Framer Motion.

---

## Screen Flow

```
HomeScreen → SetupAIScreen → VerificationScreen → SuccessScreen → WelcomeScreen → AIShoppingScreen → AIProcessingScreen → AIResultScreen → UPIPinScreen → OrderSuccessScreen
```

| Screen | Description |
|---|---|
| **HomeScreen** | PhonePe home screen with money transfer options, bills, and a "Shop with Delegate" CTA card. |
| **SetupAIScreen** | One-time setup screen for enabling AI shopping with KYC/mobile verification options and security info. |
| **VerificationScreen** | Simulated Aadhaar OTP verification for AI delegate authentication. |
| **SuccessScreen** | Confirmation that AI delegate setup is complete. |
| **WelcomeScreen** | AI agent greets the user with a typing animation and promotional carousel. |
| **AIShoppingScreen** | Main conversational shopping interface with guided chat, product suggestions, cart card, and payment flow. |
| **AIProcessingScreen** | Loading/processing animation while AI searches for products. |
| **AIResultScreen** | Displays AI-curated results with seller comparison, item editing, and a chat overlay for follow-up queries. |
| **UPIPinScreen** | Secure 4-digit UPI PIN entry for payment authorization. |
| **OrderSuccessScreen** | Order placed confirmation with delivery tracking info. |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| **React 19** | UI framework |
| **Framer Motion** | Animations & transitions |
| **Lucide React** | Icon library |
| **Create React App** | Build tooling |

---

## Project Structure

```
phonepe-ui/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js                  # Root component
│   ├── App.css                 # Global styles
│   ├── index.js                # Entry point
│   ├── components/
│   │   ├── PhoneFrame.js       # Phone device frame with lock screen & notification
│   │   ├── PhoneFrame.css
│   │   ├── PhonePeApp.js       # App state manager & screen router
│   │   ├── PhonePeApp.css
│   │   └── screens/
│   │       ├── HomeScreen.js / .css
│   │       ├── SetupAIScreen.js / .css
│   │       ├── VerificationScreen.js / .css
│   │       ├── SuccessScreen.js / .css
│   │       ├── WelcomeScreen.js
│   │       ├── AIShoppingScreen.js / .css
│   │       ├── AIProcessingScreen.js / .css
│   │       ├── AIResultScreen.js / .css
│   │       ├── UPIPinScreen.js / .css
│   │       └── OrderSuccessScreen.js / .css
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** (v16 or later)
- **npm** or **yarn**

### Installation

```bash
cd phonepe-ui
npm install
```

### Running the App

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Building for Production

```bash
npm run build
```

---

## How It Works

1. **Home** – User sees the PhonePe home screen with a "Shop with Delegate" card.
2. **Setup** – One-time AI delegate setup with KYC verification.
3. **Welcome** – The AI agent introduces itself with a typing animation.
4. **Shopping Chat** – User chats with the AI to find products (e.g., "bread, oats, and headphones"). The agent suggests items, builds a cart, and compares sellers.
5. **Cart & Payment** – User reviews the AI-curated cart, then enters their UPI PIN to pay.
6. **Order Confirmation** – Success screen with delivery info. Turning off the phone shows a lock screen notification about delivery.

---

## Notes

- This is a **UI prototype / demo** — there is no backend, API, or real payment processing.
- All conversations and product data are hardcoded to demonstrate the user flow.
- The phone frame simulates a power button to toggle between the app and a notification-enabled lock screen.
