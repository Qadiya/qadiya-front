import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { RegisterableRole } from '@core/models';
import { IconComponent } from '@shared/components/icon/icon.component';
import { getApiErrorMessage } from '@shared/utils/http-error.util';
import {
  egyptianMobileValidator,
  emailValidator,
  getFirstError,
  matchFieldsValidator,
  strongPasswordValidator,
} from '@shared/validators';
import { RoleTabsComponent } from '../../components/role-tabs/role-tabs.component';
import { AuthApiService } from '../../services/auth-api.service';
import { SocialLoginComponent, SocialProvider } from '@features/auth/components/social-login/social-login.component';

type RegisterField = 'fullName' | 'email' | 'mobile' | 'password' | 'confirmPassword';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RoleTabsComponent, SocialLoginComponent],
  templateUrl: './register.page.html',
})
export class RegisterPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(AuthApiService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly paths = AUTH_ROUTES_PATHS;

  protected readonly role = signal<RegisterableRole | null>(this.initialRole());
  protected readonly roleError = signal<string | null>(null);

  protected readonly form = this.fb.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, emailValidator()]],
      mobile: ['', [Validators.required, egyptianMobileValidator()]],
      password: ['', [Validators.required, strongPasswordValidator()]],
      confirmPassword: ['', [Validators.required]],
      acceptTerms: [false, [Validators.requiredTrue]],
    },
    { validators: matchFieldsValidator('password', 'confirmPassword') },
  );

  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected selectRole(role: RegisterableRole): void {
    this.role.set(role);
    this.roleError.set(null);
  }

  protected error(field: RegisterField): string | null {
    return getFirstError(this.form.controls[field]);
  }

  protected termsInvalid(): boolean {
    const c = this.form.controls.acceptTerms;
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    const role = this.role();
    this.roleError.set(role ? null : 'اختر نوع الحساب (محامي أو عميل)');

    if (!role || this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const { fullName, email, mobile, password } = this.form.getRawValue();

    this.api.register({ role, fullName, email, mobile, password }).subscribe({
      next: (res) => {
        this.router.navigateByUrl(this.paths.verifyEmail, {
          state: { email: res.email, purpose: 'verify-email' },
        });
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.errorMessage.set(getApiErrorMessage(err, 'تعذّر إنشاء الحساب، حاول مرة أخرى.'));
      },
    });
  }

  private initialRole(): RegisterableRole | null {
    const role = this.route.snapshot.queryParamMap.get('role');
    return role === 'lawyer' || role === 'client' ? role : null;
  }
  protected socialRegister(provider: SocialProvider): void {
  this.errorMessage.set(null);
  const role = this.role();
  if (!role) {
    this.roleError.set('اختر نوع الحساب (محامي أو عميل)');
    return;
  }
  if (!this.api.startSocialLogin(provider, role)) {
    this.errorMessage.set('التسجيل بجوجل وأبل غير متاح حالياً.');
  }
}
}
