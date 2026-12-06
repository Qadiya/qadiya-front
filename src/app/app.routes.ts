import { Routes } from '@angular/router';
import { PublicLayoutComponent } from '@layouts/public-layout/public-layout.component';
import { ClientLayoutComponent } from '@layouts/client-layout/client-layout.component';
import { LawyerLayoutComponent } from '@layouts/lawyer-layout/lawyer-layout.component';
import { AdminLayoutComponent } from '@layouts/admin-layout/admin-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: '/auth/login' },
      {
        path: 'auth',
        loadChildren: () => import('@features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
      },
    ],
  },
  {
    path: 'client',
    component: ClientLayoutComponent,
    loadChildren: () => import('@features/client/client.routes').then((m) => m.CLIENT_ROUTES),
  },
  {
    path: 'lawyer',
    component: LawyerLayoutComponent,
    loadChildren: () => import('@features/lawyer/lawyer.routes').then((m) => m.LAWYER_ROUTES),
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    loadChildren: () => import('@features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
