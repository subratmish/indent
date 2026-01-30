import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            @for (col of columns; track col.key) {
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {{ col.label }}
              </th>
            }
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          @for (row of data; track row) {
            <tr>
              @for (col of columns; track col.key) {
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {{ row[col.key] }}
                </td>
              }
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: []
})
export class DataGridComponent {
  @Input() columns: { key: string; label: string }[] = [];
  @Input() data: any[] = [];
}
