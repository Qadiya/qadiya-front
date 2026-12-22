import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AUTH_ROUTES_PATHS, ROLE_HOME } from '@core/constants/routes.constants';
import { STORAGE_KEYS } from '@core/constants/storage-keys';
import { AuthResponse, User } from '@core/models';
import { StorageService } from './storage.service';
import { TokenService } from './token.service';

/**
 * حالة الجلسة (المستخدم الحالي + التوكن).
 * مفيهوش HTTP: الـ API calls في AuthApiService، والصفحة بتنادي setSession() بعد النجاح.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storage = inject(StorageService);
  private readonly tokens = inject(TokenService);
  private readonly router = inject(Router);

  private readonly _user = signal<User | null>(this.restoreUser());

  readonly currentUser = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null && this.tokens.accessToken() !== null);
  readonly role = computed(() => (this.isAuthenticated() ? this._user()!.role : null));
  readonly isVerifiedLawyer = computed(() => {
    const user = this._user();
    return this.isAuthenticated() && user?.role === 'lawyer' && user.verificationStatus === 'approved';
  });

  readonly homeRoute = computed(() => {
    const role = this.role();
    return role ? ROLE_HOME[role] : AUTH_ROUTES_PATHS.login;
  });

  setSession(res: AuthResponse): void {
    this.tokens.set(res.accessToken, res.refreshToken);
    this.storage.setJson(STORAGE_KEYS.user, res.user);
    this._user.set(res.user);
  }


  updateUser(patch: Partial<User>): void {
    const user = this._user();
    if (!user) return;
    const updated = { ...user, ...patch };
    this.storage.setJson(STORAGE_KEYS.user, updated);
    this._user.set(updated);
  }

  logout(redirect = true): void {
    this.tokens.clear();
    this.storage.remove(STORAGE_KEYS.user);
    this._user.set(null);
    if (redirect) this.router.navigateByUrl(AUTH_ROUTES_PATHS.login);
  }

  private restoreUser(): User | null {
    if (!this.tokens.accessToken()) return null;
    return this.storage.getJson<User>(STORAGE_KEYS.user);
  }
}
