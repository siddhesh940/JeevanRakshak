<p align="center">
  <img src="/public/icons/icon-192x192.svg" alt="JeevanRakshak Pro" width="100" height="100" />
</p>

<h1 align="center">JeevanRakshak Pro</h1>

<p align="center">
  <strong>AI-Powered Offline-First Emergency Guidance & First-Aid SaaS Platform</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-2.0.0-red?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-7.3-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?style=flat-square&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/PWA-Offline--First-FF6D00?style=flat-square&logo=pwa&logoColor=white" alt="PWA" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.2-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
</p>

<p align="center">
  <a href="https://jeevan-rakshak.vercel.app"><strong>🌐 Live Demo</strong></a> · 
  <a href="https://github.com/siddhesh940/JeevanRakshak"><strong>📦 GitHub Repo</strong></a>
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-project-structure">Project Structure</a> •
  <a href="#-database-schema">Database</a> •
  <a href="#-deployment">Deployment</a> •
  <a href="#-contributing">Contributing</a>
</p>

---

## 🚨 What is JeevanRakshak?

**JeevanRakshak Pro** (जीवनरक्षक — "Life Saver" in Hindi) is a production-grade, offline-first Progressive Web App (PWA) designed to provide **instant, expert-verified emergency guidance** when every second counts.

Whether you're a bystander witnessing a cardiac arrest, a first responder in a remote area with no internet, or a medical professional logging incident reports — JeevanRakshak puts life-saving knowledge in your pocket, **even without connectivity**.

---

## ✨ Features

### 🏥 Emergency Guide Library

- **100+ expert-verified emergency procedures** organized by severity
- Step-by-step instructions with do's and don'ts
- Severity-coded categories (Critical → Low) with visual indicators
- Full-text search across all emergency categories

### 🧠 AI Triage Assessment

- Decision-tree based severity assessment engine
- Interactive questionnaire to evaluate emergency severity
- Instant recommendations based on symptoms
- Dynamic question flow adapting to user responses

### ❤️ CPR Timer & Metronome

- Audio metronome at **110 BPM** for chest compressions
- Visual pulse feedback with compression counter
- 30:2 compression-to-breath ratio tracking
- Haptic vibration feedback on supported devices

### 🆘 One-Tap SOS Mode

- Emergency SOS activation with single tap
- Auto-dials emergency services (configurable number)
- Full-screen emergency mode with critical info display
- GPS location sharing capability

### 📋 Incident Reporting

- Log emergency incidents with GPS coordinates
- Severity classification and status tracking
- Offline incident creation with background sync
- Complete incident history and management

### 📱 Offline-First PWA

- **Works 100% offline** — all emergency data cached locally
- IndexedDB for structured offline data storage
- Background sync when connectivity is restored
- Installable on any device (Android, iOS, Desktop)
- Workbox-powered service worker with smart caching strategies

### 🔐 Authentication & Profiles

- Supabase Auth (email/password, social OAuth)
- User profiles with medical information storage
- Blood group, allergies, and emergency contacts
- Role-based access (User, Admin, Responder, Medical Professional)

### 🎨 Modern UI/UX

- Dark glassmorphism design with red accent theme
- Fully responsive — desktop sidebar + mobile bottom navigation
- Page transitions and micro-animations
- Accessible (WCAG-compliant focus states, aria labels)
- Print-optimized stylesheets

---

## 🛠 Tech Stack

| Layer               | Technology                             | Version   |
| ------------------- | -------------------------------------- | --------- |
| **Frontend**        | React                                  | 19.2      |
| **Language**        | TypeScript                             | 5.9       |
| **Build Tool**      | Vite                                   | 7.3       |
| **Styling**         | Tailwind CSS                           | 4.2       |
| **Backend**         | Supabase (PostgreSQL + Auth + Storage) | 2.97      |
| **PWA**             | vite-plugin-pwa + Workbox              | 1.2 / 7.4 |
| **Routing**         | React Router DOM                       | 7.13      |
| **Icons**           | Lucide React                           | 0.575     |
| **Offline Storage** | IndexedDB (via `idb`)                  | 8.0       |
| **Deployment**      | Vercel                                 | —         |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18.0
- **npm** ≥ 9.0 (or **pnpm** / **yarn**)
- **Supabase** account ([supabase.com](https://supabase.com))

### 1. Clone the Repository

```bash
git clone https://github.com/siddhesh940/JeevanRakshak.git
cd JeevanRakshak
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:

```env
# Get these from: Supabase Dashboard → Settings → API
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here

# App Config
VITE_APP_NAME=JeevanRakshak Pro
VITE_APP_VERSION=2.0.0
VITE_EMERGENCY_NUMBER=112
```

> **Where to find Supabase keys:**
> Dashboard → Your Project → ⚙️ Settings → API → Under "Project API keys"
>
> - `URL` = Project URL
> - `anon` `public` = Anon Key (safe for browser)

### 4. Set Up Database

1. Open **Supabase Dashboard** → **SQL Editor**
2. Click **"New query"**
3. Paste the contents of `supabase-schema.sql`
4. Click **"Run"** (or `Ctrl+Enter`)

This creates all 6 tables, RLS policies, triggers, and indexes.

### 5. Run Development Server

```bash
npm run dev
```

App will be available at `http://localhost:5173`

### 6. Build for Production

```bash
npm run build
```

### Available Scripts

| Command              | Description                       |
| -------------------- | --------------------------------- |
| `npm run dev`        | Start development server with HMR |
| `npm run build`      | Type-check + production build     |
| `npm run preview`    | Preview production build locally  |
| `npm run lint`       | Run ESLint checks                 |
| `npm run type-check` | TypeScript type validation        |

---

## 📁 Project Structure

```
jeevanrakshak-pro/
├── public/
│   └── icons/                    # PWA icons (72x72 → 512x512)
├── src/
│   ├── components/
│   │   ├── auth/                 # Login form, protected routes
│   │   │   ├── LoginForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── cpr/                  # CPR timer & metronome
│   │   │   ├── CPRTimer.tsx
│   │   │   └── Metronome.tsx
│   │   ├── emergency/            # Emergency cards, lists, step-by-step
│   │   │   ├── EmergencyCard.tsx
│   │   │   ├── EmergencyDetail.tsx
│   │   │   ├── EmergencyList.tsx
│   │   │   └── StepByStep.tsx
│   │   ├── incidents/            # Incident form & list
│   │   │   ├── IncidentForm.tsx
│   │   │   └── IncidentList.tsx
│   │   ├── layout/               # App shell, navigation
│   │   │   ├── AppShell.tsx      # Desktop sidebar + mobile bottom nav wrapper
│   │   │   ├── BottomNav.tsx     # Mobile bottom navigation
│   │   │   ├── Header.tsx        # Top header bar
│   │   │   └── Sidebar.tsx       # Desktop sidebar navigation
│   │   ├── sos/                  # SOS emergency mode
│   │   │   └── SOSMode.tsx
│   │   ├── triage/               # Triage engine & UI
│   │   │   ├── TriageEngine.tsx
│   │   │   ├── TriageQuestion.tsx
│   │   │   └── TriageResult.tsx
│   │   ├── ui/                   # Reusable UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── Modal.tsx
│   │   ├── ErrorBoundary.tsx     # Global error boundary
│   │   └── PageWrapper.tsx       # Page transitions + meta tags
│   ├── contexts/                 # React context providers
│   │   ├── AuthContext.tsx       # Authentication state
│   │   ├── OfflineContext.tsx    # Online/offline detection
│   │   └── SOSContext.tsx        # SOS mode state
│   ├── data/                     # Static data & configs
│   │   ├── emergencyCategories.ts
│   │   └── triageRules.ts
│   ├── hooks/                    # Custom React hooks
│   │   ├── useEmergencyData.ts
│   │   └── useOfflineStatus.ts
│   ├── pages/                    # Route-level page components
│   │   ├── HomePage.tsx          # Dashboard landing page
│   │   ├── EmergencyGuidePage.tsx
│   │   ├── EmergencyDetailPage.tsx
│   │   ├── TriagePage.tsx
│   │   ├── CPRTimerPage.tsx
│   │   ├── SOSPage.tsx
│   │   ├── IncidentReportPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── SettingsPage.tsx
│   │   ├── LoginPage.tsx
│   │   └── NotFoundPage.tsx      # 404 catch-all
│   ├── services/                 # Backend & data services
│   │   ├── supabase.ts           # Supabase client (with validation)
│   │   ├── authService.ts        # Auth operations
│   │   ├── emergencyDataService.ts
│   │   ├── indexedDB.ts          # Offline IndexedDB storage
│   │   └── syncService.ts        # Background sync engine
│   ├── types/                    # TypeScript type definitions
│   │   ├── auth.ts
│   │   ├── emergency.ts
│   │   ├── incident.ts
│   │   └── triage.ts
│   ├── utils/                    # Utility functions
│   │   ├── audioUtils.ts         # Sound/beep generation
│   │   ├── errorHandler.ts       # Error handling utilities
│   │   └── vibrationUtils.ts     # Haptic feedback
│   ├── App.tsx                   # Root router configuration
│   ├── main.tsx                  # Entry point
│   ├── env.d.ts                  # Environment variable types
│   └── index.css                 # Global styles & design system
├── .env.example                  # Environment template
├── supabase-schema.sql           # Complete database schema
├── vercel.json                   # Vercel deployment config
├── vite.config.ts                # Vite + PWA + Tailwind config
├── tsconfig.json                 # TypeScript configuration
├── eslint.config.js              # ESLint configuration
└── package.json
```

---

## 🗄 Database Schema

The app uses **Supabase (PostgreSQL)** with 6 tables:

```
┌──────────────────────┐     ┌──────────────────────────┐
│     profiles         │     │   emergency_categories   │
│──────────────────────│     │──────────────────────────│
│ id (PK, FK→auth)     │     │ id (PK, UUID)            │
│ full_name            │     │ name                     │
│ role                 │     │ group_name               │
│ phone                │     │ severity                 │
│ blood_group          │     │ steps (JSONB)            │
│ medical_conditions[] │     │ what_not_to_do (JSONB)   │
│ allergies[]          │     │ tags[]                   │
│ emergency_contact_*  │     │ is_active                │
└──────────────────────┘     └──────────┬───────────────┘
                                        │
┌──────────────────────┐     ┌──────────┴───────────────┐
│     incidents        │     │      triage_rules        │
│──────────────────────│     │──────────────────────────│
│ id (PK, UUID)        │     │ id (PK, UUID)            │
│ user_id (FK→auth)    │     │ category_id (FK)         │
│ category_id (FK)     │     │ question                 │
│ latitude/longitude   │     │ options (JSONB)          │
│ severity             │     │ parent_rule_id (FK→self) │
│ status               │     │ severity_outcome         │
│ triage_result (JSONB)│     │ recommendation           │
│ local_id (offline)   │     └──────────────────────────┘
│ synced               │
└──────────────────────┘     ┌──────────────────────────┐
                              │     data_versions        │
┌──────────────────────┐     │──────────────────────────│
│     audit_log        │     │ table_name (UNIQUE)      │
│──────────────────────│     │ current_version          │
│ action               │     │ last_updated             │
│ table_name           │     └──────────────────────────┘
│ old_data / new_data  │
└──────────────────────┘
```

### Security

- **Row Level Security (RLS)** enabled on all tables
- Users can only access their own data
- Emergency categories and triage rules are publicly readable
- Admin/Responder roles have elevated access
- Auto-profile creation trigger on user signup

> Full schema: [`supabase-schema.sql`](supabase-schema.sql)

---

## 🔧 Architecture & Design Decisions

### Offline-First Strategy

```
┌─────────────────┐    Online    ┌──────────────┐
│   React App     │ ──────────→  │   Supabase   │
│                 │              │  (PostgreSQL) │
│  ┌───────────┐  │    Offline   │              │
│  │ IndexedDB │  │ ←──────────  │              │
│  │  (Cache)  │  │   Bg Sync   │              │
│  └───────────┘  │ ──────────→  │              │
└─────────────────┘              └──────────────┘
```

1. **Emergency data** is pre-cached in IndexedDB on first load
2. **Service Worker** intercepts network requests and serves from cache when offline
3. **Incident reports** created offline are stored locally with `synced: false`
4. **Background sync** pushes offline data to Supabase when connectivity returns
5. **Data versioning** tracks schema changes for incremental sync

### Caching Strategy

| Data Type        | Strategy     | Cache Duration  |
| ---------------- | ------------ | --------------- |
| Supabase API     | NetworkFirst | 7 days          |
| Supabase Storage | CacheFirst   | 30 days         |
| Static Assets    | Precache     | Immutable       |
| App Shell        | Precache     | Build-versioned |

### Code Splitting

Production build splits code into optimized chunks:

| Chunk      | Contents                       | Purpose           |
| ---------- | ------------------------------ | ----------------- |
| `vendor`   | React, React DOM, React Router | Core framework    |
| `supabase` | @supabase/supabase-js          | Backend client    |
| `icons`    | lucide-react                   | Icon library      |
| `main`     | App code                       | Application logic |

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel Dashboard](https://vercel.com/new)
3. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy — Vercel auto-detects Vite

The included `vercel.json` configures:

- ✅ SPA client-side routing (rewrites)
- ✅ Security headers (XSS, CSRF, CSP, Referrer Policy)
- ✅ Asset caching (1 year, immutable)

### Other Platforms

```bash
# Build the production bundle
npm run build

# Output is in dist/ — deploy to any static host
# (Netlify, Cloudflare Pages, Firebase Hosting, etc.)
```

---

## 📄 Routes

| Path               | Page              | Description                           |
| ------------------ | ----------------- | ------------------------------------- |
| `/`                | Dashboard         | Home page with quick actions & stats  |
| `/emergencies`     | Emergency Guide   | Browse all emergency categories       |
| `/emergencies/:id` | Emergency Detail  | Step-by-step procedure                |
| `/triage`          | Triage Assessment | AI severity assessment questionnaire  |
| `/cpr`             | CPR Timer         | Audio metronome + compression counter |
| `/sos`             | SOS Mode          | One-tap emergency activation          |
| `/incidents`       | Incident Reports  | Log & manage incident reports         |
| `/profile`         | Profile           | User profile & medical info           |
| `/settings`        | Settings          | App preferences & configuration       |
| `/login`           | Login             | Authentication page                   |
| `/*`               | 404               | Not Found catch-all                   |

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'feat: add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Commit Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new triage question flow
fix: resolve offline sync race condition
docs: update API documentation
style: improve mobile bottom nav spacing
refactor: extract emergency card component
```

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Emergency procedures verified by medical professionals
- Built with [React](https://react.dev), [Vite](https://vite.dev), [Supabase](https://supabase.com)
- Icons by [Lucide](https://lucide.dev)
- Styled with [Tailwind CSS](https://tailwindcss.com)

---

<p align="center">
  <strong>JeevanRakshak Pro</strong> — Because every second counts. 🚑
</p>
