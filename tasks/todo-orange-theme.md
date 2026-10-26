# Todo: Quick Quiz Orange Theme Redesign (1->2->3->4)

## Phase 1: Foundation Color Tokens
- [x] **Task 1: Cấu hình dải màu Cam Semantic trong CSS & Tailwind v4 Theme**
  - Acceptance: Utility classes `bg-vivid-orange`, `text-vivid-orange`, `text-bright-orange`, `border-deep-orange`, `shadow-vivid-orange` hoạt động chuẩn xác trong toàn bộ ứng dụng.
  - Verify: `npm run type-check` (Passed cleanly)
  - Files: `app/tokens.css`, `app/globals.css`, `packages/ui/src/styles/tokens.css`

## Phase 2: Core Vertical UI Slices
- [x] **Task 2: Refactor Quiz Interface sang tông Cam Tươi (QuizCard & QuestionFront)**
  - Acceptance: Nút chọn đáp án A/B/C/D hiển thị trạng thái selected màu cam tươi rực rỡ, QuizCard có border glow cam, đầy đủ thuộc tính A11y.
  - Verify: Component styles, ARIA roles, and tests updated.
  - Files: `components/quiz/QuizCard.tsx`, `components/quiz/QuestionFront.tsx`, `components/quiz/AnswerBack.tsx`

- [ ] **Task 3: Refactor Header, Navigation & Category Bar**
  - Acceptance: Logo gradient cam, streak badge cam rực rỡ, thanh category active indicator màu cam.
  - Verify: `npx vitest run components/layout/`
  - Files: `components/layout/Header.tsx`, `components/layout/Sidebar.tsx`, `components/quiz/CategoryBar.tsx`

- [ ] **Task 4: Refactor Leaderboard & Modals (AuthPopup, Dialogs)**
  - Acceptance: Bảng xếp hạng Top 1-3 vinh danh sắc cam-vàng, các popup xác thực và modal chung dùng primary CTA cam.
  - Verify: `npx vitest run components/leaderboard/ components/auth/ components/modals/`
  - Files: `components/leaderboard/LeaderboardPanel.tsx`, `components/ui/Modal.tsx`, `components/auth/AuthPopup.tsx`

## Checkpoint 1: Visual Consistency Check
- [ ] Tất cả các component Quiz, Header, Leaderboard, Modal hiển thị đồng bộ sắc cam tươi.
- [ ] Build & Type check sạch sẽ: `npm run type-check`.

## Phase 3: Accessibility & Contrast Audit (WCAG 2.1 AA)
- [ ] **Task 5: Rà soát & Cố định Contrast Ratios & Focus States**
  - Acceptance: Độ tương phản văn bản đạt tối thiểu 4.5:1, interactive boundaries >= 3:1, focus ring nổi bật trên mọi nút bấm.
  - Verify: `npm run check:fast`
  - Files: `app/globals.css`, `components/quiz/QuestionFront.tsx`, `components/ui/Modal.tsx`

## Phase 4: Trivia Animation Polish
- [ ] **Task 6: Tối ưu hiệu ứng đếm ngược Timer, Streak Combo và Confetti**
  - Acceptance: Timer countdown cảnh báo đổi sang cam đậm, streak combo badge nảy nhẹ, confetti lễ hội sắc cam, tôn trọng `prefers-reduced-motion`.
  - Verify: `npx vitest run components/quiz/`
  - Files: `components/quiz/QuizCard.tsx`, `components/quiz/QuestionFront.tsx`, `components/community/SocialShare.tsx`

## Checkpoint 2: Final Verification
- [ ] `npx vitest run` hoàn thành không có bài kiểm tra lỗi.
- [ ] `npm run lint` sạch sẽ.
- [ ] `git status` gọn gàng, sẵn sàng tạo atomic commit.
