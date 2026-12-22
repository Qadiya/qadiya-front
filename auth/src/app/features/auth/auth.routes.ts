import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    loadComponent: () => import('@features/auth/pages/login/login.page').then((m) => m.LoginPage),
  },

  { path: 'register', pathMatch: 'full', redirectTo: 'register/client' },
  {
    path: 'register/client',
    loadComponent: () =>
      import('@features/auth/pages/register-client/register-client.page').then((m) => m.RegisterClientPage),
  },
  {
    path: 'register/lawyer',
    loadComponent: () =>
      import('@features/auth/pages/register-lawyer/register-lawyer.page').then((m) => m.RegisterLawyerPage),
  },
  {
    path: 'verify-email',
    loadComponent: () =>
      import('@features/auth/pages/verify-email/verify-email.page').then((m) => m.VerifyEmailPage),
  },
  {
    path: 'forgot-password',
    loadComponent: () =>
      import('@features/auth/pages/forgot-password/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: 'reset-password',
    loadComponent: () =>
      import('@features/auth/pages/reset-password/reset-password.page').then((m) => m.ResetPasswordPage),
  },
];
