import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { DashboardStore } from '../../services/dashboard.store';
import type { NavItemId } from '../../models/dashboard.models';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './header.html',
})
export class Header {
  protected readonly store = inject(DashboardStore);
  protected readonly title = signal('Dashboard');

  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // Defer first sync: Shell mounts before the lazy child finishes activating.
    queueMicrotask(() => this.syncFromRoute());

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.syncFromRoute());
  }

  private syncFromRoute(): void {
    // Prefer Router.routerState — always has a snapshot, unlike ActivatedRoute
    // firstChild during early Shell construction / lazy load.
    const leaf = this.leafSnapshot(this.router.routerState.snapshot.root);
    const data = leaf.data ?? {};
    const pageTitle = (data['title'] as string | undefined) ?? 'Dashboard';
    const navId = data['navId'] as NavItemId | undefined;

    this.title.set(pageTitle);
    if (navId) {
      this.store.syncNavFromRoute(navId);
    }
  }

  private leafSnapshot(route: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    let current = route;
    while (current.firstChild) {
      current = current.firstChild;
    }
    return current;
  }
}
