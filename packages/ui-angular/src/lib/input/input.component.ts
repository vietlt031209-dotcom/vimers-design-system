import { Component, Input, forwardRef, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'vm-input',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => VmInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="flex flex-col gap-xs">
      @if (label) {
        <label class="text-sm font-medium text-mist-700">
          {{ label }}
          @if (required) { <span class="text-danger-500">*</span> }
        </label>
      }
      <div class="relative">
        @if (prefixIcon) {
          <div class="absolute left-3 top-1/2 -translate-y-1/2 text-mist-400 pointer-events-none">
            <ng-content select="[slot=prefix]"></ng-content>
          </div>
        }
        <input
          [type]="type"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [value]="value"
          (input)="onInput($event)"
          (blur)="onTouched()"
          [class]="inputClasses"
        />
      </div>
      @if (hint && !error) {
        <span class="text-xs text-mist-500">{{ hint }}</span>
      }
      @if (error) {
        <span class="text-xs text-danger-600 flex items-center gap-xs">
          <span class="w-1 h-1 rounded-full bg-danger-500"></span>
          {{ error }}
        </span>
      }
    </div>
  `,
})
export class VmInputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' = 'text';
  @Input() hint = '';
  @Input() error = '';
  @Input() required = false;
  @Input() prefixIcon = false;

  value = '';
  disabled = false;

  onChange: (v: string) => void = () => {};
  onTouched: () => void = () => {};

  get inputClasses(): string {
    const base = 'w-full px-md py-sm text-sm bg-white border rounded-md transition-all duration-[150ms] vm-focus-ring disabled:bg-mist-50 disabled:text-mist-400';
    const state = this.error
      ? 'border-danger-500 focus:border-danger-500'
      : 'border-mist-200 hover:border-mist-300 focus:border-ocean-400';
    const padding = this.prefixIcon ? 'pl-10' : '';
    return `${base} ${state} ${padding}`;
  }

  onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
    this.onChange(this.value);
  }

  writeValue(v: string) { this.value = v ?? ''; }
  registerOnChange(fn: (v: string) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(d: boolean) { this.disabled = d; }
}
