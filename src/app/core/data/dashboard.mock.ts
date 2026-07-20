import type {
  ActivityBar,
  ActivityItem,
  NavItem,
  SkillUsage,
  StatCard,
  UserProfile,
} from '../models/dashboard.models';

export const CURRENT_USER: UserProfile = {
  name: 'John Doe',
  email: 'john@example.com',
  initials: 'JD',
};

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'monitor' },
  { id: 'users', label: 'Users', icon: 'users' },
  { id: 'skills', label: 'Skills', icon: 'beaker' },
  { id: 'slides', label: 'Slides', icon: 'palette' },
  { id: 'websites', label: 'Websites', icon: 'globe' },
  { id: 'docs', label: 'Docs', icon: 'document' },
  { id: 'deep-research', label: 'Deep Research', icon: 'bulb' },
  { id: 'sheets', label: 'Sheets', icon: 'table' },
  { id: 'agent-swarm', label: 'Agent Swarm', icon: 'users' },
  { id: 'kimi-code', label: 'Kimi Code', icon: 'code' },
  { id: 'kimi-claw', label: 'Kimi Claw', icon: 'smile', badge: 'Beta' },
  { id: 'chat-history', label: 'Chat History', icon: 'clock' },
] as const;

export const STAT_CARDS: readonly StatCard[] = [
  {
    id: 'users',
    label: 'Total Users',
    value: '24,592',
    change: '+12.5%',
    trend: 'up',
    tone: 'blue',
    icon: 'users',
  },
  {
    id: 'chats',
    label: 'Active Chats',
    value: '1,847',
    change: '+8.2%',
    trend: 'up',
    tone: 'purple',
    icon: 'chat',
  },
  {
    id: 'response',
    label: 'Response Rate',
    value: '89.4%',
    change: '-2.1%',
    trend: 'down',
    tone: 'amber',
    icon: 'bolt',
  },
  {
    id: 'revenue',
    label: 'Revenue',
    value: '$48,290',
    change: '+24.3%',
    trend: 'up',
    tone: 'rose',
    icon: 'currency',
  },
] as const;

export const ACTIVITY_BARS_30D: readonly ActivityBar[] = [
  { label: 'Mon', heightPct: 45 },
  { label: 'Tue', heightPct: 62 },
  { label: 'Wed', heightPct: 38 },
  { label: 'Thu', heightPct: 78 },
  { label: 'Fri', heightPct: 55 },
  { label: 'Sat', heightPct: 85 },
  { label: 'Sun', heightPct: 92 },
  { label: 'Mon', heightPct: 48 },
  { label: 'Tue', heightPct: 65 },
  { label: 'Wed', heightPct: 72 },
  { label: 'Thu', heightPct: 58 },
  { label: 'Fri', heightPct: 80 },
  { label: 'Sat', heightPct: 95 },
  { label: 'Sun', heightPct: 88 },
] as const;

export const ACTIVITY_BARS_7D: readonly ActivityBar[] = ACTIVITY_BARS_30D.slice(0, 7);

export const ACTIVITY_BARS_90D: readonly ActivityBar[] = [
  ...ACTIVITY_BARS_30D,
  { label: 'W3', heightPct: 70 },
  { label: 'W4', heightPct: 82 },
  { label: 'W5', heightPct: 60 },
  { label: 'W6', heightPct: 75 },
] as const;

export const TOP_SKILLS: readonly SkillUsage[] = [
  { name: 'Deep Research', percent: 78, gradient: 'from-blue-500 to-blue-400' },
  { name: 'Code Generation', percent: 65, gradient: 'from-purple-500 to-purple-400' },
  { name: 'Document Analysis', percent: 52, gradient: 'from-amber-500 to-amber-400' },
  { name: 'Slide Creation', percent: 41, gradient: 'from-emerald-500 to-emerald-400' },
  { name: 'Web Search', percent: 34, gradient: 'from-rose-500 to-rose-400' },
] as const;

export const RECENT_ACTIVITY: readonly ActivityItem[] = [
  {
    id: '1',
    title: 'New chat session started',
    subtitle: 'Deep Research on AI market trends',
    timeAgo: '2 min ago',
    tone: 'blue',
    icon: 'chat',
  },
  {
    id: '2',
    title: 'Document uploaded',
    subtitle: 'Q4_Financial_Report_2025.pdf',
    timeAgo: '15 min ago',
    tone: 'purple',
    icon: 'document',
  },
  {
    id: '3',
    title: 'Agent Swarm completed',
    subtitle: 'Data analysis pipeline finished',
    timeAgo: '1 hour ago',
    tone: 'emerald',
    icon: 'bolt',
  },
  {
    id: '4',
    title: 'New user registered',
    subtitle: 'sarah.chen@company.com',
    timeAgo: '3 hours ago',
    tone: 'amber',
    icon: 'users',
  },
] as const;
