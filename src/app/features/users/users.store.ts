import { httpResource } from '@angular/common/http';
import { Injectable, computed } from '@angular/core';

import type { UsersDto } from '../../core/models/api.models';

/**
 * Feature-scoped server state for Users.
 * Lives in its own injectable so the Users lazy chunk owns its data graph.
 */
@Injectable({ providedIn: 'root' })
export class UsersStore {
  readonly usersResource = httpResource<UsersDto>(() => '/api/users.json');

  readonly isLoading = computed(() => this.usersResource.isLoading());
  readonly error = computed(() => this.usersResource.error());
  readonly users = computed(() => this.usersResource.value()?.users ?? []);

  reload(): void {
    this.usersResource.reload();
  }
}
