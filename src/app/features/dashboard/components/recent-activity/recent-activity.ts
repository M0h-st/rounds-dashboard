import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { ActivityItem } from '../../../../core/models/dashboard.models';
import { Icon } from '../../../../shared/ui/icon/icon';

const TONE_BG: Record<ActivityItem['tone'], string> = {
  blue: 'bg-blue-500/10',
  purple: 'bg-purple-500/10',
  emerald: 'bg-emerald-500/10',
  amber: 'bg-amber-500/10',
};

const TONE_FG: Record<ActivityItem['tone'], string> = {
  blue: 'text-blue-400',
  purple: 'text-purple-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
};

@Component({
  selector: 'app-recent-activity',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  imports: [Icon],
  templateUrl: './recent-activity.html',
})
export class RecentActivity {
  readonly items = input.required<readonly ActivityItem[]>();

  protected toneBg(tone: ActivityItem['tone']): string {
    return TONE_BG[tone];
  }

  protected toneFg(tone: ActivityItem['tone']): string {
    return TONE_FG[tone];
  }
}
