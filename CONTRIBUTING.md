# Contributing to Vimers Design System

Cám ơn bạn muốn đóng góp! Đọc hết tài liệu này trước khi mở PR.

---

## 📜 Nguyên tắc

1. **DS không phải sandbox.** Mọi đóng góp phải có use case cụ thể từ ít nhất 1 product.
2. **Tokens first.** Không hardcode màu/font/spacing. Dùng tokens hoặc đề xuất token mới.
3. **Backward compatibility is sacred.** Breaking change = cả ecosystem phải update. Tránh tối đa.
4. **Document hoặc không tồn tại.** Component không có README = không được merge.

---

## 🚀 Quy trình contribute

### Scenario 1: Đề xuất component mới

**Trước khi code, mở GitHub Issue với template `[RFC] New Component`:**

```markdown
## Component: Vm[Name]

### Use case
- Product A dùng để: [mô tả]
- Product B dùng để: [mô tả]  ← cần ≥2 products

### Tại sao không dùng Material/Vex sẵn có?
[giải thích]

### API đề xuất
\`\`\`html
<vm-xxx [prop1]="value">...</vm-xxx>
\`\`\`

### Mockup / screenshots
[hình]

### Ai sẽ implement
- [ ] Tôi sẽ làm
- [ ] Cần DS team làm
```

**DS owner sẽ response trong 3 ngày làm việc:** `approved`, `needs-discussion`, hoặc `rejected` (có lý do).

### Scenario 2: Fix bug / improve existing

- Issue first (nếu bug không rõ)
- PR thẳng nếu fix nhỏ (<50 dòng)
- Kèm screenshot before/after cho thay đổi visual

### Scenario 3: Update tokens

**CỰC KỲ THẬN TRỌNG.** Đổi token = ripple effect toàn ecosystem.

- Mở RFC issue trước
- Cần ≥2 stakeholder approval
- Phải test trên ≥2 apps trước khi merge
- Major version bump bắt buộc nếu là breaking

---

## 💻 Development setup

```bash
# Requirements: Node 18.19+, pnpm 9+
git clone git@github.com:vimers/vimers-design-system.git
cd vimers-design-system
pnpm install

# Build all
pnpm build

# Work trên package cụ thể
pnpm --filter @vimers/design-tokens run watch

# Test local với project thật
pnpm --filter @vimers/ui-angular link --global
# Rồi trong project: pnpm link --global @vimers/ui-angular
```

---

## ✅ PR Checklist

Trước khi mở PR, đảm bảo:

- [ ] Branch từ `main`, đặt tên `feat/xxx`, `fix/xxx`, hoặc `docs/xxx`
- [ ] Code pass lint: `pnpm lint`
- [ ] Tests pass: `pnpm test`
- [ ] Build success: `pnpm build`
- [ ] Đã add Changeset: `pnpm changeset`
- [ ] README/docs update nếu có thay đổi API
- [ ] Screenshot/video cho UI changes
- [ ] PR description có `Fixes #xxx` nếu link đến issue

---

## 📝 Code style

### Angular components

- **Standalone only** (no NgModule)
- **OnPush** change detection
- `vm-` prefix cho selector
- `Vm` prefix cho class name
- Inputs có default value (tránh `undefined` surprises)
- Accessibility attrs (`aria-*`) bắt buộc cho interactive components

### SCSS

- **Dùng tokens**, không hardcode
- Variables prefix `$vm-`
- Mixins prefix `vimers-`
- BEM naming cho custom classes

### TypeScript

- Strict mode always
- No `any` (dùng `unknown` nếu cần)
- Export types riêng (`export type VmButtonVariant`)

---

## 🏷️ Versioning (Changesets)

Sau khi làm xong thay đổi:

```bash
pnpm changeset
```

Chọn:
- **patch** — bug fix, không đổi API
- **minor** — thêm feature, backward compatible
- **major** — breaking change

Ghi changelog ngắn gọn, dùng được cho end user đọc.

---

## 🙅 Reasons to reject

DS owner có thể reject PR nếu:

- Use case chỉ từ 1 product (chưa đủ phổ quát)
- Duplicate với Material/Vex component (no value add)
- Copy-paste từ library khác không fit brand Vimers
- Không có docs/tests
- Breaking change không có lý do chính đáng

**Reject không phải personal. Nó bảo vệ DS khỏi entropy.**

---

## 🆘 Help

- Slack: `#vimers-design-system`
- Weekly office hours: [Điền giờ của bạn]
- DM owner cho câu hỏi nhạy cảm
