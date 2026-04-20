# @vimers/ui-angular

Angular standalone components cho Vimers ecosystem.

## Install

```bash
pnpm add @vimers/ui-angular @vimers/design-tokens
```

## Usage

```typescript
import { Component } from '@angular/core';
import { VmButtonComponent, VmCardComponent } from '@vimers/ui-angular';

@Component({
  standalone: true,
  imports: [VmButtonComponent, VmCardComponent],
  template: `
    <vm-card title="Shipment" subtitle="Active">
      <vm-button variant="primary">Track</vm-button>
    </vm-card>
  `,
})
export class MyPageComponent {}
```

## Components

| Component | Status |
|---|---|
| `VmButtonComponent` | ✅ Stable |
| `VmInputComponent` | ✅ Stable |
| `VmCardComponent` | ✅ Stable |
| `VmBadgeComponent` | ✅ Stable |
| `VmTableComponent` | ✅ Stable |
| `VmStatComponent` | ✅ Stable |
| `VmModalComponent` | 🔜 On-demand |
| `VmToastService` | 🔜 On-demand |

Component mới chỉ được add khi có use case thật từ ≥2 products.

## Contributing

Xem `CONTRIBUTING.md` ở root repo.
