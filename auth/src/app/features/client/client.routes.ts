import { Routes } from '@angular/router';

export const CLIENT_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    loadComponent: () => import('./home/pages/home/home.page').then((m) => m.HomePage),
  },
];
