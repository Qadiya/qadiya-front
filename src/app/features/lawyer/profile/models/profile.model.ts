import { VerificationStatus } from '@core/models';

export interface LawyerServiceSummary {
  id: string;
  title: string;
  durationMinutes: number;
  method: 'ONLINE' | 'OFFLINE';
  price: number;
  isAvailable: boolean;
}

export interface VerificationSubmission {
  requestNumber: string;
  submittedAtLabel: string;
  status: VerificationStatus;
  correctionNote?: string | null;
  rejectionReason?: string | null;
  documents: {
    barCardName: string | null;
    nationalIdName: string | null;
    personalPhotoName: string | null;
  };
}

export interface LawyerProfileData {
  fullName: string;
  email: string;
  mobile: string;
  governorate: string;
  area: string;
  specializations: string;
  experienceYears: number;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  verificationStatus: VerificationStatus;
  services: LawyerServiceSummary[];
  verification: VerificationSubmission;
}
