import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LawyerProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-edit-lawyer-profile',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-profile.page.html',
})
export class EditProfilePage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly profileService = inject(LawyerProfileService);
  private readonly router = inject(Router);

  private readonly current = this.profileService.profile();

  protected readonly showPasswordBox = signal(false);
  protected readonly passwordSavedMessage = signal<string | null>(null);

  protected readonly form = this.fb.group({
    fullName: [this.current.fullName, [Validators.required]],
    email: [this.current.email, [Validators.required, Validators.email]],
    mobile: [this.current.mobile, [Validators.required]],
    governorate: [this.current.governorate, [Validators.required]],
    specializations: [this.current.specializations, [Validators.required]],
    experienceYears: [this.current.experienceYears, [Validators.required, Validators.min(0)]],
  });

  protected readonly passwordForm = this.fb.group({
    currentPassword: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
  });

  protected togglePasswordBox(): void {
    this.showPasswordBox.update((open) => !open);
    this.passwordSavedMessage.set(null);
  }

  protected savePassword(): void {
    if (this.passwordForm.invalid) return;
    this.passwordForm.reset();
    this.showPasswordBox.set(false);
    this.passwordSavedMessage.set('تم تحديث كلمة المرور بنجاح.');
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.profileService.updateProfile({
      fullName: value.fullName,
      email: value.email,
      mobile: value.mobile,
      governorate: value.governorate,
      specializations: value.specializations,
      experienceYears: Number(value.experienceYears),
    });

    this.router.navigateByUrl('/lawyer/profile');
  }
}
