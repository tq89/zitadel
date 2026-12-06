import { Injectable } from '@angular/core';
import { LabelPolicy } from '../proto/generated/zitadel/policy_pb';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'labelPolicyOnSignout';

type Branding = Pick<LabelPolicy.AsObject, 'logoUrl' | 'logoUrlDark' | 'iconUrl' | 'iconUrlDark'>;

@Injectable({ providedIn: 'root' })
export class SignoutBrandingService {
  private current?: Branding;

  constructor(private readonly storage: StorageService) {}

  public update(policy?: LabelPolicy.AsObject): void {
    this.current = policy && this.logoURLs(policy);
  }

  public save(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
      if (this.current) {
        this.storage.setItem(STORAGE_KEY, this.current);
      } else {
        this.storage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Signing out must also work when browser storage is unavailable.
    }
  }

  public restore(): Branding | null {
    try {
      const snapshot = this.storage.getItem<Branding>(STORAGE_KEY);
      if (snapshot) {
        return snapshot;
      }

      const legacy = localStorage.getItem(STORAGE_KEY);
      if (legacy) {
        localStorage.removeItem(STORAGE_KEY);
        const branding = JSON.parse(legacy) as Branding | null;
        if (branding && typeof branding === 'object') {
          const logos = this.logoURLs(branding);
          this.storage.setItem(STORAGE_KEY, logos);
          return logos;
        }
      }
    } catch {
      // Malformed or unavailable storage falls back to the built-in logo.
    }
    return null;
  }

  private logoURLs({ logoUrl, logoUrlDark, iconUrl, iconUrlDark }: Branding): Branding {
    return { logoUrl, logoUrlDark, iconUrl, iconUrlDark };
  }
}
