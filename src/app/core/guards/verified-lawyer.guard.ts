import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AUTH_ROUTES_PATHS, LAWYER_VERIFICATION_ROUTE } from '@core/constants/routes.constants';
import { AuthService } from '@core/services/auth.service';


export const verifiedLawyerGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isVerifiedLawyer()) return true;
  if (auth.role() === 'lawyer') return router.createUrlTree([LAWYER_VERIFICATION_ROUTE]);
  return router.createUrlTree([auth.isAuthenticated() ? auth.homeRoute() : AUTH_ROUTES_PATHS.login]);
};
