import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { Role } from '@core/models/role.model';
import { AuthService } from '@core/services/auth.service';


export const roleGuard =
  (...allowed: Role[]): CanActivateFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const role = auth.role();

    if (role && allowed.includes(role)) return true;
    return router.createUrlTree([auth.isAuthenticated() ? auth.homeRoute() : AUTH_ROUTES_PATHS.login]);
  };
