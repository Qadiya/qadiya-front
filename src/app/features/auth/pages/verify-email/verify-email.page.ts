import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { OtpInputComponent } from '@shared/components/otp-input/otp-input.component';
import { getApiErrorMessage } from '@shared/utils/http-error.util';
import { AuthApiService } from '../../services/auth-api.service';

const OTP_LENGTH = 4;
const RESEND_SECONDS = 30;

/** الصفحة دي بتشتغل في حالتين: بعد التسجيل، وبعد "نسيت كلمة المرور" */
interface VerifyState {
  email?: string;
  purpose?: 'verify-email' | 'reset-password';
}

@Component({
  selector: 'app-verify-email',
  imports: [OtpInputComponent, RouterLink],
  templateUrl: './verify-email.page.html',
})
export class VerifyEmailPage {
  private readonly api = inject(AuthApiService);
  private readonly router = inject(Router);

  protected readonly paths = AUTH_ROUTES_PATHS;
  protected readonly otpLength = OTP_LENGTH;

  private readonly state = (this.router.getCurrentNavigation()?.extras.state ??
    history.state ??
    {}) as VerifyState;

  protected readonly email = this.state.email ?? '';
  private readonly purpose = this.state.purpose ?? 'verify-email';

  /** فيه إيميل: ab****@gmail.com */
  protected readonly maskedEmail = (() => {
    const [local = '', domain = ''] = this.email.split('@');
    return `${local.slice(0, 2)}****@${domain}`;
  })();

  protected readonly code = signal('');
  protected readonly canSubmit = computed(() => this.code().length === OTP_LENGTH);
  protected readonly loading = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly infoMessage = signal<string | null>(null);
  protected readonly cooldown = signal(0);

  private timerId?: ReturnType<typeof setInterval>;

  constructor() {
   
    if (!this.email) {
      this.router.navigateByUrl(this.paths.login);
      return;
    }
    this.startCooldown();
    inject(DestroyRef).onDestroy(() => clearInterval(this.timerId));
  }

  protected submit(): void {
    if (!this.canSubmit()) return;

    this.loading.set(true);
    this.errorMessage.set(null);
    this.infoMessage.set(null);
    const code = this.code();

    this.api.verifyOtp({ email: this.email, code }).subscribe({
      next: () => {
        if (this.purpose === 'reset-password') {
          this.router.navigateByUrl(this.paths.resetPassword, {
            state: { email: this.email, code },
          });
        } else {
          this.router.navigate([this.paths.login], { queryParams: { verified: 1 } });
        }
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.errorMessage.set(getApiErrorMessage(err, 'تعذّر التحقق من الكود، حاول مرة أخرى.'));
      },
    });
  }

  protected resend(): void {
    if (this.cooldown() > 0) return;
    this.errorMessage.set(null);
    this.infoMessage.set(null);

    this.api.resendOtp(this.email).subscribe({
      next: () => {
        this.infoMessage.set('تم إرسال كود جديد إلى بريدك الإلكتروني.');
        this.startCooldown();
      },
      error: (err: unknown) =>
        this.errorMessage.set(getApiErrorMessage(err, 'تعذّر إعادة إرسال الكود.')),
    });
  }

  private startCooldown(): void {
    clearInterval(this.timerId);
    this.cooldown.set(RESEND_SECONDS);
    this.timerId = setInterval(() => {
      this.cooldown.update((v) => v - 1);
      if (this.cooldown() <= 0) clearInterval(this.timerId);
    }, 1000);
  }
}
