/**
 * @vimers/ui-angular — Public API
 *
 * Angular standalone components for Vimers ecosystem.
 *
 * ROADMAP — thứ tự implement theo nhu cầu từ DMS:
 *  Week 3 (foundation):
 *   ✓ VmButtonComponent     (from earlier work)
 *   ✓ VmInputComponent      (from earlier work)
 *   ✓ VmCardComponent       (from earlier work)
 *   ✓ VmBadgeComponent      (from earlier work)
 *   ✓ VmTableComponent      (from earlier work)
 *   ✓ VmStatComponent       (from earlier work)
 *
 *  On-demand (khi DMS yêu cầu):
 *   □ VmModalComponent
 *   □ VmToastService
 *   □ VmTabsComponent
 *   □ VmDropdownComponent
 *   □ VmAvatarComponent
 *   □ VmBreadcrumbComponent
 *   □ VmEmptyStateComponent
 *
 *  Nguyên tắc: KHÔNG build components trước khi có use case thật.
 *              Ship 6 → dùng → phát hiện thiếu → ship thêm.
 */

// Components (copy từ /home/claude/vimers-ds/src/lib/components/ vào đây)
export * from './lib/button/button.component';
export * from './lib/input/input.component';
export * from './lib/card/card.component';
export * from './lib/badge/badge.component';
export * from './lib/table/table.component';
export * from './lib/stat/stat.component';

// Tokens re-export cho convenience
export { tokens as vimersTokens } from '@vimers/design-tokens';
