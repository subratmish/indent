import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService, DashboardWidget } from '../../core/services/mock-data.service';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  template: `
    <div class="dashboard-container" style="padding: 20px;">
      <h1 style="font-size: 1.5rem; font-weight: bold; margin-bottom: 1.5rem;">Dashboard</h1>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
        <!-- Widgets -->
        @for (widget of widgets; track widget.title) {
          <div style="padding: 1rem; background: white; border-radius: 0.5rem; box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1); border-left: 4px solid;"
               [ngClass]="{
                 'border-critical': widget.status === 'critical',
                 'border-warning': widget.status === 'warning',
                 'border-normal': widget.status === 'normal'
               }">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <h3 style="color: #6b7280; font-size: 0.875rem; font-weight: 500;">{{ widget.title }}</h3>
              <app-status-badge [status]="widget.status"></app-status-badge>
            </div>
            <div style="font-size: 1.875rem; font-weight: bold;">{{ widget.value }}</div>
          </div>
        }
      </div>

      <!-- Example usage of new control flow with conditional -->
      <div style="background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 1px 3px 0 rgba(0,0,0,0.1);">
        <h2 style="font-size: 1.25rem; font-weight: bold; margin-bottom: 1rem;">System Status</h2>
        @if (mockDataService.totalAlerts() > 0) {
           <div style="padding: 1rem; background-color: #fef2f2; color: #b91c1c; border-radius: 0.25rem; margin-bottom: 1rem;">
             Warning: You have {{ mockDataService.totalAlerts() }} active alerts that require attention.
           </div>
        } @else {
           <div style="padding: 1rem; background-color: #f0fdf4; color: #15803d; border-radius: 0.25rem; margin-bottom: 1rem;">
             All systems operational.
           </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .border-critical { border-left-color: #ef4444 !important; }
    .border-warning { border-left-color: #f59e0b !important; }
    .border-normal { border-left-color: #22c55e !important; }
  `]
})
export class DashboardComponent {
  mockDataService = inject(MockDataService);

  get widgets(): DashboardWidget[] {
    return [
      this.mockDataService.dpExpiry(),
      this.mockDataService.reqRequests(),
      this.mockDataService.pendingOrders(),
      this.mockDataService.lowStockItems()
    ];
  }
}
