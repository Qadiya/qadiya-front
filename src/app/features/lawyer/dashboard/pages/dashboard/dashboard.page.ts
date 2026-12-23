import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { CaseStatusLabel } from '../../models/dashboard.model';
import { LawyerDashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  templateUrl: './dashboard.page.html',
})
export class DashboardPage {
  private readonly auth = inject(AuthService);
  private readonly dashboardService = inject(LawyerDashboardService);

  protected readonly currentUser = this.auth.currentUser;
  protected readonly dashboard = this.dashboardService.data;

  protected readonly verificationStatus = computed(
    () => this.currentUser()?.verificationStatus ?? 'not_submitted',
  );

  protected readonly needsVerificationBanner = computed(
    () => this.verificationStatus() !== 'approved',
  );

  protected caseBadgeClass(status: CaseStatusLabel): string {
    switch (status) {
      case 'منظورة':
        return 'bg-primary-main text-white';
      case 'مرفوعة':
        return 'border border-border bg-white text-ink';
      case 'محالة':
        return 'bg-secondary-muted text-ink';
      case 'قبل رفع الدعوى':
        return 'bg-primary-lighter text-text-muted';
    }
  }

  protected priorityBadgeClass(priority: 'HIGH' | 'MEDIUM' | 'LOW'): string {
    switch (priority) {
      case 'HIGH':
        return 'bg-danger-soft text-danger';
      case 'MEDIUM':
        return 'bg-secondary-light text-primary-main';
      case 'LOW':
        return 'bg-primary-lighter text-primary-dark';
    }
  }

  protected priorityLabel(priority: 'HIGH' | 'MEDIUM' | 'LOW'): string {
    switch (priority) {
      case 'HIGH':
        return 'عاجل';
      case 'MEDIUM':
        return 'متوسط';
      case 'LOW':
        return 'عادي';
    }
  }

  protected toggleTask(taskId: string): void {
    this.dashboardService.toggleTask(taskId);
  }
}
