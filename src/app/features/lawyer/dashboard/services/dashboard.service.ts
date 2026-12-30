import { Injectable, signal } from '@angular/core';
import { DashboardTaskItem, LawyerDashboardData } from '../models/dashboard.model';

const MOCK_DASHBOARD_DATA: LawyerDashboardData = {
  stats: {
    activeCases: 18,
    upcomingSessions: 5,
    pendingConsultations: 4,
    monthlyRevenue: 34500,
  },
  recentCases: [
    {
      id: '1',
      caseTitle: 'نزاع عقد إيجار',
      caseNumber: '2184 لسنة 2026',
      clientName: 'هالة محمود',
      status: 'ACTIVE',
    },
    {
      id: '2',
      caseTitle: 'مطالبة بمستحقات تعاقدية',
      caseNumber: '1732 لسنة 2026',
      clientName: 'أحمد سالم',
      status: 'FILED',
    },
    {
      id: '3',
      caseTitle: 'تسوية نزاع عمالي',
      caseNumber: '946 لسنة 2026',
      clientName: 'منى إبراهيم',
      status: 'REFERRED',
    },
    {
      id: '4',
      caseTitle: 'تنفيذ حكم تجاري',
      caseNumber: '812 لسنة 2026',
      clientName: 'شركة الأفق',
      status: 'ACTIVE',
    },
  ],
  upcomingSessions: [
    {
      id: 's1',
      title: 'مرافعة — نزاع عقد إيجار',
      court: 'محكمة شمال القاهرة الابتدائية • الدائرة 4',
      dateLabel: 'غداً',
      timeLabel: '09:30 ص',
      caseNumber: '2184 / 2026',
    },
    {
      id: 's2',
      title: 'تقديم مستندات — تنفيذ حكم تجاري',
      court: 'المحكمة الاقتصادية • قاعة 2',
      dateLabel: 'الأربعاء',
      timeLabel: '11:00 ص',
      caseNumber: '812 / 2026',
    },
    {
      id: 's3',
      title: 'جلسة تمهيدية — تسوية نزاع عمالي',
      court: 'محكمة جنوب الجيزة • الدائرة العمالية',
      dateLabel: 'الخميس',
      timeLabel: '10:15 ص',
      caseNumber: '946 / 2026',
    },
  ],
  pendingConsultations: [
    {
      id: 'c1',
      clientName: 'كريم عبد الله',
      topic: 'مراجعة عقد شراكة تجارية',
      method: 'ONLINE',
      scheduledAt: 'اليوم • 05:00 م',
      status: 'CONFIRMED',
    },
    {
      id: 'c2',
      clientName: 'سارة مصطفى',
      topic: 'استشارة أحوال شخصية',
      method: 'OFFLINE',
      scheduledAt: 'غداً • 02:30 م',
      status: 'PENDING',
    },
    {
      id: 'c3',
      clientName: 'محمود عادل',
      topic: 'تأسيس شركة ذات مسؤولية محدودة',
      method: 'ONLINE',
      scheduledAt: 'الخميس • 06:00 م',
      status: 'PENDING',
    },
  ],
  tasks: [
    {
      id: 't1',
      title: 'مراجعة مذكرة الدفاع لقضية نزاع عقد إيجار',
      dueLabel: 'اليوم • 04:00 م',
      priority: 'HIGH',
      done: false,
    },
    {
      id: 't2',
      title: 'رفع حافظة المستندات لقضية شركة الأفق',
      dueLabel: 'غداً • 12:00 م',
      priority: 'MEDIUM',
      done: false,
    },
    {
      id: 't3',
      title: 'تأكيد موعد استشارة سارة مصطفى',
      dueLabel: 'اليوم • 07:00 م',
      priority: 'LOW',
      done: true,
    },
  ],
};

@Injectable({ providedIn: 'root' })
export class LawyerDashboardService {
  private readonly _data = signal<LawyerDashboardData>(MOCK_DASHBOARD_DATA);

  readonly data = this._data.asReadonly();

  toggleTask(taskId: string): void {
    this._data.update((current) => ({
      ...current,
      tasks: current.tasks.map((task: DashboardTaskItem) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    }));
  }
}
