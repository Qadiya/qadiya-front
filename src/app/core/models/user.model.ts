import { Role } from './role.model';


export type VerificationStatus =
  | 'not_submitted'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'needs_correction';

export interface User {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  role: Role;
  image?: string | null;
  location?: string | null;
  isEmailVerified: boolean;
  isActive: boolean;
  createdAt: string;
  /** للمحامي فقط */
  verificationStatus?: VerificationStatus;
}
