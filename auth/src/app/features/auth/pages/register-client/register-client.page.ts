import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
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

type RegisterField = 'fullName' | 'email' | 'mobile' | 'password' | 'confirmPassword';

/** تسجيل حساب عميل */
@Component({
  selector: 'app-register-client',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RoleTabsComponent],
  templateUrl: './register-client.page.html',
})
export class RegisterClientPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(AuthApiService);
  private readonly router = inject(Router);

  protected readonly paths = AUTH_ROUTES_PATHS;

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

  protected error(field: RegisterField): string | null {
    return getFirstError(this.form.controls[field]);
  }

  protected termsInvalid(): boolean {
    const c = this.form.controls.acceptTerms;
    return c.invalid && (c.touched || c.dirty);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const { fullName, email, mobile, password } = this.form.getRawValue();

    this.api.register({ role: 'client', fullName, email, mobile, password }).subscribe({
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
}
