import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import type { ActivityBar, ChartRange } from '../../../../core/models/dashboard.models';

@Component({
  selector: 'app-activity-chart',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block h-full' },
  templateUrl: './activity-chart.html',
})
export class ActivityChart {
  readonly bars = input.required<readonly ActivityBar[]>();
  readonly range = input.required<ChartRange>();
  readonly rangeChange = output<ChartRange>();

  protected readonly ranges: readonly { id: ChartRange; label: string }[] = [
    { id: '7d', label: '7D' },
    { id: '30d', label: '30D' },
    { id: '90d', label: '90D' },
  ];
}
