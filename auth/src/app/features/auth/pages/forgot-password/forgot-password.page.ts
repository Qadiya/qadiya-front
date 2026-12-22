import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { IconComponent } from '@shared/components/icon/icon.component';
import { getApiErrorMessage } from '@shared/utils/http-error.util';
import { emailValidator, getFirstError } from '@shared/validators';
import { AuthApiService } from '../../services/auth-api.service';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, IconComponent],
  templateUrl: './forgot-password.page.html',
})
export class ForgotPasswordPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly api = inject(AuthApiService);
  private readonly router = inject(Router);

  protected readonly paths = AUTH_ROUTES_PATHS;

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, emailValidator()]],
  });

  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected error(): string | null {
    return getFirstError(this.form.controls.email);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMessage.set(null);
    const { email } = this.form.getRawValue();

    this.api.forgotPassword({ email }).subscribe({
      next: () => {
   
        this.router.navigateByUrl(this.paths.verifyEmail, {
          state: { email, purpose: 'reset-password' },
        });
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.errorMessage.set(getApiErrorMessage(err, 'تعذّر إرسال الكود، حاول مرة أخرى.'));
      },
    });
  }
}
