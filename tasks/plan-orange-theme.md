# Implementation Plan: Quick Quiz Orange Theme Redesign & UX Polish

## Overview
Triển khai chuyển đổi toàn diện ngôn ngữ thiết kế của **Quick Quiz** sang tông màu **Cam Tươi & Cyber Sunset (Vivid Orange & Cyber Violet)**, thực hiện tuần tự qua 4 bước: (1) Foundation Tokens & Styles, (2) UI Components Refactor (Quiz, Header, Leaderboard, Modals), (3) A11y & Contrast Audit (WCAG 2.1 AA), và (4) Hiệu ứng Trivia Animation.

Mỗi task được chia thành các lát cắt dọc cực nhỏ (Thin Vertical Slices), đi kèm tiêu chí nghiệm thu (acceptance criteria) và lệnh kiểm thử tự động độc lập theo chuẩn ADK.

---

## Architecture & Design Decisions
1. **Token Hierarchy:** Định nghĩa biến CSS semantic tại [`app/tokens.css`](file:///mnt/second_drive/web_quiz/app/tokens.css) và ánh xạ trực tiếp vào Tailwind CSS v4 `@theme` trong [`app/globals.css`](file:///mnt/second_drive/web_quiz/app/globals.css) để toàn bộ utility classes (`bg-vivid-orange`, `text-bright-orange`, `border-deep-orange`, `from-vivid-orange to-cyber-violet`) hoạt động tự nhiên không cần hardcode hex.
2. **Tương phản & Dark Mode:** Giữ nền sâu OLED `#0A1128` (Deep Space) và card surface `#1A1B35` (Cyber Violet). Thay thế toàn bộ điểm nhấn màu xanh neon cũ (`#00FFCC`) bằng Sắc Cam Tươi (`#FF6B00`) và Cam Sáng (`#FFA500`), tạo độ tương phản văn bản tối thiểu 11:1 (trên deep space) và 5.2:1 (với slate-400), vượt chuẩn WCAG 2.1 AA (4.5:1).
3. **Accessibility First:** Mọi tương tác click/chọn phải hỗ trợ `role="radio"`, `aria-checked`, nhãn accessible `aria-label`, và vòng sáng `:focus-visible:ring-2 focus-visible:ring-bright-orange`.
4. **Motion Graceful Degradation:** Mọi hiệu ứng countdown, streak combo và confetti đều phải gói trong kiểm tra `@media (prefers-reduced-motion: reduce)`.

---

## Dependency Graph
```
[Phase 1: Foundation Tokens]
(tokens.css -> globals.css -> ui/tokens.css)
               │
               ▼
┌──────────────────────────────────────────────┐
│ [Phase 2: Vertical UI Slices]                │
│                                              │
│ ├── Slice 1: Quiz Interface                  │
│ │   (QuizCard, QuestionFront, AnswerBack)    │
│ │                                            │
│ ├── Slice 2: Navigation Chrome               │
│ │   (Header, Sidebar, CategoryBar)           │
│ │                                            │
│ └── Slice 3: Leaderboard & Modals            │
│     (LeaderboardPanel, Modal, AuthPopup)     │
└──────────────────────────────────────────────┘
               │
               ▼
[Phase 3: A11y & Contrast Verification]
(WCAG 2.1 AA checks, Focus-visible, Vitest tests)
               │
               ▼
[Phase 4: Trivia Animations Polish]
(Timer ring pulse, Streak flame combo, Confetti)
```

---

## Task List

### Phase 1: Foundation Color Tokens
- [ ] **Task 1: Cấu hình dải màu Cam Semantic trong CSS & Tailwind v4 Theme**
  - **Mô tả:** Đồng bộ các token màu Cam (`--color-vivid-orange`, `--color-bright-orange`, `--color-deep-orange`, `--color-light-orange-tint`) vào `app/tokens.css`, `app/globals.css` (@theme) và `packages/ui/src/styles/tokens.css`.
  - **Acceptance criteria:**
    - Utility classes `bg-vivid-orange`, `text-vivid-orange`, `text-bright-orange`, `border-deep-orange`, `shadow-vivid-orange` có hiệu lực.
    - Không làm hỏng các biến hệ thống hiện có (`--font-heading`, `--font-sans`).
  - **Verification:** `npm run type-check && npx vitest run packages/ui/`
  - **Dependencies:** None
  - **Files:** `app/tokens.css`, `app/globals.css`, `packages/ui/src/styles/tokens.css`
  - **Scope:** S (3 files)

---

### Phase 2: Core Vertical UI Slices

- [ ] **Task 2: Refactor Quiz Interface sang tông Cam Tươi (QuizCard & QuestionFront)**
  - **Mô tả:** Cập nhật giao diện phòng thi quiz, nút lựa chọn A/B/C/D với viền và nền cam rực rỡ khi được chọn (`bg-vivid-orange text-white border-bright-orange shadow-lg shadow-vivid-orange/30`).
  - **Acceptance criteria:**
    - Các nút đáp án có trạng thái hover và selected sắc nét với màu cam tươi.
    - Thẻ câu hỏi có viền phát sáng cam huyền bí (`border-vivid-orange/30 shadow-vivid-orange/10`).
    - Các nút có đầy đủ nhãn accessible (`aria-label`, `aria-checked`).
  - **Verification:** `npx vitest run components/quiz/`
  - **Dependencies:** Task 1
  - **Files:** `components/quiz/QuizCard.tsx`, `components/quiz/QuestionFront.tsx`, `components/quiz/AnswerBack.tsx`
  - **Scope:** M (3 files)

- [ ] **Task 3: Refactor Header, Navigation & Category Bar**
  - **Mô tả:** Cập nhật thanh điều hướng trên cùng, logo gradient `from-bright-orange to-vivid-orange`, badge chuỗi câu hỏi (streak badge) với icon ngọn lửa/sao cam vàng, và thanh Category Bar.
  - **Acceptance criteria:**
    - Logo và header hiển thị gradient cam rực rỡ.
    - Streak badge hiển thị số chuỗi với tông màu cam tươi rực rỡ.
    - Category Bar có thanh trượt highlight danh mục màu cam.
  - **Verification:** `npx vitest run components/layout/`
  - **Dependencies:** Task 1
  - **Files:** `components/layout/Header.tsx`, `components/layout/Sidebar.tsx`, `components/quiz/CategoryBar.tsx`
  - **Scope:** M (3 files)

- [ ] **Task 4: Refactor Leaderboard & Modals (AuthPopup, Dialogs)**
  - **Mô tả:** Cập nhật bảng xếp hạng vinh danh Top 1-3 với huy chương cam-vàng, các popup xác thực `AuthPopup` và `Modal` chung có viền glow cam và nút bấm Primary CTA cam.
  - **Acceptance criteria:**
    - Leaderboard Top 1 nổi bật với sắc cam vàng (`bg-vivid-orange/20 text-bright-orange border-bright-orange/40`).
    - Nút CTA trong Modal chuyển sang màu cam tươi với hiệu ứng hover mượt mà.
  - **Verification:** `npx vitest run components/leaderboard/ components/auth/ components/modals/`
  - **Dependencies:** Task 1
  - **Files:** `components/leaderboard/LeaderboardPanel.tsx`, `components/ui/Modal.tsx`, `components/auth/AuthPopup.tsx`
  - **Scope:** M (3 files)

#### 🛡️ Checkpoint 1: Visual Consistency
- [ ] Tất cả các component Quiz, Header, Leaderboard, Modal đồng bộ sắc cam.
- [ ] Ứng dụng build thành công: `npm run type-check`.

---

### Phase 3: Accessibility & Contrast Audit (WCAG 2.1 AA)

- [ ] **Task 5: Rà soát & Cố định Contrast Ratios & Focus States**
  - **Mô tả:** Đảm bảo tất cả văn bản trên nền cam và nền tối đạt chuẩn WCAG 2.1 AA: chữ trắng trên nền `#FF6B00` đạt tỷ lệ tương phản >= 4.5:1; chữ đen/slate-900 trên nền `#FFA500` đạt >= 8.5:1. Bổ sung ring focus rõ nét `focus-visible:ring-2 focus-visible:ring-bright-orange` cho mọi phần tử tương tác.
  - **Acceptance criteria:**
    - Không có bất kỳ text nào bị mờ hoặc chìm màu.
    - Bàn phím Tab qua các nút bấm luôn hiển thị vòng sáng cam rõ ràng.
  - **Verification:** `npm run check:fast` và chạy test A11y.
  - **Dependencies:** Task 2, 3, 4
  - **Files:** `app/globals.css`, `components/quiz/QuestionFront.tsx`, `components/ui/Modal.tsx`
  - **Scope:** S (3 files)

---

### Phase 4: Trivia Animation Polish

- [ ] **Task 6: Tối ưu hiệu ứng đếm ngược Timer, Streak Combo và Confetti**
  - **Mô tả:** Nâng cấp vòng tròn đếm ngược (Timer Ring) chuyển từ vàng sang cam đậm cảnh báo khi < 5 giây; hiệu ứng bung nở streak combo khi đạt chuỗi đúng; và pháo hoa giấy confetti mang gam màu cam-vàng-trắng lễ hội. Tôn trọng `prefers-reduced-motion`.
  - **Acceptance criteria:**
    - Timer ring đếm ngược đổi màu cảnh báo mượt mà.
    - Streak badge có micro-animation nảy nhẹ khi tăng điểm.
    - Confetti bắn hạt màu cam/vàng/trắng rực rỡ khi chiến thắng.
    - Nếu bật `prefers-reduced-motion`, animation chuyển sang dạng static fade nhẹ.
  - **Verification:** `npx vitest run components/quiz/`
  - **Dependencies:** Task 2, 5
  - **Files:** `components/quiz/QuizCard.tsx`, `components/quiz/QuestionFront.tsx`, `components/community/SocialShare.tsx`
  - **Scope:** S (3 files)

#### 🛡️ Checkpoint 2: Final Verification & Test Suite
- [ ] Chạy toàn bộ test suite: `npx vitest run`
- [ ] Kiểm tra type check: `npm run type-check`
- [ ] Kiểm tra linter: `npm run lint`

---

## Risks & Mitigations
| Rủi ro | Mức độ | Biện pháp giảm thiểu |
|:---|:---|:---|
| Màu cam tươi (`#FF6B00`) khi làm nền cho chữ trắng có thể sát ngưỡng tương phản 3.5:1 | Trung bình | Dùng chữ đen hoặc chữ trắng đậm với nền `#E05300` / `#D44800` để đảm bảo luôn vượt 4.5:1 cho text nhỏ. |
| Một số icon cũ hoặc asset ảnh bị lệch màu xanh neon | Thấp | Kiểm tra các icon SVG và thay thế màu stroke/fill bằng `currentColor` hoặc token `text-vivid-orange`. |
| Hiệu ứng animation làm chậm thiết bị yếu | Thấp | Sử dụng CSS GPU-accelerated transforms (`translate3d`, `opacity`) và tôn trọng `prefers-reduced-motion`. |
