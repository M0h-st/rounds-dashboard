import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { DashboardStore } from '../../core/services/dashboard.store';
import type { ChartRange } from '../../core/models/dashboard.models';
import { ActivityChart } from './components/activity-chart/activity-chart';
import { RecentActivity } from './components/recent-activity/recent-activity';
import { SkillList } from './components/skill-list/skill-list';
import { StatCardComponent } from './components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StatCardComponent, ActivityChart, SkillList, RecentActivity],
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  protected readonly store = inject(DashboardStore);

  protected setRange(range: ChartRange): void {
    this.store.setChartRange(range);
  }
}
