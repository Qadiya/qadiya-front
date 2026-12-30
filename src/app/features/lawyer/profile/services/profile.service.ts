import { Injectable, signal } from '@angular/core';
import { LawyerProfileData } from '../models/profile.model';

const INITIAL_PROFILE: LawyerProfileData = {
  fullName: 'عمر فؤاد',
  email: 'omar.fouad@example.com',
  mobile: '010 0000 0142',
  governorate: 'القاهرة',
  area: 'مدينة نصر، القاهرة',
  specializations: 'مدني وعقاري',
  experienceYears: 8,
  avatarUrl: 'images/lawyer-avatar.png',
  rating: 4.8,
  reviewsCount: 12,
  verificationStatus: 'approved',
  services: [
    {
      id: 'srv-1',
      title: 'مراجعة عقد عمل',
      durationMinutes: 30,
      method: 'ONLINE',
      price: 500,
      isAvailable: true,
    },
    {
      id: 'srv-2',
      title: 'استشارة نزاع عقاري',
      durationMinutes: 45,
      method: 'OFFLINE',
      price: 750,
      isAvailable: true,
    },
  ],
  verification: {
    requestNumber: 'V-1042',
    submittedAtLabel: '16 ديسمبر 2026',
    status: 'pending',
    documents: {
      personalPhotoName: 'الصورة الشخصية',
      nationalIdName: 'إثبات الهوية',
      barCardName: 'بطاقة نقابة المحامين',
    },
  },
};

@Injectable({ providedIn: 'root' })
export class LawyerProfileService {
  private readonly _profile = signal<LawyerProfileData>(INITIAL_PROFILE);

  readonly profile = this._profile.asReadonly();

  updateProfile(patch: Partial<LawyerProfileData>): void {
    this._profile.update((current) => ({ ...current, ...patch }));
  }

  updateAvatar(avatarUrl: string): void {
    this._profile.update((current) => ({ ...current, avatarUrl }));
  }

  submitVerification(payload: {
    fullName: string;
    area: string;
    specializations: string;
    experienceYears: number;
    barCardName: string | null;
    nationalIdName: string | null;
    personalPhotoName: string | null;
  }): void {
    this._profile.update((current) => ({
      ...current,
      fullName: payload.fullName,
      area: payload.area,
      specializations: payload.specializations,
      experienceYears: payload.experienceYears,
      verificationStatus: 'pending',
      verification: {
        ...current.verification,
        status: 'pending',
        submittedAtLabel: 'اليوم',
        documents: {
          barCardName: payload.barCardName ?? current.verification.documents.barCardName,
          nationalIdName: payload.nationalIdName ?? current.verification.documents.nationalIdName,
          personalPhotoName:
            payload.personalPhotoName ?? current.verification.documents.personalPhotoName,
        },
      },
    }));
  }
}
