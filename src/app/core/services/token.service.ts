import { Injectable, inject, signal } from '@angular/core';
import { STORAGE_KEYS } from '@core/constants/storage-keys';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly storage = inject(StorageService);

  private readonly _accessToken = signal<string | null>(this.storage.get(STORAGE_KEYS.accessToken));
  readonly accessToken = this._accessToken.asReadonly();

  get refreshToken(): string | null {
    return this.storage.get(STORAGE_KEYS.refreshToken);
  }

  set(accessToken: string, refreshToken?: string): void {
    this.storage.set(STORAGE_KEYS.accessToken, accessToken);
    this._accessToken.set(accessToken);
    if (refreshToken) this.storage.set(STORAGE_KEYS.refreshToken, refreshToken);
  }

  clear(): void {
    this.storage.remove(STORAGE_KEYS.accessToken);
    this.storage.remove(STORAGE_KEYS.refreshToken);
    this._accessToken.set(null);
  }
}
