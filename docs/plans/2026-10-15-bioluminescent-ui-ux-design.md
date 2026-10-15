# TidalTrees: Deep Bioluminescent Ocean UI/UX Design Specification

**Date**: 2026-10-15  
**Role**: Frontend Engineer  
**Status**: Approved  
**Topic**: Comprehensive Frontend Architecture, Design System & UI/UX Overhaul

---

## 1. Executive Summary & Aesthetic Vision

TidalTrees is an enterprise-grade mangrove conservation and geospatial intelligence platform. As the newly onboarded frontend engineer, the objective is to elevate the platform from a functional prototype into an awe-inspiring, high-performance web experience tailored for citizen scientists, rangers, researchers, and community stakeholders.

The visual theme selected is **Deep Bioluminescent Ocean**:
- **Palette**: Abyssal black and obsidian navy surfaces, luminous emerald and cyan telemetry accents, frosted glass HUD overlays, and subtle marine gradients.
- **Micro-Interactions**: Ambient wave glow keyframes, smooth hover elevations, laser scanner sweeps for AI computer vision, and reactive status indicators.
- **Modern Architecture**: Full React Router 7 URL-based routing, elimination of legacy `.jsx` remnants, fully typed TypeScript components, and resilient error states.

---

## 2. Architecture & Routing

### 2.1 Route Hierarchy (React Router 7)
Migrate from internal tab state switching to full browser URL routing:

| Route | Page Component | Description |
|---|---|---|
| `/` | `Dashboard.tsx` | Main command center: hero, telemetry summary counters, embedded map HUD, recent incidents |
| `/map` | `MapView.tsx` | Full-viewport interactive GIS explorer with telemetry HUD, category filters, and incident drawer |
| `/ai-validation` | `AiValidation.tsx` | AI computer vision inspection lab with drag-and-drop image dropzone and real-time scanner |
| `/community` | `Community.tsx` | Field dispatch stories, local ranger spotlights, and community restoration timeline |
| `/leaderboard` | `Leaderboard.tsx` | Gamified stewardship rankings, tier badges (Seedling to Canopy Guardian), and monthly impact pod |
| `/contact` | `Contact.tsx` | Partnership inquiry, emergency hotline cards, and feedback dispatch |
| `*` | `NotFound.tsx` | Custom 404 Deep Ocean screen with navigation recovery |

### 2.2 Modal & Global Shell Integration
- **Root Layout**: Wraps `<Navbar />`, `<Outlet />`, `<Footer />`, `<Toaster />`, and globally accessible modals.
- **Deep Linking**: Support URL search query triggers (e.g. `?report=open` to pop the multi-step report modal, `?auth=login` for authentication).

### 2.3 Legacy Cleanup
- Remove legacy `.jsx` files in `frontend/src/pages/` (`Login.jsx`, `Register.jsx`, `Reporting.jsx`, `AiValidation.jsx`) and replace any residual imports with their modern `.tsx` counterparts.

---

## 3. Design System & Component Library

### 3.1 Design Tokens (`index.css`)
- **Backgrounds**:
  - `bg-abyss`: `#03090e`
  - `bg-trench`: `#07161e`
  - `bg-slate-tide`: `#0d222d`
- **Bioluminescent Accents**:
  - `cyan-glow`: `#06b6d4` / `#22d3ee`
  - `emerald-flora`: `#10b981` / `#34d399`
  - `amber-warning`: `#f59e0b`
  - `coral-alert`: `#f43f5e`
- **Glassmorphism**:
  - `backdrop-blur-md bg-[#07161e]/80 border border-cyan-500/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]`
- **Typography**:
  - Primary UI: `Inter` / Clean Modern Sans
  - Telemetry: Monospace font for coordinates, incident IDs, and AI metrics.

### 3.2 Atomic UI Primitives (`src/components/ui/`)
- `BioluminescentCard`: Glassmorphic card container with dynamic border glow and hover lift.
- `NeonButton`: Glow-sweep primary action button, frosted secondary button, and glass ghost button with ripple feedback.
- `StatusBadge`: Pulsing status pill badges (`Verified`, `Pending AI Analysis`, `Flagged`, `Resolved`).
- `StatCard`: Animated numeric counter with icon, sparkline trend, and bioluminescent glow border.
- `TelemetryModal`: Framed glass modal with backdrop blur, accessible focus traps, and keyboard ESC dismiss.

---

## 4. Feature & Page UX Specifications

### 4.1 Dashboard Command Center (`/`)
- **Fullscreen Hero Banner**: Animated bioluminescent backdrop, dynamic title gradient, and rapid dispatch CTAs.
- **Telemetry Counter Strip**: Total Hectares Protected, Verified AI Reports, Active Rangers, Carbon Offset Index.
- **Interactive Geospatial Preview**: Edge-to-edge mini-map HUD with live incident pulses and quick link to `/map`.
- **Recent Incident Feed**: Staggered cards showing severity badges, thumbnail preview, reporter tag, and verification status.

### 4.2 Geospatial Map Explorer (`/map`)
- Full viewport Leaflet map with dark ocean tiles (CartoDB Dark Matter / ESRI Satellite).
- Severity-coded pulse markers (Emerald = Low, Amber = Medium, Rose = Critical).
- Floating Glass HUD controls:
  - Filter drawer: Incident Category (Salinity, Logging, Oil Spill, Erosion), Verification Status, Date Range.
  - Incident Inspector Drawer: Detailed telemetry panel popping out on pin click.

### 4.3 AI Vision Validation Lab (`/ai-validation`)
- Interactive dropzone with drag-over glow and SVG radar sweep.
- Laser scanner overlay animating across the uploaded mangrove image during processing.
- Live diagnostic breakdown:
  - Circular SVG confidence score meter.
  - Detected ecological indicators (e.g. *Rhizophora mangle canopy damage 88%*).
  - Recommended action plan with one-click report attachment.

### 4.4 Community & Gamified Leaderboard (`/community`, `/leaderboard`)
- **Community**: Ranger dispatch stories, before-and-after photo comparison sliders, and community engagement interactions.
- **Leaderboard**: 3D-styled laurel podium for top 3 guardians, delta rank movement badges ($\uparrow 2$), tier milestone progress tracker, and sticky personal ranking card.

### 4.5 Report Wizard & Contact (`/contact`)
- 4-step report modal wizard:
  1. Incident Category & Urgency
  2. Map Pin Location Picker
  3. Photo Upload & Computer Vision Classification
  4. Final Review & Steward XP Reward
- Contact page with interactive FAQ accordions and emergency ranger dispatch hotline.

---

## 5. State, Error Handling & Verification

### 5.1 State Management
- **Zustand Stores**: Maintain `useAuthStore` and coordinate report/map filter state.
- **Graceful Fallbacks**: Resilient mock telemetry data when backend API is offline during local demo runs, ensuring zero blank screens.
- **URL Parameter Sync**: Deep links for modals and map viewport positions.

### 5.2 Error Handling & Feedback
- Global Error Boundary with ocean-themed reload card.
- Toast notifications with bioluminescent styling (`react-hot-toast`).
- Skeleton loaders matching exact component shapes to eliminate cumulative layout shifts.

### 5.3 Quality & Verification Gates
1. `npm run test`: Vitest unit & component tests passing cleanly.
2. `npm run lint`: Oxlint passing with zero errors.
3. `npm run build`: TypeScript compile and Vite production build clean.
