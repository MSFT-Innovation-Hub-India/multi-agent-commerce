# PhonePe Delegate – AI Shopping Assistant (Dual Phone Demo)

A React-based interactive prototype simulating **PhonePe Delegate**, an AI-powered shopping assistant integrated into the PhonePe mobile app. This version showcases a **dual-phone demo** — the left phone displays the main app, while the right phone shows a live lock screen with real-time stacking notifications.

---

## Overview

This is an enhanced version of the PhonePe Delegate prototype with two major improvements over the single-phone version:

1. **Dual Phone Layout** – Two phone frames side by side: one for the app interaction and one for the lock screen, so viewers can see notifications arriving in real time.
2. **Birthday Party Planning Flow** – An additional AI shopping scenario (`AIShoppingScreen-Birthday`) where the agent helps plan a kid's birthday party, including venue selection, menu packages, cake, decorations, and vendor booking.

### Key Features

- **Dual Phone Frame** – Left phone shows the PhonePe Delegate app; right phone shows a lock screen with dynamically stacking notifications.
- **Real-Time Notifications** – As the user progresses through the shopping flow, notifications appear on the lock screen phone with proper timestamps and stacking.
- **AI Grocery Shopping Chat** – Conversational UI for everyday grocery + product shopping (same as the base version).
- **AI Birthday Party Planner** – A full birthday party planning flow with:
  - Venue selection with ratings, capacity, pricing, and amenities
  - Menu package comparison (Kids Delight, Family Feast, Premium Spread)
  - Cake and decoration theme selection
  - Entertainment/activity booking
  - Guest split (adults vs kids)
  - Appointment scheduling (venue visit, menu tasting, photo consultation)
  - Payment summary and UPI payment
  - Booking confirmation with lock screen notification
- **Voice Input** – Simulated microphone input with live transcript.
- **Smart Cart** – Price comparison, trust scores, and savings display.
- **UPI Payment Flow** – Secure PIN entry and processing animation.
- **Smooth Animations** – Framer Motion–powered transitions and typing effects.

---

## Screen Flow

### Grocery Shopping Flow
```
HomeScreen → SetupAIScreen → VerificationScreen → SuccessScreen → WelcomeScreen → AIShoppingScreen → AIProcessingScreen → AIResultScreen → UPIPinScreen → OrderSuccessScreen
```

### Birthday Party Planning Flow
```
HomeScreen → SetupAIScreen → VerificationScreen → SuccessScreen → WelcomeScreen → AIShoppingScreen-Birthday
```

| Screen | Description |
|---|---|
| **HomeScreen** | PhonePe home screen with "Shop with Delegate" CTA. |
| **SetupAIScreen** | One-time AI delegate setup with KYC/mobile verification. |
| **VerificationScreen** | Simulated Aadhaar OTP verification. |
| **SuccessScreen** | AI delegate setup confirmation. |
| **WelcomeScreen** | AI agent greeting with typing animation and promo carousel. |
| **AIShoppingScreen** | Conversational grocery shopping interface with cart, payment, and notification support. |
| **AIShoppingScreen-Birthday** | Birthday party planning conversation with venue, menu, cake, and booking flows. |
| **AIProcessingScreen** | Processing animation during AI product search. |
| **AIResultScreen** | AI-curated results with seller comparison and chat overlay. |
| **UPIPinScreen** | UPI PIN entry for payment. |
| **OrderSuccessScreen** | Order confirmation with delivery info. |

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
phonepe-ui copy/
├── build/                      # Production build output
│   ├── index.html
│   └── static/
│       ├── css/
│       └── js/
├── public/
│   ├── index.html
│   ├── manifest.json
│   ├── robots.txt
│   └── pictures/               # Image assets
├── Pictures/                   # Additional image assets
├── src/
│   ├── App.js                  # Root component
│   ├── App.css                 # Global styles
│   ├── index.js                # Entry point
│   ├── components/
│   │   ├── PhoneFrame.js       # Dual phone frame with live notification panel
│   │   ├── PhoneFrame.css
│   │   ├── PhonePeApp.js       # App state manager & screen router (with notification bridge)
│   │   ├── PhonePeApp.css
│   │   └── screens/
│   │       ├── HomeScreen.js / .css
│   │       ├── SetupAIScreen.js / .css
│   │       ├── VerificationScreen.js / .css
│   │       ├── SuccessScreen.js / .css
│   │       ├── WelcomeScreen.js
│   │       ├── AIShoppingScreen.js / .css
│   │       ├── AIShoppingScreen-Birthday.js / .css   # Birthday party planning flow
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
cd "phonepe-ui copy"
npm install
```

### Running the App

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

### Using the Pre-Built Version

A production build is included in the `build/` directory. To serve it:

```bash
npx serve -s build
```

### Building for Production

```bash
npm run build
```

---

## How It Works

### Dual Phone Experience

The app renders two phones side by side:
- **Left Phone** – The main PhonePe Delegate app where the user interacts with the AI shopping agent.
- **Right Phone** – A lock screen that receives real-time notifications as the user progresses through the shopping flow. Notifications stack with newest on top.

### Grocery Shopping Flow

1. User sets up the AI delegate (one-time KYC).
2. AI agent greets the user and offers shopping assistance.
3. User chats with the AI to find products, review cart, and pay via UPI.
4. Notifications appear on the right phone's lock screen.

### Birthday Party Planning Flow

1. User requests help planning a birthday party.
2. AI agent guides through venue selection (with ratings and amenities).
3. Menu package selection with per-head pricing.
4. Cake, decoration theme, and entertainment booking.
5. Guest split configuration and appointment scheduling.
6. Payment summary and UPI payment.
7. Confirmation with lock screen notification on the right phone.

---

## Differences from `phonepe-ui` (Single Phone Version)

| Feature | `phonepe-ui` | `phonepe-ui copy` |
|---|---|---|
| Phone layout | Single phone | Dual phones side by side |
| Lock screen | Toggle via power button | Always visible on right phone |
| Notifications | Single notification after screen off | Real-time stacking notifications |
| Birthday flow | Not available | Full party planning scenario |
| Notification bridge | None | `onNotificationUpdate` callback from app to frame |
| Dynamic time/date | Static lock screen | Lock screen time/date updates dynamically |
| Production build | Not included | Included in `build/` directory |

---

## Notes

- This is a **UI prototype / demo** — there is no backend, API, or real payment processing.
- All conversations, product data, and vendor information are hardcoded to demonstrate the user flow.
- The dual phone layout is optimized for **presentation / demo** purposes on larger screens.
