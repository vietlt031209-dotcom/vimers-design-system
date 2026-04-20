# Migration Playbook

> Hướng dẫn từng bước để apply Vimers DS vào project Vex có sẵn. Dành cho team CXM, Portal, Loyalty.

---

## 🎯 Mục tiêu migration

**Phase 1 (tuần 1-2):** Apply `@vimers/vex-theme` → toàn bộ app đổi sang tone Vimers
**Phase 2 (on-demand):** Dùng `@vimers/ui-angular` cho feature mới
**Phase 3 (optional, lâu dài):** Refactor components cũ sang DS khi có cơ hội

**KHÔNG phải mục tiêu:** Refactor toàn bộ app trong 1 sprint.

---

## Phase 1: Theme override (5 phút setup + 2-3 ngày QA)

### Bước 1: Install packages

```bash
# Trong thư mục project CXM/Portal/Loyalty
pnpm add @vimers/vex-theme @vimers/design-tokens
```

Nếu dùng npm:
```bash
npm install @vimers/vex-theme @vimers/design-tokens
```

### Bước 2: Config `.npmrc` để access GitHub Packages

Tạo `.npmrc` ở root project:

```
@vimers:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Lấy GitHub Personal Access Token với scope `read:packages`, export:

```bash
export GITHUB_TOKEN=ghp_xxxxxxxxxxxx
```

### Bước 3: Import trong `src/styles.scss`

Tìm `src/styles.scss` (hoặc file SCSS global của Vex project), thêm ngay **đầu file**:

```scss
// ═══════════════ VIMERS DESIGN SYSTEM ═══════════════
@use '@vimers/vex-theme' as vimers;
@include vimers.apply();
// ════════════════════════════════════════════════════

// ... các style khác của project giữ nguyên
```

### Bước 4: (Optional) Preload fonts trong `src/index.html`

Để tối ưu performance:

```html
<head>
  <!-- ... -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
```

### Bước 5: Restart dev server

```bash
ng serve
```

### Bước 6: QA visual

**Expect thấy:**
- Primary buttons đổi từ Vex blue mặc định → Ocean `#2e8fb0`
- Headings (h1, h2, h3) đổi sang Fraunces serif
- Body text đổi sang Inter
- Cards có radius 12px, shadow mềm hơn
- Form field focus ring màu Ocean nhạt
- Sidenav active item có border-left xanh Vimers

**Nếu có chỗ chưa đổi:**
- Component đó có thể dùng hardcoded color trong SCSS của app
- Tìm trong project: `grep -rn "#[0-9a-fA-F]\{3,6\}" src/`
- Thay hardcoded hex bằng token: `var(--vm-ocean-500)` hoặc `$vm-ocean-500`

### Bước 7: Merge PR, deploy staging, QA lại trên staging

**QA checklist cho 100 screens:**

Không cần xem tất cả. Test 10-15 screens đại diện:

- [ ] Login / Register
- [ ] Dashboard chính
- [ ] List page với table
- [ ] Detail page với form
- [ ] Modal / Dialog
- [ ] Settings page
- [ ] Error state
- [ ] Empty state
- [ ] Charts (nếu có ApexCharts, theme có thể cần override riêng)

---

## Phase 2: Dùng components mới (on-demand)

Khi có feature mới, team dùng `@vimers/ui-angular` thay vì tự build:

```bash
pnpm add @vimers/ui-angular
```

```typescript
import { Component } from '@angular/core';
import { VmButtonComponent, VmCardComponent, VmStatComponent } from '@vimers/ui-angular';

@Component({
  selector: 'app-shipment-overview',
  standalone: true,
  imports: [VmButtonComponent, VmCardComponent, VmStatComponent],
  template: `
    <div class="grid grid-cols-4 gap-4">
      <vm-stat label="Active" [value]="stats.active" [trend]="stats.trend"></vm-stat>
      <!-- ... -->
    </div>
  `,
})
export class ShipmentOverviewComponent {}
```

**Không cần thay components Vex cũ.** Chỉ dùng cho code mới.

---

## Phase 3: Refactor dần (optional)

Khi có thời gian free (giữa sprints, trước release lớn), refactor từng component một:

**Ưu tiên thứ tự:**
1. Components ít phụ thuộc: Button, Badge → dễ thay
2. Components isolated: Empty state, Stat card
3. Components phức tạp: Form, Table → cuối cùng

**Quy tắc:** 1 PR = 1 component type migration, tránh big-bang refactor.

---

## ⚠️ Troubleshooting

### Build lỗi `Can't find module '@angular/material'`
Project chưa install Material. Vex projects mặc định có, nhưng nếu custom:
```bash
pnpm add @angular/material @angular/cdk
```

### Fonts không load
Check network tab — nếu Google Fonts bị block (corporate proxy), host fonts local:
```bash
# Download fonts, put in src/assets/fonts/
# Update _typography.scss: @font-face thay vì @import url
```

### ApexCharts màu không đổi
ApexCharts có theme riêng. Override programmatically:

```typescript
import { tokens } from '@vimers/design-tokens';

this.chartOptions = {
  colors: [tokens.colors.ocean[500], tokens.colors.signal[500]],
  // ...
};
```

### Vex dark mode không work
Vex có dark mode switch. Package đã support qua `.dark` class. Verify:
```typescript
document.documentElement.classList.toggle('dark');
```

### Component X trong app mình còn dùng màu cũ
Grep hardcoded:
```bash
grep -rn "color.*#[0-9a-fA-F]" src/app/
```
Thay bằng token hoặc CSS var.

---

## 📞 Support

- Channel: `#vimers-design-system`
- Gặp bug: mở issue trên repo DS
- Urgent: DM DS owner
