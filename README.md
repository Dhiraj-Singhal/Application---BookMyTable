# BookMyTable 🍽️

Fast, seamless restaurant table booking and reservation discovery across major Indian cities. Browse restaurants by city, view details and reviews, reserve a table, and manage your bookings — all in a responsive, mobile-first web app.

**Live App:** https://bookmytablenow.ai.studio/

> Built as an assignment under a Product Management course.

---

## ✨ Features

### Authentication
- Dedicated sign-in / sign-up screen — the app is gated, so visitors must authenticate before entering
- Sign up with name, email, password, phone, home city, and dining preferences
- After registration, you are taken to the login screen to sign in with your credentials (no auto-login)
- Log in with email and password
- Log out (returns to the sign-in screen and persists across page reloads)

### Reservations (full CRUD)
- **Create** — reserve a table with date, time, party size, seating preference, and special requests
- **Read** — view all your reservations in the "My Bookings" screen
- **Update** — reschedule an existing reservation
- **Delete** — cancel a reservation (soft delete) or permanently remove it from history

### Core booking flow
Sign in → select city → browse restaurants → view restaurant details & reviews → pick a time slot → confirm booking → manage in "My Bookings"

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
| Hosting | Google AI Studio |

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
│   │   ├── AuthScreen.tsx        # Full-page sign-in / sign-up gate
│   │   ├── AuthModal.tsx         # Auth prompt modal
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
│   │   ├── BottomNav.tsx
│   │   └── Confetti.tsx
│   ├── data/
│   │   └── restaurants.ts # Seed data: restaurants, cities, demo users
│   ├── App.tsx            # App state, routing, auth gate, and CRUD handlers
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

The app opens on a sign-in screen. To try it out, **sign up** with any details — after registering you'll be taken to the login screen, where you enter the same email and password to sign in. You can also **log in** directly with any email and password to enter.

---

## ⚠️ Known Limitations

- **Client-side only:** data persists in `localStorage`, so it is per-browser and not shared across devices or users. Clearing browser data resets the app.
- **Demo authentication:** login checks that the email and password fields are filled but does not verify the password against a stored credential, so any email/password combination will sign you in.
- **No server-side validation** or real-time table availability across users.

---

## 📄 License

Created for educational purposes as part of a Product Management course assignment.
