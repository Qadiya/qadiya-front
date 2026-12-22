import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { AuthService } from '@core/services/auth.service';


export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated()
    ? true
    : router.createUrlTree([AUTH_ROUTES_PATHS.login], { queryParams: { returnUrl: state.url } });
};
