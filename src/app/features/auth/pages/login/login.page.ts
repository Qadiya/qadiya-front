import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { AuthService } from '@core/services/auth.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { getApiErrorMessage } from '@shared/utils/http-error.util';
import { emailOrMobileValidator, getFirstError } from '@shared/validators';
import { AuthApiService } from '../../services/auth-api.service';
import { SocialLoginComponent, SocialProvider } from '@features/auth/components/social-login/social-login.component';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, SocialLoginComponent],
  templateUrl: './login.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(AuthApiService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly paths = AUTH_ROUTES_PATHS;

  readonly form = this.fb.group({
    identifier: ['', [Validators.required, emailOrMobileValidator()]],
    password: ['', [Validators.required]],
  });


  readonly notice = this.resolveNotice();

  readonly showPassword = signal(false);
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  error(field: 'identifier' | 'password'): string | null {
    return getFirstError(this.form.controls[field]);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    this.api.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.auth.setSession(res);
        this.router.navigateByUrl(this.resolveRedirect());
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.errorMessage.set(getApiErrorMessage(err, 'تعذّر تسجيل الدخول، حاول مرة أخرى.'));
      },
    });
  }

  private resolveNotice(): string | null {
    const query = this.route.snapshot.queryParamMap;
    if (query.get('verified')) return 'تم تأكيد بريدك الإلكتروني. سجّل دخولك الآن.';
    if (query.get('reset')) return 'تم تغيير كلمة المرور. سجّل دخولك بكلمة المرور الجديدة.';
    return null;
  }

  private resolveRedirect(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    const role = this.auth.role();
    if (returnUrl && role && returnUrl.startsWith(`/${role}`)) return returnUrl;
    return this.auth.homeRoute();
  }
  socialLogin(provider: SocialProvider): void {
  this.errorMessage.set(null);
  if (!this.api.startSocialLogin(provider)) {
    this.errorMessage.set('تسجيل الدخول بجوجل وأبل غير متاح حالياً.');
  }
}
}
