import { RegisterableRole } from './role.model';
import { User } from './user.model';

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}

export interface LoginDto {
 
  identifier: string;
  password: string;
}

export interface RegisterDto {
  role: RegisterableRole;
  fullName: string;
  email: string;
  mobile: string;
  password: string;

  barCard?: File | null;
}

export interface RegisterResponse {
  email: string;
}

export interface VerifyOtpDto {
  email: string;
  code: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  email: string;
  code: string;
  newPassword: string;
}
