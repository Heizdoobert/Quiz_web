# Spec: Quick Quiz Orange Theme Redesign & UX Optimization (1->2->3->4)

## Objective
Chuyển đổi toàn bộ ngôn ngữ thị giác và hệ thống màu sắc của dự án **Quick Quiz** sang tông màu **Cam Tươi / Cam Tím (Vivid Orange / Cyber Sunset)**, đồng thời thực thi chuỗi 4 bước theo yêu cầu:
1. **Design System Specification & Master Persistence**: Hoàn thiện và cập nhật `design-system/quick-quiz/MASTER.md` với bảng màu Cam chuẩn token, typography, spacing, và accessibility rules.
2. **Review & Chuyển đổi Theme Giao diện (UI/UX Review)**: Chuyển đổi các token màu trong `app/globals.css`, `app/tokens.css`, `packages/ui/src/styles/tokens.css`, làm đẹp các thành phần chủ đạo (`QuizCard`, `QuestionFront`, `Header`, `Sidebar`, `LeaderboardPanel`, `Modal`).
3. **Audit Accessibility & Contrast (A11y WCAG 2.1 AA)**: Rà soát và đảm bảo tỷ lệ tương phản văn bản tối thiểu 4.5:1 (normal text) và 3:1 (large text / interactive UI bounds), hỗ trợ focus indicator rõ ràng và trạng thái bàn phím.
4. **Thiết kế Hiệu ứng & Animation**: Tối ưu hiệu ứng thi đấu trivia (đếm ngược timer, lật/chọn đáp án, chuỗi streak combo rực rỡ, confetti ăn mừng), tôn trọng tùy chọn `prefers-reduced-motion`.

## Tech Stack
- **Framework:** Next.js 16.4.2 (App Router) & React 19.3.1
- **Styling:** Tailwind CSS v4 (@theme, CSS variables)
- **UI & Icons:** Phosphor Icons / Lucide React (`lucide-react@1.55.0`)
- **Animation:** Framer Motion (`framer-motion@14.0.0`), Canvas Confetti (`canvas-confetti@1.9.4`)
- **Design Intelligence:** Skill `ui-ux-pro-max` (Python 3.11 search CLI)
- **Testing & Quality:** Vitest 5.0.3, ESLint 9, Axe-core A11y CLI

## Commands
- **Run Unit & Component Tests:** `npx vitest run components/ tests/`
- **Lint Check:** `npm run lint`
- **Type Check:** `npm run type-check`
- **A11y Audit:** `npm run check:a11y`
- **Dev Server:** `npm run dev`

## Project Structure
```
design-system/quick-quiz/
├── MASTER.md                       # Master Design System với bảng màu Cam Tươi / Cam Tím
└── pages/                          # (Tùy chọn) Page-level overrides cho Admin / Quiz
app/
├── tokens.css                      # Semantic tokens gốc cho dải màu Cam
├── globals.css                     # Tailwind v4 @theme, map CSS variables và classes
components/
├── quiz/
│   ├── QuizCard.tsx                # Card thi đấu quiz, glow effect cam rực rỡ
│   ├── QuestionFront.tsx           # Lựa chọn đáp án A/B/C/D, visual feedback
│   └── AnswerBack.tsx              # Giải thích đáp án đúng/sai
├── layout/
│   ├── Header.tsx                  # Thanh điều hướng, điểm số, streak badge cam
│   └── Sidebar.tsx                 # Menu danh mục, icon highlight
├── leaderboard/
│   └── LeaderboardPanel.tsx        # Bảng xếp hạng top 1-3 vinh danh với màu cam vàng
└── ui/
    ├── Modal.tsx                   # Hộp thoại popup chuẩn A11y
    └── Toast.tsx                   # Thông báo trạng thái
packages/ui/src/styles/
└── tokens.css                      # Shared UI design tokens đồng bộ
tasks/
├── SPEC-orange-theme-redesign.md   # Tài liệu đặc tả này
├── plan.md                         # Kế hoạch triển khai theo từng lát cắt dọc
└── todo.md                         # Danh sách công việc atomic
```

## Bảng màu Cam (Color Tokens Contract)

| Token Semantic | Hex | Tailwind Utility | Mục đích sử dụng |
|:---|:---|:---|:---|
| `--color-vivid-orange` | `#FF6B00` | `bg-vivid-orange`, `text-vivid-orange` | Màu thương hiệu chủ đạo, nút bấm chính (Primary CTA), Answer Selected |
| `--color-bright-orange` | `#FFA500` | `bg-bright-orange`, `text-bright-orange` | Màu nhấn bậc 2, Streak badge, Timer countdown active |
| `--color-deep-orange` | `#D44800` | `bg-deep-orange`, `border-deep-orange` | Hover state của nút bấm chính, viền khối chiều sâu |
| `--color-light-orange-tint` | `rgba(255, 107, 0, 0.15)` | `bg-vivid-orange/15` | Nền mờ cho cards, badge nền, highlight câu hỏi |
| `--color-cyber-violet` | `#1A1B35` | `bg-cyber-violet` | Nền phụ, card surface (tạo độ tương phản sâu với sắc cam) |
| `--color-deep-space` | `#0A1128` | `bg-deep-space` | Nền chính ứng dụng (OLED Dark Mode) |
| `--color-foreground` | `#F8FAFC` | `text-slate-100` | Màu chữ chính, tương phản 12.5:1 trên nền deep-space |
| `--color-text-muted` | `#94A3B8` | `text-slate-400` | Màu chữ phụ, tương phản 5.2:1 trên nền deep-space (đạt AA) |

## Code Style
Ví dụ cấu trúc token và class Tailwind v4 trong component:
```tsx
// Quiz option button chuẩn accessibility và theme cam
<button
  type="button"
  role="radio"
  aria-checked={isSelected}
  aria-label={`Đáp án ${option.key}: ${option.text}`}
  className={cn(
    "relative flex items-center w-full p-4 rounded-2xl border transition-all duration-200 cursor-pointer font-sans",
    isSelected
      ? "bg-vivid-orange text-white border-bright-orange shadow-lg shadow-vivid-orange/30 scale-[1.01]"
      : "bg-cyber-violet/80 hover:bg-cyber-violet text-slate-100 border-cyber-border hover:border-vivid-orange/50",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bright-orange focus-visible:ring-offset-2 focus-visible:ring-offset-deep-space"
  )}
>
  <span className="font-heading font-black text-bright-orange mr-3">{option.key}</span>
  <span className="flex-1 text-left font-medium">{option.text}</span>
</button>
```

## Testing Strategy
1. **Unit & Component Testing:**
   - Kiểm tra các component `QuizCard`, `QuestionFront`, `Header`, `LeaderboardPanel` render chính xác class màu và thuộc tính accessible (`aria-checked`, `role="alert"`, `aria-label`).
   - Sử dụng lệnh `npx vitest run components/` đảm bảo không phát sinh regression.
2. **Accessibility (A11y) Verification:**
   - Kiểm tra tỷ lệ tương phản màu văn bản: Body text trên `#0A1128` và `#1A1B35` phải >= 4.5:1.
   - Trạng thái `:focus-visible` phải hiển thị rõ rệt trên tất cả các interactive controls.
   - Kiểm tra query `@media (prefers-reduced-motion: reduce)` vô hiệu hóa hiệu ứng rung/lắc không cần thiết.

## Boundaries
- **Always do:**
  - Định nghĩa màu qua CSS Variables trong `tokens.css` và `@theme` trong `globals.css` để giữ tính nhất quán.
  - Đảm bảo độ tương phản đạt chuẩn WCAG 2.1 AA trước khi hoàn thành.
  - Viết test hoặc chạy lại toàn bộ test suite trước khi commit.
  - Chia nhỏ commit theo chuẩn Conventional Commits (`feat(theme): ...`, `fix(a11y): ...`).
- **Ask first:**
  - Thay đổi cấu trúc thư mục component hoặc xóa bỏ các component hiện có.
  - Cài đặt thêm thư viện animation hoặc CSS bên thứ ba ngoài những thư viện đã có (`framer-motion`, `canvas-confetti`).
- **Never do:**
  - Hardcode trực tiếp mã màu hex vào hàng trăm file component riêng lẻ thay vì dùng Tailwind semantic token.
  - Giảm thiểu hoặc bỏ qua các bài test đang fail để đạt trạng thái green.
  - Commit trực tiếp lên nhánh `main`.

## Success Criteria
1. [ ] Toàn bộ dải màu chủ đạo chuyển từ xanh neon (`#00FFCC`) sang sắc Cam Tươi / Cam Tím (`#FF6B00`, `#FFA500`, `#D44800`) nhất quán trên toàn bộ ứng dụng.
2. [ ] File `design-system/quick-quiz/MASTER.md` được cập nhật đầy đủ các token cam, typography và quy tắc thành phần.
3. [ ] Các màn hình trọng tâm (Quiz Room / QuestionFront, Leaderboard, Header, Modals) có giao diện cam đồng bộ, hiện đại và bắt mắt.
4. [ ] 100% văn bản và nút bấm vượt qua kiểm tra độ tương phản WCAG 2.1 AA (tối thiểu 4.5:1 cho text).
5. [ ] Hiệu ứng countdown, streak combo và confetti chuyển động mượt mà và tôn trọng `prefers-reduced-motion`.
6. [ ] Toàn bộ test suite liên quan đến component và auth vượt qua thành công (`vitest run`).

## Open Questions & Clarifications
1. **Xác nhận tông màu chính:** Tông màu yêu cầu "cam ti" được diễn giải là **Cam Tươi & Cam Tím Cyber (Vivid Orange `#FF6B00` + Cyber Violet `#1A1B35` trên nền Deep Space `#0A1128`)** - phong cách năng động, thể thao trí tuệ e-sports, vừa làm nổi bật sắc cam rực rỡ vừa giữ được độ sâu huyền bí của game. Bạn có muốn điều chỉnh thêm sắc độ nào không?
2. **Phạm vi hiển thị:** Chuyển đổi sẽ áp dụng đồng nhất từ thanh Navigation Header, Quiz Interface, Leaderboard cho tới các Popup/Modals. Bạn có muốn giữ ngoại lệ cho trang nào (ví dụ Admin Dashboard) không?
