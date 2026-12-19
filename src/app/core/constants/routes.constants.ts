import { Role } from '@core/models/role.model';

export const AUTH_ROUTES_PATHS = {
  login: '/auth/login',
  register: '/auth/register',
  verifyEmail: '/auth/verify-email',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
} as const;


export const ROLE_HOME: Record<Role, string> = {
  client: '/client/home',
  lawyer: '/lawyer/dashboard',
  admin: '/admin/dashboard',
};

/** صفحة التوثيق للمحامي (غير الموثّق) */
export const LAWYER_VERIFICATION_ROUTE = '/lawyer/profile';
