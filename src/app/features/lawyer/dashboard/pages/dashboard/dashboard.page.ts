import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import {
  CASE_STATUS_BADGE_CLASS,
  CASE_STATUS_LABEL,
  PRIORITY_BADGE_CLASS,
  PRIORITY_LABEL,
} from '@shared/utils/status-maps';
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

  protected readonly caseBadgeClass = CASE_STATUS_BADGE_CLASS;
  protected readonly caseStatusLabel = CASE_STATUS_LABEL;
  protected readonly priorityBadgeClass = PRIORITY_BADGE_CLASS;
  protected readonly priorityLabel = PRIORITY_LABEL;

  protected toggleTask(taskId: string): void {
    this.dashboardService.toggleTask(taskId);
  }
}
