import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LawyerProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-lawyer-verification',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './verification.page.html',
})
export class VerificationPage {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly profileService = inject(LawyerProfileService);
  private readonly router = inject(Router);

  private readonly current = this.profileService.profile();

  protected readonly barCardFile = signal<string | null>(null);
  protected readonly nationalIdFile = signal<string | null>(null);
  protected readonly personalPhotoFile = signal<string | null>(null);

  protected readonly form = this.fb.group({
    fullName: [this.current.fullName, [Validators.required]],
    area: [this.current.area, [Validators.required]],
    specializations: [this.current.specializations, [Validators.required]],
    experienceYears: [this.current.experienceYears, [Validators.required, Validators.min(0)]],
  });

  protected onFileChange(
    event: Event,
    target: 'barCard' | 'nationalId' | 'personalPhoto',
  ): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (target === 'barCard') this.barCardFile.set(file.name);
    else if (target === 'nationalId') this.nationalIdFile.set(file.name);
    else this.personalPhotoFile.set(file.name);
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    this.profileService.submitVerification({
      fullName: value.fullName,
      area: value.area,
      specializations: value.specializations,
      experienceYears: Number(value.experienceYears),
      barCardName: this.barCardFile(),
      nationalIdName: this.nationalIdFile(),
      personalPhotoName: this.personalPhotoFile(),
    });

    this.router.navigateByUrl('/lawyer/profile/verification-status');
  }
}
