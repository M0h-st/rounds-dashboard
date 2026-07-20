import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { SkillUsage } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-skill-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  templateUrl: './skill-list.html',
})
export class SkillList {
  readonly skills = input.required<readonly SkillUsage[]>();
}
