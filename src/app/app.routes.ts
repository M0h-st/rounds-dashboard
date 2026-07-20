import { Routes } from '@angular/router';

import { Shell } from './core/layout/shell/shell';

/**
 * Challenge 2 answer — feature routes, not tabs.
 *
 * Tabs = same feature, same chunk, local UI mode.
 * Routes = separate features → lazy `loadComponent` → separate JS chunks.
 *
 * Mental model: URL is the source of truth for which feature is alive.
 */
export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () =>
          import('./features/dashboard/dashboard.page').then((m) => m.DashboardPage),
        data: { title: 'Dashboard', navId: 'dashboard' },
      },
      {
        path: 'users',
        loadComponent: () => import('./features/users/users.page').then((m) => m.UsersPage),
        data: { title: 'Users', navId: 'users' },
      },
      {
        path: '**',
        redirectTo: '',
      },
    ],
  },
];
