import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-logout-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <button
      type="button"
      (click)="logout()"
      [class]="
        variant() === 'sidebar'
          ? 'flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-white/85 transition hover:bg-danger/20 hover:text-white'
          : 'rounded-lg border border-border px-4 py-1.5 text-sm font-semibold text-primary-main hover:bg-primary-lighter'
      "
    >
      @if (variant() === 'sidebar') {
        <app-icon name="logout" class="h-4.5 w-4.5 shrink-0" />
      }
      <span>تسجيل الخروج</span>
    </button>
  `,
})
export class LogoutButtonComponent {
  private readonly auth = inject(AuthService);

  readonly variant = input<'default' | 'sidebar'>('default');

  protected logout(): void {
    this.auth.logout();
  }
}
