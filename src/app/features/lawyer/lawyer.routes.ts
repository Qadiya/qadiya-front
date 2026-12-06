import { Routes } from '@angular/router';

export const LAWYER_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./dashboard/pages/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
];
