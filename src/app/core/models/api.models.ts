import type {
  ActivityBar,
  ActivityItem,
  ChartRange,
  SkillUsage,
  StatCard,
  UserProfile,
} from '../models/dashboard.models';

/** Wire shape returned by GET /api/dashboard.json */
export interface DashboardOverviewDto {
  readonly user: UserProfile;
  readonly stats: readonly StatCard[];
  readonly skills: readonly SkillUsage[];
  readonly recentActivity: readonly ActivityItem[];
  readonly activityByRange: Readonly<Record<ChartRange, readonly ActivityBar[]>>;
}

export interface AppUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: 'Admin' | 'Editor' | 'Viewer';
  readonly status: 'active' | 'invited' | 'disabled';
  readonly joinedAt: string;
}

export interface UsersDto {
  readonly users: readonly AppUser[];
}
