import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { APP_CONFIG } from '@core/config/app-config';
import { TokenService } from '@core/services/token.service';

const PUBLIC_ENDPOINTS = [
  '/auth/login',
  '/auth/register',
  '/auth/verify-otp',
  '/auth/resend-otp',
  '/auth/forgot-password',
  '/auth/reset-password',
];


export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(TokenService).accessToken();
  const isApi = req.url.startsWith(APP_CONFIG.apiUrl);
  const isPublic = PUBLIC_ENDPOINTS.some((p) => req.url.includes(p));

  if (!token || !isApi || isPublic) return next(req);
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
