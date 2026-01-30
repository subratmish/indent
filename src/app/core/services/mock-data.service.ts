import { Injectable, signal, computed } from '@angular/core';

export interface DashboardWidget {
  title: string;
  value: string | number;
  status: 'critical' | 'warning' | 'normal';
}

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  // Signals for state
  private _dpExpiry = signal<DashboardWidget>({ title: 'DP Expiry', value: '12 Days', status: 'warning' });
  private _reqRequests = signal<DashboardWidget>({ title: 'Requisition Requests', value: 5, status: 'normal' });
  private _pendingOrders = signal<DashboardWidget>({ title: 'Pending Orders', value: 2, status: 'critical' });
  private _lowStockItems = signal<DashboardWidget>({ title: 'Low Stock Items', value: 15, status: 'critical' });

  // Expose read-only signals
  dpExpiry = this._dpExpiry.asReadonly();
  reqRequests = this._reqRequests.asReadonly();
  pendingOrders = this._pendingOrders.asReadonly();
  lowStockItems = this._lowStockItems.asReadonly();

  // Computed signal example
  totalAlerts = computed(() => {
    let count = 0;
    if (this.dpExpiry().status !== 'normal') count++;
    if (this.reqRequests().status !== 'normal') count++;
    if (this.pendingOrders().status !== 'normal') count++;
    if (this.lowStockItems().status !== 'normal') count++;
    return count;
  });

  constructor() { }
}
