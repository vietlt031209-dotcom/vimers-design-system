# @vimers/design-tokens

Single source of truth cho Vimers Design System. Export ra nhiều format để các product khác nhau tiêu thụ được.

## Install

```bash
pnpm add @vimers/design-tokens
```

## Usage

### TypeScript / JavaScript

```ts
import { tokens } from '@vimers/design-tokens';

console.log(tokens.colors.ocean[500]); // '#2e8fb0'
```

### SCSS

```scss
@import '@vimers/design-tokens/scss';

.my-button {
  background: $vm-ocean-500;
  padding: $vm-space-md;
  border-radius: $vm-radius-md;
}
```

### CSS Variables

```css
@import '@vimers/design-tokens/css';

.my-button {
  background: var(--vm-ocean-500);
  padding: var(--vm-space-md);
}
```

### Tailwind Preset

```js
// tailwind.config.js
module.exports = {
  presets: [require('@vimers/design-tokens/tailwind')],
  content: ['./src/**/*.{html,ts}'],
};
```

### JSON (cho Figma, design tools)

```ts
import tokens from '@vimers/design-tokens/json';
```

## Tokens available

- **Colors**: `ocean`, `mist`, `signal`, `spirit`, `success`, `warning`, `danger`, `info`
- **Typography**: `fontFamily`, `fontSize`, `fontWeight`, `lineHeight`
- **Spacing**: `xs` → `4xl`
- **Radius**: `none`, `sm`, `md`, `lg`, `xl`, `full`
- **Shadow**: `sm`, `md`, `lg`, `xl`, `ring`
- **Motion**: duration + easing
- **Z-index**: dropdown, modal, popover, tooltip, toast

## Versioning

Semver nghiêm túc. Breaking change = major bump + migration guide.
