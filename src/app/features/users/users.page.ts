import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { UsersStore } from './users.store';
import type { AppUser } from '../../core/models/api.models';

@Component({
  selector: 'app-users-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './users.page.html',
})
export class UsersPage {
  protected readonly store = inject(UsersStore);

  protected statusClass(status: AppUser['status']): string {
    switch (status) {
      case 'active':
        return 'bg-emerald-400/10 text-emerald-400';
      case 'invited':
        return 'bg-amber-400/10 text-amber-400';
      case 'disabled':
        return 'bg-red-400/10 text-red-400';
    }
  }

  protected initials(name: string): string {
    return name
      .split(' ')
      .map((part) => part[0] ?? '')
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }
}
