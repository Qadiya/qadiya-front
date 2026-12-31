import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { APP_CONFIG } from '@core/config/app-config';
import {
  AuthResponse,
  ForgotPasswordDto,
  LoginDto,
  RegisterDto,
  RegisterResponse,
  ResetPasswordDto,
  User,
  VerifyOtpDto,
} from '@core/models';
import { Observable, mergeMap, of, throwError, timer } from 'rxjs';

export const MOCK_OTP = '123456';

interface MockAccount {
  password: string;
  user: User;
}

const MOCK_ACCOUNTS: MockAccount[] = [
  mockAccount('client@test.com', '01012345678', 'client', 'عميل تجريبي'),
  mockAccount('lawyer@test.com', '01112345678', 'lawyer', 'عمر فؤاد', 'approved'),
  mockAccount('pending-lawyer@test.com', '01212345678', 'lawyer', 'محامي قيد المراجعة', 'pending'),
  mockAccount('admin@test.com', '01512345678', 'admin', 'مدير النظام'),
];

function mockAccount(
  email: string,
  mobile: string,
  role: User['role'],
  fullName: string,
  verificationStatus?: User['verificationStatus'],
): MockAccount {
  return {
    password: 'Test@1234',
    user: {
      id: `mock-${role}-${mobile}`,
      fullName,
      email,
      mobile,
      role,
      isEmailVerified: true,
      isActive: true,
      createdAt: '2026-01-01T00:00:00.000Z',
      ...(role === 'lawyer' ? { verificationStatus } : {}),
    },
  };
}

const normalizeMobile = (v: string) => v.replace(/^(\+20|0020)/, '0').trim();

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${APP_CONFIG.apiUrl}/auth`;

  login(dto: LoginDto): Observable<AuthResponse> {
    if (APP_CONFIG.useMockApi) return this.mockLogin(dto);
    return this.http.post<AuthResponse>(`${this.base}/login`, dto);
  }

  register(dto: RegisterDto): Observable<RegisterResponse> {
    if (APP_CONFIG.useMockApi) return this.mockRegister(dto);
    return this.http.post<RegisterResponse>(`${this.base}/register`, this.toRegisterBody(dto));
  }

  verifyOtp(dto: VerifyOtpDto): Observable<void> {
    if (APP_CONFIG.useMockApi) {
      return dto.code === MOCK_OTP ? mockOk(undefined) : mockFail(400, 'كود التأكيد غير صحيح');
    }
    return this.http.post<void>(`${this.base}/verify-otp`, dto);
  }

  resendOtp(email: string): Observable<void> {
    if (APP_CONFIG.useMockApi) return mockOk(undefined);
    return this.http.post<void>(`${this.base}/resend-otp`, { email });
  }

  forgotPassword(dto: ForgotPasswordDto): Observable<void> {
    if (APP_CONFIG.useMockApi) return mockOk(undefined);
    return this.http.post<void>(`${this.base}/forgot-password`, dto);
  }

  resetPassword(dto: ResetPasswordDto): Observable<void> {
    if (APP_CONFIG.useMockApi) {
      return dto.code === MOCK_OTP ? mockOk(undefined) : mockFail(400, 'كود التأكيد غير صحيح');
    }
    return this.http.post<void>(`${this.base}/reset-password`, dto);
  }


 startSocialLogin(provider: 'google' | 'apple', role?: 'lawyer' | 'client'): boolean {
  if (APP_CONFIG.useMockApi) return false;
  const query = role ? `?role=${role}` : '';
  window.location.assign(`${this.base}/${provider}${query}`);
  return true;
}

  // ---------- helpers ----------

  private mockLogin(dto: LoginDto): Observable<AuthResponse> {
    const id = dto.identifier.trim().toLowerCase();
    const account = MOCK_ACCOUNTS.find(
      (a) => a.user.email === id || a.user.mobile === normalizeMobile(id),
    );
    if (!account || account.password !== dto.password) {
      return mockFail(401, 'بيانات الدخول غير صحيحة');
    }
    return mockOk({
      accessToken: `mock-access-token-${account.user.role}`,
      refreshToken: `mock-refresh-token-${account.user.role}`,
      user: account.user,
    });
  }

  private mockRegister(dto: RegisterDto): Observable<RegisterResponse> {
    const email = dto.email.trim().toLowerCase();
    if (MOCK_ACCOUNTS.some((a) => a.user.email === email)) {
      return mockFail(409, 'هذا البريد الإلكتروني مسجّل بالفعل');
    }
    const account = mockAccount(
      email,
      normalizeMobile(dto.mobile),
      dto.role,
      dto.fullName,
      dto.role === 'lawyer' ? 'pending' : undefined,
    );
    account.password = dto.password;
    MOCK_ACCOUNTS.push(account);
    return mockOk({ email });
  }

  private toRegisterBody(dto: RegisterDto): RegisterDto | FormData {
    if (!dto.barCard) return dto;
    const form = new FormData();
    const { barCard, ...rest } = dto;
    Object.entries(rest).forEach(([k, v]) => form.append(k, String(v)));
    form.append('barCard', barCard);
    return form;
  }
}

function mockOk<T>(value: T): Observable<T> {
  return timer(APP_CONFIG.mockDelayMs).pipe(mergeMap(() => of(value)));
}

function mockFail(status: number, message: string): Observable<never> {
  return timer(APP_CONFIG.mockDelayMs).pipe(
    mergeMap(() => throwError(() => new HttpErrorResponse({ status, error: { message } }))),
  );
}
