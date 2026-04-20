# @vimers/vex-theme

**Drop-in Vimers brand theme cho các project dùng Vex Angular template.**

Một file SCSS duy nhất, zero refactor, biến toàn bộ tone Vex mặc định thành Vimers Ocean identity. Dùng cho **CXM, Portal, Loyalty, DMS**.

## Install

```bash
pnpm add @vimers/vex-theme @vimers/design-tokens
```

## Usage (áp dụng 1 phút)

### Bước 1: Import trong `src/styles.scss` của project

```scss
// styles.scss của bạn
@use '@vimers/vex-theme' as vimers;

@include vimers.apply();

// ...rest of your styles
```

### Bước 2: (Optional) Dùng Vimers Vex config

Trong `src/app/app.config.ts`:

```typescript
import { vimersVexConfig } from '@vimers/vex-theme/vex-config';
import { provideVex } from '@vex/config/vex.provider'; // đường dẫn từ Vex

export const appConfig: ApplicationConfig = {
  providers: [
    provideVex({ config: vimersVexConfig }),
    // ...other providers
  ],
};
```

### Bước 3: Restart dev server

```bash
ng serve
```

**Xong.** Toàn bộ app giờ theo brand Vimers — Ocean primary, Fraunces/Inter typography, card radius chuẩn, form fields focus ring đúng tone.

## Nó làm gì

| Layer | Override |
|---|---|
| **Palette** | Material `$primary` → Ocean, `$accent` → Signal cam, `$warn` → Danger |
| **Typography** | Headings → Fraunces serif, body → Inter, code → JetBrains Mono |
| **Components** | Buttons radius 8px, cards radius 12px, form field focus ring Ocean, sidenav active state Vimers |
| **Vex CSS vars** | `--vex-color-primary`, `--vex-background-*` override sang Vimers |
| **Scrollbar** | Mist tones thay vì gray mặc định |

## Nó KHÔNG làm gì

- Không thay đổi HTML của bạn
- Không thay đổi component logic
- Không break Vex features (sidenav collapse, toolbar, etc.)
- Không force dark mode (opt-in qua `.dark` class)

## Per-app customization

Các app trong Vimers ecosystem có thể dùng accent khác nhau:

```scss
// Loyalty app → accent signal cam mạnh hơn
@use '@vimers/vex-theme' as vimers;
@use '@vimers/vex-theme/palette' as palette;

@include vimers.apply();

:root {
  --vex-color-accent: #{palette.$vimers-signal[500]};
}
```

## Files được generate

```
@vimers/vex-theme/
├── index.scss              ← main entry
├── src/
│   ├── _palette.scss       ← Material palettes
│   ├── _typography.scss    ← Fonts override
│   ├── _components.scss    ← Component polish
│   └── vex-config.ts       ← Vex provider config
```

## Troubleshooting

**Build báo "Can't find @angular/material":**
Đảm bảo Vex project đã có `@angular/material` (Vex native ship cái này).

**Font không load:**
Fonts được import trong `_typography.scss` qua Google Fonts. Production nên move vào `index.html` để preload:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

**Một số component Vex custom chưa đổi màu:**
Đó là các component Vex tự implement (không qua Material). Xem thêm trong `_components.scss` và thêm override cho chúng.

## Roadmap

- [ ] Dark mode preset riêng cho Loyalty app
- [ ] RTL support
- [ ] Storybook preview cho từng override
- [ ] Automated visual regression test
