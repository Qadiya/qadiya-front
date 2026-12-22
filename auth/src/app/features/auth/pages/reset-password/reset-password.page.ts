import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { IconComponent } from '@shared/components/icon/icon.component';
import { getApiErrorMessage } from '@shared/utils/http-error.util';
import { getFirstError, matchFieldsValidator, strongPasswordValidator } from '@shared/validators';
import { AuthApiService } from '../../services/auth-api.service';


interface ResetState {
  email?: string;
  code?: string;
}

@Component({
  selector: 'app-reset-password',
  imports: [ReactiveFormsModule, RouterLink, IconComponent],
  templateUrl: './reset-password.page.html',
})
export class ResetPasswordPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(AuthApiService);
  private readonly router = inject(Router);

  protected readonly paths = AUTH_ROUTES_PATHS;


  private readonly state = (this.router.getCurrentNavigation()?.extras.state ??
    history.state ??
    {}) as ResetState;

  protected readonly form = this.fb.group(
    {
      password: ['', [Validators.required, strongPasswordValidator()]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: matchFieldsValidator('password', 'confirmPassword') },
  );

  protected readonly showPassword = signal(false);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  constructor() {

    if (!this.state.email || !this.state.code) {
      this.router.navigateByUrl(this.paths.forgotPassword);
    }
  }

  protected error(field: 'password' | 'confirmPassword'): string | null {
    return getFirstError(this.form.controls[field]);
  }

  protected submit(): void {
    if (this.form.invalid || !this.state.email || !this.state.code) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);

    this.api
      .resetPassword({
        email: this.state.email,
        code: this.state.code,
        newPassword: this.form.controls.password.value,
      })
      .subscribe({
        next: () => this.router.navigate([this.paths.login], { queryParams: { reset: 1 } }),
        error: (err: unknown) => {
          this.loading.set(false);
          this.errorMessage.set(getApiErrorMessage(err, 'تعذّر تغيير كلمة المرور، حاول مرة أخرى.'));
        },
      });
  }
}
