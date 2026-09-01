# BookMyTable 🍽️

Fast, seamless restaurant table booking and reservation discovery across major Indian cities. Browse restaurants by city, view details and reviews, reserve a table, and manage your bookings — all in a responsive, mobile-first web app.

**Live App:** https://bookmytable-326301757721.asia-southeast1.run.app/

> Built as an assignment under a Product Management course.

---

## ✨ Features

### Authentication
- Sign up with name, email, password, phone, home city, and dining preferences
- Log in with email and password
- Log out
- One-click demo profiles for quick access

### Reservations (full CRUD)
- **Create** — reserve a table with date, time, party size, seating preference, and special requests
- **Read** — view all your reservations in the "My Bookings" screen
- **Update** — reschedule an existing reservation
- **Delete** — cancel a reservation (soft delete) or permanently remove it from history

### Core booking flow
Select city → browse restaurants → view restaurant details & reviews → pick a time slot → confirm booking → manage in "My Bookings"

### Extras
- Restaurant reviews with create / edit / delete
- Save favorite restaurants
- Editable user profile
- Light / dark theme with system-preference detection

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Icons | lucide-react |
| Animation | motion |
| Persistence | Browser `localStorage` |
| Hosting | Google Cloud Run |

There is **no backend or external database** — all data (accounts, bookings, reviews, preferences) is stored in the browser's `localStorage`. Seed data (restaurants, cities, demo users) ships in `src/data/restaurants.ts`.

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ and npm

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/Dhiraj-Singhal/Application---BookMyTable.git
cd Application---BookMyTable

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:3000**.

> No environment variables or API keys are required to run the app. (The `.env.example` file references a `GEMINI_API_KEY`, but it is a leftover from the project template and is not used.)

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server on port 3000 |
| `npm run build` | Build for production (output in `dist/`) |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Type-check with `tsc --noEmit` |

---

## 📁 Project Structure

```
Application---BookMyTable/
├── public/assets/         # Static assets
├── src/
│   ├── components/        # UI screens & modals (one per screen)
│   │   ├── AuthModal.tsx
│   │   ├── CitySelectScreen.tsx
│   │   ├── RestaurantListScreen.tsx
│   │   ├── RestaurantDetailModal.tsx
│   │   ├── BookingScreen.tsx
│   │   ├── ConfirmationScreen.tsx
│   │   ├── MyBookingsScreen.tsx
│   │   ├── EditBookingModal.tsx
│   │   ├── ReviewModal.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── Header.tsx
│   │   └── BottomNav.tsx
│   ├── data/
│   │   └── restaurants.ts # Seed data: restaurants, cities, demo users
│   ├── App.tsx            # App state, routing, and CRUD handlers
│   ├── main.tsx           # Entry point
│   ├── types.ts           # Shared TypeScript types
│   └── index.css          # Global styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🔑 Test Credentials

Because accounts are stored locally in the browser, you can log in with **any email and password**, or use one of the built-in **one-click demo profiles** on the sign-in screen. To test signup, create a new account with any details — it will be saved to your browser and logged in immediately.

---

## ⚠️ Known Limitations

- **Client-side only:** data persists in `localStorage`, so it is per-browser and not shared across devices or users. Clearing browser data resets the app.
- **Demo authentication:** login validates that fields are filled but does not verify passwords against stored credentials; logout does not persist across a page reload (the app re-opens with a default demo profile).
- **No server-side validation** or real-time table availability across users.

---

## 📄 License

Created for educational purposes as part of a Product Management course assignment.
