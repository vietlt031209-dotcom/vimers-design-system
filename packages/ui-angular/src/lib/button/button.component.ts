import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

export type VmButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type VmButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'vm-button',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      [class]="classes"
    >
      @if (loading) {
        <span class="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></span>
      }
      <ng-content></ng-content>
    </button>
  `,
})
export class VmButtonComponent {
  @Input() variant: VmButtonVariant = 'primary';
  @Input() size: VmButtonSize = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() loading = false;
  @Input() block = false;

  get classes(): string {
    const base = [
      'inline-flex items-center justify-center gap-sm',
      'font-medium tracking-tight',
      'transition-all duration-[150ms] ease-ds',
      'vm-focus-ring',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      this.block ? 'w-full' : '',
    ];

    const sizes = {
      sm: 'px-md py-xs text-sm rounded-md',
      md: 'px-lg py-sm text-sm rounded-md',
      lg: 'px-xl py-md text-base rounded-lg',
    };

    const variants = {
      primary:   'bg-ocean-500 text-white hover:bg-ocean-600 active:bg-ocean-700 shadow-ds-sm hover:shadow-ds-md',
      secondary: 'bg-white text-ocean-700 border border-mist-200 hover:border-ocean-400 hover:text-ocean-600',
      ghost:     'text-mist-700 hover:bg-mist-100 hover:text-mist-900',
      danger:    'bg-danger-500 text-white hover:bg-danger-600 shadow-ds-sm',
    };

    return [...base, sizes[this.size], variants[this.variant]].join(' ');
  }
}
