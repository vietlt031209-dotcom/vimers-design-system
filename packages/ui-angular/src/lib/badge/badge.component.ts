import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

export type VmBadgeVariant = 'ocean' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'signal';

@Component({
  selector: 'vm-badge',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span [class]="classes">
      @if (dot) {
        <span [class]="'w-1.5 h-1.5 rounded-full ' + dotColor + (pulse ? ' animate-pulse-dot' : '')"></span>
      }
      <ng-content></ng-content>
    </span>
  `,
})
export class VmBadgeComponent {
  @Input() variant: VmBadgeVariant = 'neutral';
  @Input() dot = false;
  @Input() pulse = false;
  @Input() size: 'sm' | 'md' = 'md';

  get classes(): string {
    const base = 'inline-flex items-center gap-xs font-medium rounded-full border';
    const sizes = { sm: 'text-[11px] px-2 py-0.5', md: 'text-xs px-2.5 py-1' };
    const variants = {
      ocean:   'bg-ocean-50 text-ocean-700 border-ocean-100',
      success: 'bg-success-50 text-success-700 border-success-500/20',
      warning: 'bg-warning-50 text-warning-700 border-warning-500/20',
      danger:  'bg-danger-50 text-danger-700 border-danger-500/20',
      info:    'bg-info-50 text-info-700 border-info-500/20',
      neutral: 'bg-mist-100 text-mist-700 border-mist-200',
      signal:  'bg-signal-50 text-signal-600 border-signal-400/20',
    };
    return `${base} ${sizes[this.size]} ${variants[this.variant]}`;
  }

  get dotColor(): string {
    const colors = {
      ocean: 'bg-ocean-500', success: 'bg-success-500', warning: 'bg-warning-500',
      danger: 'bg-danger-500', info: 'bg-info-500', neutral: 'bg-mist-400', signal: 'bg-signal-500',
    };
    return colors[this.variant];
  }
}
