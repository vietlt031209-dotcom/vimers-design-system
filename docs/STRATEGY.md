# Vimers DS Strategy

> Chiến lược triển khai Design System cho Vimers ecosystem. Đây là tài liệu sống, cập nhật khi context thay đổi.

---

## 🎯 Mục tiêu

**Trong 6 tháng tới, đạt được:**

1. DMS launch với 100% UI theo Vimers DS (reference implementation)
2. Loyalty, Portal, CXM dùng ≥1 artifact từ DS (tokens, vex-theme, hoặc components)
3. DS có process rõ ràng, không phụ thuộc 1 người
4. Giảm thời gian design/build UI mới xuống 30% so với before-DS

**Những điều không phải mục tiêu:**

- ❌ Thay thế toàn bộ Vex trong 6 tháng
- ❌ ERP Odoo cũng dùng DS (ngôn ngữ framework khác)
- ❌ Parity 100% giữa các apps (Loyalty có thể phá rule để warm hơn)

---

## 🏗️ Kiến trúc

```
┌─────────────────────────────────────────────────────┐
│           @vimers/design-tokens (npm)                │
│        colors · typography · spacing · motion        │
└─────────────────────────────────────────────────────┘
           ↑                                  ↑
           │                                  │
┌──────────┴──────────┐            ┌─────────┴─────────┐
│ @vimers/vex-theme   │            │ @vimers/ui-angular│
│ (SCSS drop-in       │            │ (Angular library) │
│  cho Vex projects)  │            │                   │
└──────────┬──────────┘            └─────────┬─────────┘
           │                                  │
           ↓                                  ↓
┌─────────────────────────────────────────────────────┐
│       CXM · Portal · Loyalty · DMS (Angular)         │
│              (Vex template base)                     │
└─────────────────────────────────────────────────────┘
```

**Tại sao tách 3 packages:**

- `design-tokens` độc lập → Figma, Odoo, mobile app tương lai đều dùng được
- `vex-theme` thuần SCSS → áp dụng vào project đang chạy không cần refactor
- `ui-angular` riêng → team nào không dùng Vex vẫn import được components

---

## 📅 Roadmap chi tiết

### Giai đoạn 1: Foundation (Tuần 1-4)

**Deliverables:**
- [x] Monorepo structure + pnpm workspaces
- [x] `@vimers/design-tokens` v0.1.0 publish GitHub Packages
- [x] `@vimers/vex-theme` v0.1.0 publish
- [ ] Apply vex-theme vào **1 app pilot** (recommend: Loyalty — ít screen nhất)
- [ ] CI/CD: auto build + publish on tag
- [ ] Storybook cơ bản với tokens preview
- [ ] Governance docs (Contributing, Code of Conduct)

**Success criteria:** 1 team khác (không phải DS owner) đã install được `@vimers/vex-theme` và chạy thành công.

### Giai đoạn 2: DMS Pilot (Tháng 2-4)

**Deliverables:**
- [ ] DMS team onboarded: hiểu DS, biết cách contribute
- [ ] `@vimers/ui-angular` v1.0 với ≥12 components (từ 6 hiện tại + 6 mới từ nhu cầu DMS)
- [ ] Storybook đầy đủ từng component
- [ ] Visual regression test (Chromatic hoặc Percy)
- [ ] Migration playbook cho các apps khác

**Success criteria:** DMS beta launch, UI được đánh giá tốt bởi user test.

### Giai đoạn 3: Ecosystem Rollout (Tháng 5+)

**Thứ tự migrate:**

| App | Priority | Lý do | Timeline |
|---|---|---|---|
| Loyalty | High | User-facing, branding quan trọng nhất | Tháng 5 |
| Portal | Medium | User-facing nhưng B2B, user đã quen | Tháng 6-7 |
| CXM | Low | Internal tool, chấp nhận được sự trễ | Tháng 8+ |

Mỗi app migrate theo **Hybrid Strategy** (chỉ tokens + vex-theme, không refactor components cũ).

---

## 🚫 Anti-patterns phải tránh

### 1. "Design System tự mình làm hết"
❌ DS owner build component thay cho các team product
✅ DS owner review PR từ team product, merge khi đạt chuẩn

### 2. "Perfect trước khi release"
❌ Chờ có 30 components mới release v1.0
✅ Release v0.1 với 6 components, iterate dựa trên feedback

### 3. "Copy từ Material UI / Ant Design"
❌ Vimers Button = clone Material Button
✅ Vimers Button có opinion riêng: radius, typography, focus ring đặc trưng Vimers

### 4. "Support mọi use case"
❌ CXM xin table có 8 features đặc biệt → add hết vào `VmTableComponent`
✅ Refuse. CXM tự wrap component trong app của họ. Chỉ lên DS khi ≥2 app cần.

### 5. "Silent breaking change"
❌ Đổi default color ocean-500 từ `#2e8fb0` sang `#1f5e7a` trong minor version
✅ Major bump + CHANGELOG + migration guide

---

## 💰 Cost & ROI

**Effort dự kiến của DS owner (part-time, 30-40% capacity):**

| Giai đoạn | Tuần | Ngày/tuần | Tổng ngày |
|---|---|---|---|
| Foundation | 4 | 3 | 12 |
| DMS pilot | 12 | 2 | 24 |
| Rollout | 12+ | 1-2 | 12+ |
| **Total 6 tháng** | | | **~50 ngày** |

**ROI kỳ vọng:**

- Tiết kiệm 30% dev time cho UI mới (mỗi app ~2-3 dev-month/năm)
- Giảm 50% bug UI khi cross-team (màu/spacing không nhất quán)
- Onboarding dev mới nhanh hơn (có DS để học, không phải đoán)
- Brand recognition: user nhận ra "app Vimers" dù đang dùng product nào

---

## 🔄 Review & Iteration

Tài liệu này review mỗi quý. Context Vimers thay đổi nhanh (thêm product, restructure team...) → strategy phải adapt.

**Lần review tiếp theo:** [Điền date sau 3 tháng]

---

## 📖 References

- [Brad Frost — Design Systems](https://bradfrost.com/blog/post/a-global-design-system/)
- [Shopify Polaris — Governance](https://polaris.shopify.com/contributing/what-goes-in-polaris)
- [Atlassian Design System — Contribution model](https://atlassian.design/foundations/content-principles)
