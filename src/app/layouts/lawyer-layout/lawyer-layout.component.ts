import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IconComponent, IconName } from '@shared/components/icon/icon.component';
import { LogoutButtonComponent } from '@shared/components/logout-button/logout-button.component';

interface NavLinkItem {
  label: string;
  path: string;
  icon: IconName;
}

@Component({
  selector: 'app-lawyer-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent, LogoutButtonComponent],
  templateUrl: './lawyer-layout.component.html',
})
export class LawyerLayoutComponent {
  protected readonly mobileMenuOpen = signal(false);

  readonly links: readonly NavLinkItem[] = [
    { label: 'الرئيسية', path: '/lawyer/dashboard', icon: 'home' },
    { label: 'القضايا', path: '/lawyer/cases', icon: 'briefcase' },
    { label: 'العملاء', path: '/lawyer/clients', icon: 'users' },
    { label: 'الأجندة والتقويم', path: '/lawyer/calendar', icon: 'calendar' },
    { label: 'الاستشارات', path: '/lawyer/consultations', icon: 'message' },
    { label: 'الماليات', path: '/lawyer/finance', icon: 'wallet' },
    { label: 'الفريق والمتدربون', path: '/lawyer/team', icon: 'team' },
    { label: 'المساعد القانوني', path: '/lawyer/ai-assistant', icon: 'sparkles' },
    { label: 'المجتمع القانوني', path: '/lawyer/community', icon: 'newspaper' },
    { label: 'الإشعارات', path: '/lawyer/notifications', icon: 'bell' },
    { label: 'الملف المهني', path: '/lawyer/profile', icon: 'user' },
  ];

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
