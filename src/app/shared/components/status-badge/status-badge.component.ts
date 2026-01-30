import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="statusClass">
      {{ status }}
    </span>
  `,
  styles: [`
    .badge {
      padding: 0.25rem 0.5rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    .status-critical { background-color: #fecaca; color: #991b1b; }
    .status-warning { background-color: #fde68a; color: #92400e; }
    .status-normal { background-color: #bbf7d0; color: #166534; }
    .status-default { background-color: #e5e7eb; color: #374151; }
  `]
})
export class StatusBadgeComponent {
  @Input() status: string = '';

  get statusClass() {
    switch (this.status?.toLowerCase()) {
      case 'critical': return 'status-critical';
      case 'warning': return 'status-warning';
      case 'normal': return 'status-normal';
      default: return 'status-default';
    }
  }
}
