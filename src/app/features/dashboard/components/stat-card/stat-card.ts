import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { StatCard } from '../../../../core/models/dashboard.models';
import { Icon } from '../../../../shared/ui/icon/icon';

const TONE_BG: Record<StatCard['tone'], string> = {
  blue: 'bg-blue-500/10',
  purple: 'bg-purple-500/10',
  amber: 'bg-amber-500/10',
  rose: 'bg-rose-500/10',
};

const TONE_FG: Record<StatCard['tone'], string> = {
  blue: 'text-blue-400',
  purple: 'text-purple-400',
  amber: 'text-amber-400',
  rose: 'text-rose-400',
};

@Component({
  selector: 'app-stat-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './stat-card.html',
})
export class StatCardComponent {
  readonly card = input.required<StatCard>();

  protected toneBg(tone: StatCard['tone']): string {
    return TONE_BG[tone];
  }

  protected toneFg(tone: StatCard['tone']): string {
    return TONE_FG[tone];
  }
}
