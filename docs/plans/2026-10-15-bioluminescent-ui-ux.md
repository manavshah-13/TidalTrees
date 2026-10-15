# TidalTrees Bioluminescent UI/UX Overhaul Implementation Plan

> **For Antigravity:** REQUIRED WORKFLOW: Use `.agent/workflows/execute-plan.md` to execute this plan in single-flow mode.

**Goal:** Transform TidalTrees into a stunning, responsive, enterprise-grade conservation platform with a Deep Bioluminescent Ocean aesthetic, React Router 7 architecture, reusable atomic primitives, and verified test coverage.

**Architecture:** Layered incremental implementation: establish dependency baseline, implement design system tokens and atomic primitives, migrate application shell to React Router 7 with URL deep-linking, elevate all page experiences with glassmorphism and micro-interactions, and verify with Vitest and Oxlint.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router 7, Leaflet, Lucide React, Zustand, Vitest, React Testing Library, Oxlint.

---

### Task 1: Environment & Dependency Installation

**Files:**
- Modify: `frontend/package.json`

**Step 1: Install frontend npm dependencies**
Run: `npm install` inside `frontend/` directory (unsandboxed) to generate `node_modules` and local CLI binaries.
Expected: `added ... packages`

**Step 2: Verify Vitest binary availability**
Run: `npx vitest --version` inside `frontend/`
Expected: `vitest/5.0.3` or similar version output.

**Step 3: Commit**
```bash
git add frontend/package.json
git commit -m "chore: ensure frontend dependencies installed and verified"
```

---

### Task 2: Design Tokens & CSS Bioluminescence Engine

**Files:**
- Modify: `frontend/src/index.css`

**Step 1: Write test or CSS token verification**
Verify key custom utility classes (`bg-abyss`, `glow-cyan`, `glow-emerald`, `glass-panel-bioluminescent`, `laser-scanner-line`) are defined.

**Step 2: Implement bioluminescent design tokens & keyframes in index.css**
- Abyssal background tokens (`#03090e`, `#07161e`, `#0d222d`).
- Neon cyan (`#06b6d4`, `#22d3ee`) and emerald (`#10b981`, `#34d399`) glow filters and border utilities.
- Glassmorphism backdrop-blur classes.
- Animation keyframes: `radar-sweep`, `laser-scan`, `ocean-pulse`, `subtle-float`.
- Custom oceanic scrollbars and selection colors.

**Step 3: Run build check**
Run: `npm run build` in `frontend/`
Expected: PASS

**Step 4: Commit**
```bash
git add frontend/src/index.css
git commit -m "style: add bioluminescent ocean design tokens and keyframe animations"
```

---

### Task 3: Atomic Component Primitives

**Files:**
- Create: `frontend/src/components/ui/BioluminescentCard.tsx`
- Create: `frontend/src/components/ui/NeonButton.tsx`
- Create: `frontend/src/components/ui/StatusBadge.tsx`
- Create: `frontend/src/components/ui/StatCard.tsx`
- Create: `frontend/src/components/ui/__tests__/Primitives.test.tsx`

**Step 1: Write failing tests for UI primitives**
Test `BioluminescentCard`, `NeonButton`, `StatusBadge`, and `StatCard` rendering, variant classes, and click events.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/components/ui/__tests__/Primitives.test.tsx`
Expected: FAIL (modules not found)

**Step 3: Implement minimal code for UI primitives**
- `BioluminescentCard`: frosted glass panel, optional glow color (cyan/emerald/coral), interactive hover lift.
- `NeonButton`: primary glow sweep, secondary frosted glass, ghost variant, loading spinner.
- `StatusBadge`: pulsing indicator dot with status variants (`verified`, `pending`, `flagged`, `resolved`).
- `StatCard`: animated count-up, trend indicator, Lucide icon container.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/components/ui/__tests__/Primitives.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/components/ui/ frontend/src/components/ui/__tests__/
git commit -m "feat(ui): add atomic bioluminescent component primitives with unit tests"
```

---

### Task 4: React Router 7 Architecture & Layout Shell

**Files:**
- Create: `frontend/src/components/layout/RootLayout.tsx`
- Create: `frontend/src/pages/NotFound.tsx`
- Modify: `frontend/src/components/layout/Navbar.tsx`
- Modify: `frontend/src/components/layout/Footer.tsx`
- Modify: `frontend/src/App.tsx`
- Delete: `frontend/src/pages/Login.jsx`
- Delete: `frontend/src/pages/Register.jsx`
- Delete: `frontend/src/pages/Reporting.jsx`
- Delete: `frontend/src/pages/AiValidation.jsx`
- Create: `frontend/src/test/Router.test.tsx`

**Step 1: Write failing test for router navigation**
Verify route transitions for `/`, `/map`, `/ai-validation`, `/community`, `/leaderboard`, `/contact`, and unknown routes navigating to NotFound.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/test/Router.test.tsx`
Expected: FAIL

**Step 3: Implement RootLayout, NotFound, and update App.tsx to use React Router**
- Wrap with `BrowserRouter`, define `Routes` and `Route` matching design spec.
- Update `Navbar` and `Footer` to use `NavLink` / `Link` with active bioluminescent highlight indicator.
- Support URL query params `?report=open` and `?auth=login` inside `RootLayout`.
- Clean up obsolete `.jsx` files in `frontend/src/pages/`.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/test/Router.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/ frontend/src/test/Router.test.tsx
git commit -m "feat(routing): migrate to React Router 7 and clean up legacy JSX files"
```

---

### Task 5: Dashboard Command Center (`/`) Overhaul

**Files:**
- Modify: `frontend/src/pages/Dashboard.tsx`
- Modify: `frontend/src/pages/__tests__/Dashboard.test.tsx`

**Step 1: Write failing or updated test for Dashboard**
Verify hero renders, telemetry stat cards appear, quick dispatch actions trigger navigation/modals, and live incident feed renders.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/pages/__tests__/Dashboard.test.tsx`
Expected: FAIL

**Step 3: Implement Dashboard overhaul**
- Fullscreen bioluminescent hero with dynamic heading gradient and rapid CTAs.
- Telemetry counter strip using `StatCard` (Hectares Protected, Verified Reports, Active Rangers, Carbon Metric).
- Embedded mini GIS HUD preview with direct link to full `/map`.
- Recent incident cards featuring status badges, telemetry badges, and severity indicator glows.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/pages/__tests__/Dashboard.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/pages/Dashboard.tsx frontend/src/pages/__tests__/Dashboard.test.tsx
git commit -m "feat(dashboard): overhaul landing command center with bioluminescent aesthetics"
```

---

### Task 6: Fullscreen Geospatial Map Explorer (`/map`)

**Files:**
- Modify: `frontend/src/components/map/MapView.tsx`
- Modify: `frontend/src/components/map/__tests__/MapView.test.tsx`

**Step 1: Write failing test for MapView HUD and Drawer**
Verify HUD controls render, layer toggle switches work, category filters filter reports, and incident slide-out drawer displays incident details on marker select.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/components/map/__tests__/MapView.test.tsx`
Expected: FAIL

**Step 3: Implement MapView improvements**
- High-contrast dark tiles with pulsing Leaflet SVG markers color-coded by incident severity.
- Floating glass HUD controls: category pills (Salinity, Logging, Oil Spill, Erosion), status filters.
- Slide-out glass telemetry drawer on incident click with photo, coordinates, severity tag, and reporter info.
- Resilient fallback sample telemetry when API is disconnected.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/components/map/__tests__/MapView.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/components/map/
git commit -m "feat(map): enhance geospatial explorer with floating HUD and incident inspector drawer"
```

---

### Task 7: AI Vision Validation Lab (`/ai-validation`)

**Files:**
- Modify: `frontend/src/pages/AiValidation.tsx`
- Modify: `frontend/src/pages/__tests__/AiValidation.test.tsx`

**Step 1: Write failing test for AI dropzone and analysis display**
Verify dropzone handles file upload, triggers animated scanner simulation, displays circular SVG confidence score, and provides "Attach to Incident Report" action.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/pages/__tests__/AiValidation.test.tsx`
Expected: FAIL

**Step 3: Implement AI Validation enhancements**
- Drag-and-drop dropzone with animated dashed neon border.
- Animated laser sweep line across image during analysis.
- Circular SVG confidence gauge with glowing progress arc.
- Ecological taxonomy breakdown and quick dispatch to report wizard.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/pages/__tests__/AiValidation.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/pages/AiValidation.tsx frontend/src/pages/__tests__/AiValidation.test.tsx
git commit -m "feat(ai): elevate AI validation lab with animated laser scanner and telemetry gauge"
```

---

### Task 8: Community & Gamified Leaderboard (`/community`, `/leaderboard`)

**Files:**
- Modify: `frontend/src/pages/Community.tsx`
- Modify: `frontend/src/pages/Leaderboard.tsx`
- Modify: `frontend/src/pages/__tests__/Leaderboard.test.tsx`

**Step 1: Write failing test for Community and Leaderboard**
Verify ranger dispatches render, 3D podium highlights top 3 guardians with laurel badges, rank delta indicators appear, and personal user position is pinned.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/pages/__tests__/Leaderboard.test.tsx`
Expected: FAIL

**Step 3: Implement Community & Leaderboard enhancements**
- `Community.tsx`: Field dispatch story cards, before/after mangrove restoration interactive slider, community impact milestone badges.
- `Leaderboard.tsx`: Staggered laurel podium (1st, 2nd, 3rd place) with glowing pedestal rings, rank movement badges ($\uparrow / \downarrow$), tier filters, and sticky current-user rank card.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/pages/__tests__/Leaderboard.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/pages/Community.tsx frontend/src/pages/Leaderboard.tsx frontend/src/pages/__tests__/Leaderboard.test.tsx
git commit -m "feat(community): polish community stories and gamified stewardship leaderboard"
```

---

### Task 9: Report Wizard & Contact Polish (`/contact`, Modal)

**Files:**
- Modify: `frontend/src/components/reports/MultiStepReportModal.tsx`
- Modify: `frontend/src/pages/Contact.tsx`
- Modify: `frontend/src/pages/__tests__/Contact.test.tsx`

**Step 1: Write failing test for Contact and Report Wizard**
Verify 4-step wizard transitions smoothly, validation alerts display when required fields are empty, and contact form validates email and inputs.

**Step 2: Run test to verify failure**
Run: `npx vitest run src/pages/__tests__/Contact.test.tsx`
Expected: FAIL

**Step 3: Implement wizard and contact polish**
- `MultiStepReportModal.tsx`: Step progress timeline with glowing connectors, frosted glass inputs, location picker map preview, and steward XP celebration state.
- `Contact.tsx`: Floating label glass inputs, rapid hotline cards, interactive FAQ accordions.

**Step 4: Run test to verify passes**
Run: `npx vitest run src/pages/__tests__/Contact.test.tsx`
Expected: PASS

**Step 5: Commit**
```bash
git add frontend/src/components/reports/MultiStepReportModal.tsx frontend/src/pages/Contact.tsx frontend/src/pages/__tests__/Contact.test.tsx
git commit -m "feat(reports): polish multi-step incident report modal and contact center"
```

---

### Task 10: Verification, Linting & Production Build Validation

**Files:**
- All touched frontend files

**Step 1: Run comprehensive Vitest suite**
Run: `npm run test` in `frontend/`
Expected: ALL test files passing.

**Step 2: Run Oxlint**
Run: `npm run lint` in `frontend/`
Expected: 0 errors.

**Step 3: Run Production TypeScript & Vite Build**
Run: `npm run build` in `frontend/`
Expected: Clean build with 0 TypeScript or bundling errors.

**Step 4: Final verification commit**
```bash
git add .
git commit -m "chore: complete frontend bioluminescent UI/UX overhaul verification"
```
