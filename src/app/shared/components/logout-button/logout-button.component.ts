import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';


@Component({
  selector: 'app-logout-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      (click)="logout()"
      class="rounded-lg border border-border px-4 py-1.5 text-sm font-semibold text-primary-main hover:bg-primary-lighter"
    >
      تسجيل الخروج
    </button>
  `,
})
export class LogoutButtonComponent {
  private readonly auth = inject(AuthService);

  protected logout(): void {
    this.auth.logout();
  }
}
