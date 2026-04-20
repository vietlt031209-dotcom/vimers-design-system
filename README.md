# Vimers Design System

> Một ngôn ngữ thiết kế chung cho toàn bộ hệ sinh thái Vimers — cộng đồng xe tải Việt Nam.

**Monorepo** cho design tokens, Vex theme override, và Angular component library. Phục vụ **CXM, Portal, Loyalty, DMS** (ERP Odoo đứng riêng).

---

## 📦 Packages

| Package | Mô tả | Version |
|---|---|---|
| [`@vimers/design-tokens`](./packages/tokens) | Single source of truth: colors, typography, spacing, shadows | `0.1.0` |
| [`@vimers/vex-theme`](./packages/vex-theme) | Drop-in Vex Angular template override (áp dụng 1 phút) | `0.1.0` |
| [`@vimers/ui-angular`](./packages/ui-angular) | Angular standalone components | `0.1.0` |

---

## 🚀 Quick start

### Cho maintainer (bạn, DS owner)

```bash
# Clone
git clone git@github.com:vimers/vimers-design-system.git
cd vimers-design-system

# Install
pnpm install

# Build all packages
pnpm build

# Dev: watch tokens
pnpm --filter @vimers/design-tokens run watch

# Storybook
pnpm storybook
```

### Cho consumer (team CXM / Portal / Loyalty / DMS)

**Scenario 1 — Chỉ đổi brand color (nhanh nhất, 5 phút):**

```bash
pnpm add @vimers/vex-theme @vimers/design-tokens
```

```scss
// src/styles.scss
@use '@vimers/vex-theme' as vimers;
@include vimers.apply();
```

Xong. Build lại, toàn bộ UI đã mang brand Vimers.

**Scenario 2 — Dùng components mới (cho DMS):**

```bash
pnpm add @vimers/ui-angular
```

```typescript
import { VmButtonComponent, VmCardComponent } from '@vimers/ui-angular';

@Component({
  standalone: true,
  imports: [VmButtonComponent, VmCardComponent],
  // ...
})
```

---

## 🗺️ Strategy

Vimers ecosystem gồm 4+ products. DS không ép buộc mọi thứ cùng lúc — follow **incremental approach**:

```
Giai đoạn 1 (tuần 1-4) — Foundation
  ✓ Setup monorepo, publish tokens + vex-theme
  ✓ Apply @vimers/vex-theme vào 1 app pilot (Loyalty?)
  ✓ Governance + Contribution guide

Giai đoạn 2 (tháng 2-4) — DMS pilot
  ✓ DMS dùng DS từ ngày đầu
  ✓ Components mới sinh ra từ nhu cầu thật của DMS
  ✓ Ship @vimers/ui-angular 1.0 sau khi DMS beta

Giai đoạn 3 (tháng 5+) — Backport
  ✓ Loyalty migrate hybrid (tokens only)
  ✓ Portal migrate hybrid
  ✓ CXM migrate cuối
```

Xem chi tiết trong [`docs/STRATEGY.md`](./docs/STRATEGY.md).

---

## 🏛️ Governance

- **Owner:** [Tên của bạn] — single point of contact
- **Contribution:** đọc [`CONTRIBUTING.md`](./CONTRIBUTING.md) trước khi PR
- **Versioning:** semver qua [Changesets](https://github.com/changesets/changesets)
- **Review:** mọi PR cần 1 approval từ owner

---

## 🧭 Nguyên tắc thiết kế

1. **Build khi cần, không build vì có thể.** Component chỉ lên DS khi có ≥2 products muốn dùng.
2. **Tokens là luật.** Màu/spacing/font hardcode trong app = PR bị reject.
3. **Backward compatible trong minor version.** Breaking = major bump + migration guide.
4. **Documented or doesn't exist.** Component không có README/Storybook = không được release.
5. **Say no is a feature.** Use case quá riêng → giải thích lý do, gợi ý pattern thay thế.

---

## 📞 Support

- **Slack:** `#vimers-design-system` (tạo channel nội bộ)
- **Issue:** GitHub issues với label tương ứng
- **Urgent:** DM owner

---

*Designed with intention · For Vietnamese truck community · 2026*
