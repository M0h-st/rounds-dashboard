import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { DashboardStore } from '../../services/dashboard.store';
import type { NavItemId } from '../../models/dashboard.models';
import { Icon } from '../../../shared/ui/icon/icon';

/** Nav ids that own a real lazy route today. */
const NAV_ROUTES: Partial<Record<NavItemId, string>> = {
  dashboard: '/',
  users: '/users',
};

@Component({
  selector: 'app-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly store = inject(DashboardStore);
  private readonly router = inject(Router);

  protected select(id: NavItemId): void {
    this.store.setNav(id);
    const path = NAV_ROUTES[id];
    if (path !== undefined) {
      void this.router.navigateByUrl(path);
    }
  }
}
