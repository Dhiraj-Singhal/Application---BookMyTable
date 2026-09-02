# BookMyTable 🍽️

Fast, seamless restaurant table booking and reservation discovery across major Indian cities. Browse restaurants by city, view details and reviews, reserve a table, and manage your bookings — all in a responsive, mobile-first web app backed by a cloud database.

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
- **Read** — view all your reservations in the "My Bookings" screen, synced in real time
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

## 🏗️ Architecture

BookMyTable is a **React single-page application backed by Google Cloud Firestore**.

- **Frontend** — React 19 + TypeScript, built with Vite and styled with Tailwind CSS.
- **Backend / database** — Cloud Firestore stores the app's dynamic data across four collections: `users`, `bookings`, `reviews`, and `saved_restaurants`. Bookings and reviews use Firestore's real-time listeners (`onSnapshot`), so changes sync live across sessions and devices.
- **Local cache / fallback** — the browser's `localStorage` mirrors session state (active user, theme) and provides an offline-style fallback if Firestore is unavailable. Firestore is the primary source of truth.
- **Seed data** — restaurant and city catalog data is bundled in `src/data/restaurants.ts`; Firestore collections are seeded from this on first run if empty.

There is no custom server — the app talks to Firestore directly from the client using the Firebase Web SDK.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Database | Google Cloud Firestore (Firebase Web SDK v12) |
| Local cache | Browser `localStorage` |
| Icons | lucide-react |
| Animation | motion |
| Hosting | Google AI Studio |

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

### Firebase configuration

The app connects to Firestore using the settings in `firebase-applet-config.json` at the project root, which is included in the repository so the app runs out of the box. To point the app at your own Firebase project instead, replace the values in that file (`projectId`, `apiKey`, `authDomain`, `firestoreDatabaseId`, `storageBucket`, etc.) with your project's config, and ensure Cloud Firestore is enabled in the [Firebase console](https://console.firebase.google.com/).

> Note: the `.env.example` file references a `GEMINI_API_KEY`, but it is a leftover from the project template and is not used.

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
├── firebase-applet-config.json  # Firebase / Firestore project config
├── firebase-blueprint.json      # Firebase resource blueprint
├── public/assets/               # Static assets
├── src/
│   ├── lib/
│   │   ├── firebase.ts           # Firebase app + Firestore initialization
│   │   └── firestoreService.ts   # All Firestore reads/writes & live listeners
│   ├── components/               # UI screens & modals (one per screen)
│   │   ├── AuthScreen.tsx         # Full-page sign-in / sign-up gate
│   │   ├── AuthModal.tsx          # Auth prompt modal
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
│   │   └── restaurants.ts        # Seed data: restaurants, cities, demo users
│   ├── App.tsx                   # App state, routing, auth gate, Firestore wiring
│   ├── main.tsx                  # Entry point
│   ├── types.ts                  # Shared TypeScript types
│   └── index.css                 # Global styles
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

- **Demo-level authentication:** login matches an account by email against the `users` collection but does not verify the password through Firebase Authentication, so credential checking is not production-grade.
- **Hybrid persistence:** Firestore is the primary store, but `localStorage` still holds session/theme state and acts as a fallback; the two are not guaranteed to stay perfectly in sync in every edge case.
- **Client-side access:** the app reads and writes Firestore directly from the browser, so Firestore security rules must be configured appropriately for a production deployment.
- **No real-time table-availability locking** across simultaneous users.

---

## 📄 License

Created for educational purposes as part of a Product Management course assignment.
