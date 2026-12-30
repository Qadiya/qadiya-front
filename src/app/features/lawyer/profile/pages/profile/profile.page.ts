import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { VerificationStatus } from '@core/models';
import { LawyerProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-lawyer-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  templateUrl: './profile.page.html',
})
export class LawyerProfilePage {
  private readonly profileService = inject(LawyerProfileService);

  protected readonly profile = this.profileService.profile;
  protected readonly stars = [1, 2, 3, 4, 5] as const;

  protected readonly verificationBadgeText = computed(() => {
    const status: VerificationStatus = this.profile().verificationStatus;
    switch (status) {
      case 'approved':
        return 'محامٍ موثّق';
      case 'pending':
        return 'قيد المراجعة';
      case 'needs_correction':
        return 'مطلوب تصحيح';
      case 'rejected':
        return 'مرفوض';
      default:
        return 'غير موثّق';
    }
  });

  protected onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.profileService.updateAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }
}
