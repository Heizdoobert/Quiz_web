# Tasks: Quick Quiz UI Styling & Design System Modernization

## Task 1: Standardize Unified Button Component in `packages/ui` [COMPLETED]

**Description:** Unify all button variations in `packages/ui/src/components/Button/` into a complete set of Sunset Cyber variants (`primary`, `secondary`, `outline-glow`, `ghost`, `destructive`, `cyber-accent`) supporting sizes `sm`, `md`, `lg`, `icon`, loading states, and full WCAG focus rings.

**Acceptance criteria:**
- [x] All 6 design system variants are implemented with Tailwind v4 classes and CSS variables.
- [x] Focus-visible states feature high-visibility outline with `--color-ring` offset.
- [x] Loading state disables pointer events and renders animated spinner while preserving dimensions.

**Verification:**
- [x] Tests pass: `npm run --prefix packages/ui test` / vitest Button.test.tsx (10/10 passing)
- [x] Build succeeds: `npm run build:ui` (0 errors)
- [x] Manual check: All variants verified across sm, md, lg, icon.

**Dependencies:** None

**Files likely touched:**
- `packages/ui/src/components/Button/Button.tsx`
- `packages/ui/src/components/Button/Button.css`
- `packages/ui/src/components/Button/index.ts`
- `packages/ui/tests/Button.test.tsx`

**Estimated scope:** Medium: 4 files

---

## Task 2: Standardize Unified Card Component & Wrappers [COMPLETED]

**Description:** Enhance `packages/ui/src/components/Card/` and app wrappers (`components/SystemCard.tsx`) to implement the Sunset Cyber glassmorphism surface (`#1A1B35` with backdrop-blur), subtle cyber borders (`#2D305A`), and interactive hover glow states.

**Acceptance criteria:**
- [x] `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` sub-components work composably.
- [x] Interactive cards feature smooth hover scale (`-translate-y-1`) and border glow (`rgba(255, 107, 0, 0.4)`).
- [x] Text contrast inside cards against cyber violet surface meets minimum 4.5:1 ratio.

**Verification:**
- [x] Tests pass: `packages/ui/tests/Card.test.tsx` (6/6 passing) & `components/__tests__/SystemCard.test.tsx` (3/3 passing)
- [x] Build succeeds: `npm run build:ui`
- [x] Manual check: Render test card with header, body, and footer; verify glow and hover interaction.

**Dependencies:** Task 1

**Files likely touched:**
- `packages/ui/src/components/Card/Card.tsx`
- `packages/ui/src/components/Card/Card.css`
- `packages/ui/src/components/Card/index.ts`
- `packages/ui/tests/Card.test.tsx`
- `components/SystemCard.tsx`
- `components/__tests__/SystemCard.test.tsx`

**Estimated scope:** Medium: 6 files

---

## Checkpoint 1: Foundation Primitives [PASSED]
- [x] `packages/ui` builds without errors (`npm run build:ui`).
- [x] Button and Card components pass unit tests (16/16 tests passing).
- [x] Type check passes (`npm run --prefix packages/ui type-check`).
- [x] Review foundation primitives before consuming in page layouts.

---

## Task 3: Modernize Main Home Page with Hero & Ghost PIN Bar

**Description:** Refactor `app/page.tsx`, `components/layout/Header.tsx`, and `components/layout/Sidebar.tsx` to adopt the Sunset Cyber hero banner, instant 6-digit challenge PIN input bar for Ghost Duel, and featured quiz grid utilizing the modernized `Card` and `Button` components.

**Acceptance criteria:**
- [x] Hero section features Russo One heading with vivid orange gradient and high-energy CTAs.
- [x] Ghost PIN entry bar allows entering challenge codes with instant validation feedback.
- [x] Layout header displays brand logo, streak indicator, and navigation pills seamlessly on mobile & desktop.

**Verification:**
- [x] Tests pass: `npx vitest run components/layout/`
- [x] Build succeeds: `npm run type-check`
- [x] Manual check: Inspect home page at `http://localhost:3000` for responsive alignment and visual hierarchy.

**Dependencies:** Task 1, Task 2

**Files likely touched:**
- `app/page.tsx`
- `components/layout/Header.tsx`
- `components/layout/Sidebar.tsx`
- `components/quiz/CategoryBar.tsx`

**Estimated scope:** Medium: 4 files

---

## Task 4: Redesign Discovery & Search Flow

**Description:** Modernize `app/search/page.tsx`, `app/topics/page.tsx`, and `components/discovery/` with an omni-search input bar, active topic filter chips, and a responsive quiz grid rendered using `QuizCard`.

**Acceptance criteria:**
- [x] Search input supports keyboard shortcut `/` focus, debounce, and clean icon states.
- [x] Category & topic filter chips display active glow outline and badge counts.
- [x] Empty state and search result list display consistent cyber styling and skeleton loading.

**Verification:**
- [x] Tests pass: `npx vitest run components/discovery/`
- [x] Build succeeds: `npm run type-check`
- [ ] Manual check: Test query filtering and chip toggling on `/search` and `/topics`.

**Dependencies:** Task 2, Task 3

**Files likely touched:**
- `app/search/page.tsx`
- `app/topics/page.tsx`
- `components/discovery/SearchBox.tsx`
- `components/discovery/SearchResultList.tsx`

**Estimated scope:** Medium: 4 files

---

## Checkpoint 2: Home & Discovery
- [ ] Home and Discovery flows render smoothly with zero hydration or styling errors.
- [ ] Responsive navigation drawer works on mobile viewports (< 768px).
- [ ] `npm run check:fast` passes cleanly.

---

## Task 5: Refactor Single-Player Quiz Layout & Question Card Interaction [COMPLETED]

**Description:** Upgrade `components/quiz/QuizLayout.tsx`, `QuestionFront.tsx`, and `AnswerBack.tsx` to align option buttons, countdown timer ring, and flip animations with Sunset Cyber tokens.

**Acceptance criteria:**
- [x] 4 option buttons provide distinct idle, hover, selected (vivid orange), correct (green), and wrong (pop coral) states.
- [x] Circular or linear countdown timer shifts color dynamically when remaining time drops below 5s.
- [x] Question card flip and transition animations respect `prefers-reduced-motion`.

**Verification:**
- [x] Tests pass: `npx vitest run components/quiz/` (36/36 tests passing)
- [x] Build succeeds: `npm run type-check` (0 errors)
- [x] Manual check: Play through a quiz; verify answer selection feedback, timer alerts, and answer reveals.

**Dependencies:** Task 1, Task 2

**Files likely touched:**
- `components/quiz/QuizLayout.tsx`
- `components/quiz/QuestionFront.tsx`
- `components/quiz/AnswerBack.tsx`
- `components/quiz/QuizCard.tsx`

**Estimated scope:** Medium: 4 files

---

## Task 6: Implement Ghost Duel Split-Time Bar & Remix Challenge Flow [COMPLETED]

**Description:** Implement the Ghost Duel challenge HUD in `app/q/[id]/page.tsx` including real-time split-time comparison bar (Player vs Ghost benchmark) and results screen with "Remix & Thách Đấu Lại" CTA button.

**Acceptance criteria:**
- [x] Split-time bar shows relative delta between player pace and ghost benchmark in real time.
- [x] Results screen displays match outcome badge ("Chiến Thắng Ghost" vs "Bị Ghost Đánh Bại") with star gold accent.
- [x] "Remix & Thách Đấu Lại" button triggers question pack remix workflow per `docs/ideas/ghost-duel-remix.md`.

**Verification:**
- [x] Tests pass: `NODE_OPTIONS="--require /mnt/second_drive/web_quiz/scripts/node-compat.js" ./node_modules/.bin/vitest -c vitest.node.config.cjs run components/quiz/__tests__/GhostDuelBar.test.tsx components/quiz/__tests__/RemixChallengeCard.test.tsx --no-coverage` (18/18 passing)
- [x] Build succeeds: `npm run type-check` (0 errors)
- [x] Manual check: Verify ghost delta meter and post-game challenge creation button in challenge mode.

**Dependencies:** Task 5

**Files likely touched:**
- `lib/types/index.ts`
- `components/quiz/GhostDuelBar.tsx`
- `components/quiz/RemixChallengeCard.tsx`
- `components/quiz/QuizCompleteModal.tsx`
- `components/quiz/AnswerBack.tsx`
- `components/quiz/QuizCard.tsx`
- `components/quiz/QuizLayout.tsx`
- `app/q/[id]/page.tsx`
- `components/quiz/__tests__/GhostDuelBar.test.tsx`
- `components/quiz/__tests__/RemixChallengeCard.test.tsx`

**Estimated scope:** Medium: 10 files

---

## Checkpoint 3: Interactive Gameplay
- [ ] Single player and Ghost Duel challenge modes are fully playable.
- [ ] Visual transitions and tactile button states feel crisp and responsive.
- [ ] Unit tests for quiz components pass 100%.

---

## Task 7: Modernize User Profile & Creator Analytics Hub

**Description:** Restyle `app/profile/page.tsx` and profile components (`CreatorDashboardHeader`, `QuestionAnalyticsPanel`, `DeleteAccount`) into a high-contrast Cyber command center for user progress and creator analytics.

**Acceptance criteria:**
- [ ] Profile header displays user rank badge, level progress, streak count, and stats metrics.
- [ ] Question analytics panel renders question success rates using cyber orange and gold progress bars.
- [ ] Danger zone and account deletion modal utilize Pop Coral `#FF4757` destructive buttons.

**Verification:**
- [ ] Tests pass: `npx vitest run components/profile/`
- [ ] Build succeeds: `npm run type-check`
- [ ] Manual check: Verify profile stats, created quiz tabs, and delete account confirmation dialog.

**Dependencies:** Task 1, Task 2

**Files likely touched:**
- `app/profile/page.tsx`
- `components/profile/CreatorDashboardHeader.tsx`
- `components/profile/QuestionAnalyticsPanel.tsx`
- `components/profile/DeleteAccount.tsx`

**Estimated scope:** Medium: 4 files

---

## Task 8: Revamp Admin Dashboard & Moderation Tables

**Description:** Overhaul `app/admin/layout.tsx`, `components/admin/AdminNav.tsx`, `ReportDashboard.tsx`, and `RoleTable.tsx` to provide an accessible, high-density dark cyber dashboard with status chips and moderation action buttons.

**Acceptance criteria:**
- [ ] Admin sidebar provides compact, collapsible navigation with active route glow markers.
- [ ] Metric cards show key performance indicators with icon badges and trend markers.
- [ ] Role and quarantine tables feature clean alternating rows, status badges (`active`, `quarantined`, `banned`), and accessible action buttons.

**Verification:**
- [ ] Tests pass: `npx vitest run components/admin/`
- [ ] Build succeeds: `npm run type-check`
- [ ] Manual check: Navigate through admin dashboard tabs; verify layout density and button actions.

**Dependencies:** Task 1, Task 2

**Files likely touched:**
- `app/admin/layout.tsx`
- `app/admin/page.tsx`
- `components/admin/AdminNav.tsx`
- `components/admin/ReportDashboard.tsx`
- `components/admin/RoleTable.tsx`

**Estimated scope:** Large: 5 files

---

## Checkpoint 4: Management & Administration
- [ ] Profile and Admin pages function cleanly with correct authorization checks.
- [ ] High-density tables and analytics charts render without layout shifting.
- [ ] No regression in admin role modifications or user profile edits.

---

## Task 9: Global Accessibility & Contrast Compliance Audit (WCAG 2.1 AA)

**Description:** Run automated and static accessibility audits across all modified screens to eliminate any color contrast deficiencies on dark backgrounds, missing ARIA tags, and keyboard focus traps.

**Acceptance criteria:**
- [ ] All interactive text elements have a minimum contrast ratio of 4.5:1 against their backgrounds.
- [ ] Interactive boundaries (buttons, inputs, cards) have minimum 3:1 contrast against surrounding surface.
- [ ] `npm run check:a11y` executes with zero critical/serious accessibility violations.

**Verification:**
- [ ] Tests pass: `npm run check:a11y`
- [ ] Build succeeds: `npm run check:fast`
- [ ] Manual check: Tab-navigate through every major screen using keyboard only; confirm focus rings are visible.

**Dependencies:** Tasks 1-8

**Files likely touched:**
- `app/globals.css`
- `app/tokens.css`
- `components/ui/Modal.tsx`

**Estimated scope:** Medium: 3 files

---

## Task 10: End-to-End Build & Visual Regression Sweep

**Description:** Execute the comprehensive project test, bundle analysis, and production build checks to ensure complete system stability across all workspaces.

**Acceptance criteria:**
- [ ] Next.js production build (`npm run build`) completes successfully without warnings.
- [ ] All workspaces (`sdk`, `sdk/shared_modules`, `packages/ui`) build cleanly.
- [ ] Entire test suite passes 100% with zero regressions.

**Verification:**
- [ ] Tests pass: `npm run test`
- [ ] Build succeeds: `npm run build`
- [ ] Manual check: Verify git status is clean and ready for atomic commits.

**Dependencies:** Task 9

**Files likely touched:**
- `package.json`
- `tasks/todo.md`

**Estimated scope:** Small: 2 files

---

## Checkpoint 5: Complete
- [ ] All 10 tasks completed and verified with evidence.
- [ ] Build, tests, lint, and a11y checks pass 100%.
- [ ] Work is ready for final review and pull request.
