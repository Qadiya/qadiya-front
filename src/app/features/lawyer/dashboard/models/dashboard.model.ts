import { CaseStatus, Priority } from '@shared/models/status.model';

export interface DashboardStats {
  activeCases: number;
  upcomingSessions: number;
  pendingConsultations: number;
  monthlyRevenue: number;
}

export interface RecentCaseItem {
  id: string;
  caseTitle: string;
  caseNumber: string;
  clientName: string;
  status: CaseStatus;
}

export interface UpcomingSessionItem {
  id: string;
  title: string;
  court: string;
  dateLabel: string;
  timeLabel: string;
  caseNumber: string;
}

export interface PendingConsultationItem {
  id: string;
  clientName: string;
  topic: string;
  method: 'ONLINE' | 'OFFLINE';
  scheduledAt: string;
  status: 'PENDING' | 'CONFIRMED';
}

export interface DashboardTaskItem {
  id: string;
  title: string;
  dueLabel: string;
  priority: Priority;
  done: boolean;
}

export interface LawyerDashboardData {
  stats: DashboardStats;
  recentCases: RecentCaseItem[];
  upcomingSessions: UpcomingSessionItem[];
  pendingConsultations: PendingConsultationItem[];
  tasks: DashboardTaskItem[];
}
