import { Component, Input, ChangeDetectionStrategy, TemplateRef, ContentChild } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface VmColumn<T = any> {
  key: string;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
}

@Component({
  selector: 'vm-table',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="bg-white border border-mist-200 rounded-lg overflow-hidden shadow-ds-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead class="bg-mist-50 border-b border-mist-200">
            <tr>
              @for (col of columns; track col.key) {
                <th
                  [style.width]="col.width"
                  [class]="'px-lg py-md text-xs font-medium uppercase tracking-wider text-mist-600 ' + alignClass(col.align)"
                >
                  <span class="inline-flex items-center gap-xs">
                    {{ col.label }}
                    @if (col.sortable) {
                      <svg class="w-3 h-3 text-mist-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M5 8l5-5 5 5H5zm0 4l5 5 5-5H5z"/>
                      </svg>
                    }
                  </span>
                </th>
              }
            </tr>
          </thead>
          <tbody class="divide-y divide-mist-100">
            @for (row of data; track $index) {
              <tr class="hover:bg-ocean-50/40 transition-colors duration-[150ms] cursor-pointer">
                @for (col of columns; track col.key) {
                  <td [class]="'px-lg py-md text-mist-800 ' + alignClass(col.align)">
                    {{ row[col.key] }}
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td [attr.colspan]="columns.length" class="px-lg py-4xl text-center text-mist-400">
                  <div class="font-display italic">No data available</div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class VmTableComponent {
  @Input() columns: VmColumn[] = [];
  @Input() data: any[] = [];

  alignClass(align?: string): string {
    return align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';
  }
}
