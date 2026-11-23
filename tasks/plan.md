# Implementation Plan: Quick Quiz UI Styling & Design System Modernization

## Overview
Comprehensive UI styling modernization for **Quick Quiz** across 7 core areas: Card System, Main Home Page, User Profile Page, Unified Button System, Quiz & Ghost Duel Engine, Discovery/Search, and Admin Dashboard. This plan standardizes the visual architecture on the **Sunset Cyber** design system (`#FF6B00` vivid orange, `#0A1128` deep space, `#1A1B35` cyber violet, `#FFD166` star gold), leverages Tailwind CSS v4, and satisfies strict WCAG 2.1 AA accessibility standards.

## Architecture Decisions
- **Design System Grounding**: Adhere strictly to [design-system/quick-quiz/MASTER.md](file:///mnt/second_drive/web_quiz/design-system/quick-quiz/MASTER.md) and tokens in [app/tokens.css](file:///mnt/second_drive/web_quiz/app/tokens.css).
- **Component Layering (packages/ui vs app components)**: Base atomic primitives (`Button`, `Card`) reside in `packages/ui`, while composite domain components (`QuizCard`, `CreatorDashboardHeader`, `AdminNav`) live in `components/`.
- **Framework & CSS Compatibility**: Built for Next.js 16 (App Router), React 19, and Tailwind CSS v4 (`@tailwindcss/postcss`). No runtime CSS-in-JS.
- **Vertical Feature Slicing**: Phased implementation starting with atomic foundation primitives, expanding into public discovery and home, moving through game loop and ghost duel, and finishing in user profile and admin moderation.

---

## Task List

### Phase 1: Core Primitives (Button & Card Systems)
- [ ] **Task 1: Standardize Unified Button Component in `packages/ui`**
- [ ] **Task 2: Standardize Unified Card Component & Wrappers in `packages/ui`**

### Checkpoint 1: Foundation Primitives
- [ ] `packages/ui` builds cleanly: `npm run build:ui`
- [ ] Button & Card tests pass: `npx vitest run packages/ui/`
- [ ] Type check passes: `npm run type-check`

### Phase 2: Public Navigation & Discovery
- [ ] **Task 3: Modernize Main Home Page (`app/page.tsx`) with Hero & Ghost PIN Bar**
- [ ] **Task 4: Redesign Discovery & Search Flow (`app/search`, `components/discovery`)**

### Checkpoint 2: Home & Discovery
- [ ] Main home and search pages render without hydration or style regressions
- [ ] Responsive layouts verified across mobile and desktop breakpoints

### Phase 3: Game Engine & Ghost Duel
- [ ] **Task 5: Refactor Single-Player Quiz Layout & Question Card Interaction**
- [ ] **Task 6: Implement Ghost Duel Split-Time Bar & Remix Challenge Flow**

### Checkpoint 3: Interactive Gameplay
- [ ] Quiz timer, option selection, and flip animations work smoothly
- [ ] Ghost challenge split-time indicator accurately tracks relative delta
- [ ] Focused tests pass: `npx vitest run components/quiz/`

### Phase 4: User Profile & Admin Dashboard
- [ ] **Task 7: Modernize User Profile & Creator Analytics Hub (`app/profile`)**
- [ ] **Task 8: Revamp Admin Dashboard & Moderation Tables (`app/admin`)**

### Checkpoint 4: Management & Administration
- [ ] Creator analytics, quiz management, and delete account modal work cleanly
- [ ] Admin navigation, KPI cards, and quarantine/role tables render dark cyber styling
- [ ] Admin permissions and security boundaries remain intact

### Phase 5: A11y & Final Quality Hardening
- [ ] **Task 9: Global Accessibility & Contrast Compliance Audit (WCAG 2.1 AA)**
- [ ] **Task 10: End-to-End Build & Visual Regression Sweep**

### Checkpoint 5: Complete
- [ ] `npm run check:fast` passes cleanly (types, lint, gitleaks)
- [ ] `npm run check:a11y` passes without WCAG AA contrast or ARIA violations
- [ ] Full test suite passes: `npm run test`

---

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| **Tailwind v4 Token Incompatibilities** | Medium | Maintain pure CSS variables in `app/tokens.css` and use standard CSS variable utility syntax. |
| **High-Contrast A11y Failures on Cyber Backgrounds** | High | Enforce minimum 4.5:1 text contrast and 3:1 interactive border contrast via WCAG 2.1 AA checks. |
| **Animation Jank on Low-Power Devices** | Medium | Utilize hardware-accelerated transforms (`translate3d`, `opacity`) and respect `prefers-reduced-motion`. |
| **Monorepo Build Drift (`packages/ui`)** | Low | Run `npm run build:ui` as a prerequisite before running top-level tests or builds. |

---

## Open Questions
1. **Ghost Duel Real-Time Bar Placement**: Is the split-time bar best placed fixed to the sticky viewport header or nested inside the quiz question card?
2. **Admin Theme Density**: Should the Admin Dashboard use the same gaming Sunset Cyber aesthetic or a higher-density dark operational theme?
