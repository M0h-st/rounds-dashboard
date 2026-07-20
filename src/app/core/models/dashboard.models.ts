export type NavItemId =
  | 'dashboard'
  | 'users'
  | 'skills'
  | 'slides'
  | 'websites'
  | 'docs'
  | 'deep-research'
  | 'sheets'
  | 'agent-swarm'
  | 'kimi-code'
  | 'kimi-claw'
  | 'chat-history';

export type ChartRange = '7d' | '30d' | '90d';

export type TrendDirection = 'up' | 'down';

export interface UserProfile {
  readonly name: string;
  readonly email: string;
  readonly initials: string;
}

export interface NavItem {
  readonly id: NavItemId;
  readonly label: string;
  readonly icon: NavIcon;
  readonly badge?: string;
}

export type NavIcon =
  | 'monitor'
  | 'beaker'
  | 'palette'
  | 'globe'
  | 'document'
  | 'bulb'
  | 'table'
  | 'users'
  | 'code'
  | 'smile'
  | 'clock';

export interface StatCard {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly change: string;
  readonly trend: TrendDirection;
  readonly tone: 'blue' | 'purple' | 'amber' | 'rose';
  readonly icon: StatIcon;
}

export type StatIcon = 'users' | 'chat' | 'bolt' | 'currency';

export interface ActivityBar {
  readonly label: string;
  readonly heightPct: number;
}

export interface SkillUsage {
  readonly name: string;
  readonly percent: number;
  readonly gradient: string;
}

export interface ActivityItem {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly timeAgo: string;
  readonly tone: 'blue' | 'purple' | 'emerald' | 'amber';
  readonly icon: ActivityIcon;
}

export type ActivityIcon = 'chat' | 'document' | 'bolt' | 'users';
