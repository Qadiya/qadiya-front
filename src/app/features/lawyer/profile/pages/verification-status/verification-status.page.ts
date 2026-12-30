import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LawyerProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-verification-status',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './verification-status.page.html',
})
export class VerificationStatusPage {
  private readonly profileService = inject(LawyerProfileService);

  protected readonly verification = computed(() => this.profileService.profile().verification);

  protected readonly statusHeading = computed(() => {
    switch (this.verification().status) {
      case 'approved':
        return 'تم التوثيق';
      case 'needs_correction':
        return 'مطلوب تصحيح';
      case 'rejected':
        return 'مرفوض';
      case 'pending':
        return 'قيد المراجعة';
      default:
        return 'لم يُرسل';
    }
  });

  protected readonly statusBannerClass = computed(() => {
    switch (this.verification().status) {
      case 'approved':
        return 'bg-success-soft text-success';
      case 'rejected':
        return 'bg-danger-soft text-danger';
      default:
        return 'bg-secondary-muted/70 text-primary-main';
    }
  });
}
