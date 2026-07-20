import { httpResource } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';

import type { DashboardOverviewDto } from '../models/api.models';
import type {
  ActivityBar,
  ChartRange,
  NavItemId,
  UserProfile,
} from '../models/dashboard.models';
import { NAV_ITEMS } from '../data/dashboard.mock';

const EMPTY_USER: UserProfile = {
  name: '',
  email: '',
  initials: '',
};

/**
 * Challenge 1 answer — split state into two buckets:
 *
 * 1. Server state → `httpResource` (async, cacheable, reloadable)
 * 2. UI state → plain `signal` (sync, local, never over HTTP)
 *
 * WHY not put everything in BehaviorSubject?
 * - Signals are pull-based; templates read only what they need.
 * - `httpResource` already exposes value/status/error as signals.
 * - Zone-free CD tracks signal reads automatically.
 *
 * WHEN to use RxJS instead:
 * - WebSockets, search debounce + switchMap, multi-source merge.
 * - NOT for a single GET that becomes UI state.
 */
@Injectable({ providedIn: 'root' })
export class DashboardStore {
  /** Server state — Angular fetches when this resource is first read. */
  readonly overview = httpResource<DashboardOverviewDto>(() => '/api/dashboard.json');

  readonly navItems = signal(NAV_ITEMS);
  readonly activeNav = signal<NavItemId>('dashboard');
  readonly chartRange = signal<ChartRange>('30d');
  readonly sidebarOpen = signal(false);

  readonly isLoading = computed(() => this.overview.isLoading());
  readonly error = computed(() => this.overview.error());

  readonly user = computed(() => this.overview.value()?.user ?? EMPTY_USER);
  readonly stats = computed(() => this.overview.value()?.stats ?? []);
  readonly skills = computed(() => this.overview.value()?.skills ?? []);
  readonly recentActivity = computed(() => this.overview.value()?.recentActivity ?? []);

  readonly firstName = computed(() => {
    const name = this.user().name;
    return name.split(' ')[0] || name;
  });

  readonly activityBars = computed<readonly ActivityBar[]>(() => {
    const ranges = this.overview.value()?.activityByRange;
    if (!ranges) return [];
    return ranges[this.chartRange()] ?? ranges['30d'] ?? [];
  });

  /** User clicked a nav item — close mobile drawer. */
  setNav(id: NavItemId): void {
    this.activeNav.set(id);
    this.sidebarOpen.set(false);
  }

  /** URL changed — sync highlight only; do not touch the drawer. */
  syncNavFromRoute(id: NavItemId): void {
    this.activeNav.set(id);
  }

  setChartRange(range: ChartRange): void {
    this.chartRange.set(range);
  }

  toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  reload(): void {
    this.overview.reload();
  }
}
