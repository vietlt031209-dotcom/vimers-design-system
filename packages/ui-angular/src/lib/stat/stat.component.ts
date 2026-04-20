import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'vm-stat',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative bg-white border border-mist-200 rounded-lg p-lg shadow-ds-sm hover:shadow-ds-md transition-all duration-[250ms] overflow-hidden group">
      <div class="absolute top-0 right-0 w-24 h-24 bg-ocean-100/40 rounded-full blur-2xl group-hover:bg-ocean-200/40 transition-colors"></div>
      <div class="relative">
        <div class="flex items-center justify-between mb-sm">
          <div class="text-xs font-medium uppercase tracking-wider text-mist-500">{{ label }}</div>
          @if (icon) {
            <div class="w-8 h-8 rounded-md bg-ocean-50 text-ocean-600 flex items-center justify-center">
              <ng-content select="[slot=icon]"></ng-content>
            </div>
          }
        </div>
        <div class="flex items-baseline gap-sm">
          <span class="font-display text-3xl font-medium text-mist-900 leading-none">{{ value }}</span>
          @if (unit) { <span class="text-sm text-mist-400">{{ unit }}</span> }
        </div>
        @if (trend !== undefined) {
          <div class="mt-sm flex items-center gap-xs text-xs">
            <span [class]="trend >= 0 ? 'text-success-600' : 'text-danger-600'" class="font-medium inline-flex items-center gap-0.5">
              @if (trend >= 0) {
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/></svg>
              } @else {
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 13l-5 5m0 0l-5-5m5 5V6"/></svg>
              }
              {{ trend >= 0 ? '+' : '' }}{{ trend }}%
            </span>
            @if (trendLabel) { <span class="text-mist-400">{{ trendLabel }}</span> }
          </div>
        }
      </div>
    </div>
  `,
})
export class VmStatComponent {
  @Input() label = '';
  @Input() value: string | number = '';
  @Input() unit = '';
  @Input() trend?: number;
  @Input() trendLabel = 'vs last period';
  @Input() icon = false;
}
