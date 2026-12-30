import { Routes } from '@angular/router';

export const LAWYER_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/pages/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'cases',
    loadComponent: () =>
      import('./cases/pages/cases-list/cases-list.page').then((m) => m.CasesListPage),
  },
  {
    path: 'clients',
    loadComponent: () =>
      import('./clients/pages/clients-list/clients-list.page').then((m) => m.ClientsListPage),
  },
  {
    path: 'calendar',
    loadComponent: () =>
      import('./calendar/pages/calendar/calendar.page').then((m) => m.CalendarPage),
  },
  {
    path: 'consultations',
    loadComponent: () =>
      import('./consultations/pages/consultations-list/consultations-list.page').then(
        (m) => m.ConsultationsListPage,
      ),
  },
  {
    path: 'finance',
    loadComponent: () =>
      import('./finance/pages/finance/finance.page').then((m) => m.FinancePage),
  },
  {
    path: 'team',
    loadComponent: () => import('./team/pages/team/team.page').then((m) => m.TeamPage),
  },
  {
    path: 'ai-assistant',
    loadComponent: () =>
      import('./ai-assistant/pages/ai-assistant/ai-assistant.page').then(
        (m) => m.AiAssistantPage,
      ),
  },
  {
    path: 'community',
    loadComponent: () =>
      import('./community/pages/community/community.page').then((m) => m.CommunityPage),
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('@features/common/notifications/pages/notifications/notifications.page').then(
        (m) => m.NotificationsPage,
      ),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./profile/pages/profile/profile.page').then((m) => m.LawyerProfilePage),
  },
  {
    path: 'profile/edit',
    loadComponent: () =>
      import('./profile/pages/edit-profile/edit-profile.page').then((m) => m.EditProfilePage),
  },
  {
    path: 'profile/verification',
    loadComponent: () =>
      import('./profile/pages/verification/verification.page').then((m) => m.VerificationPage),
  },
  {
    path: 'profile/verification-status',
    loadComponent: () =>
      import('./profile/pages/verification-status/verification-status.page').then(
        (m) => m.VerificationStatusPage,
      ),
  },
];
