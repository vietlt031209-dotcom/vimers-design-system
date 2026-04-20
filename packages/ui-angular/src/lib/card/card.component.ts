import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'vm-card',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="containerClasses">
      @if (title || subtitle) {
        <div class="flex items-start justify-between p-lg border-b border-mist-100">
          <div>
            @if (subtitle) { <div class="text-xs uppercase tracking-[0.1em] text-ocean-600 font-medium mb-xs">{{ subtitle }}</div> }
            @if (title) { <h3 class="text-lg font-display font-medium text-mist-900 leading-tight">{{ title }}</h3> }
          </div>
          <ng-content select="[slot=action]"></ng-content>
        </div>
      }
      <div [class]="padded ? 'p-lg' : ''">
        <ng-content></ng-content>
      </div>
    </div>
  `,
})
export class VmCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() padded = true;
  @Input() variant: 'default' | 'elevated' | 'outlined' | 'accent' = 'default';

  get containerClasses(): string {
    const base = 'bg-white rounded-lg overflow-hidden transition-shadow duration-[250ms]';
    const variants = {
      default:  'border border-mist-200 shadow-ds-sm hover:shadow-ds-md',
      elevated: 'shadow-ds-lg hover:shadow-ds-xl',
      outlined: 'border border-mist-200',
      accent:   'border border-ocean-200 bg-ocean-50/30 shadow-ds-sm',
    };
    return `${base} ${variants[this.variant]}`;
  }
}
