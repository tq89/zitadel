import { Component } from '@angular/core';
import { GrpcAuthService } from 'src/app/services/grpc-auth.service';
import { SignoutBrandingService } from 'src/app/services/signout-branding.service';

@Component({
  selector: 'cnsl-signedout',
  templateUrl: './signedout.component.html',
  styleUrls: ['./signedout.component.scss'],
  standalone: false,
})
export class SignedoutComponent {
  public readonly logos: string[];
  public logoIndex = 0;

  constructor(authService: GrpcAuthService, signoutBranding: SignoutBrandingService) {
    const dark = localStorage.getItem('theme') !== 'light-theme';
    const branding = signoutBranding.restore();
    const candidates = dark
      ? [branding?.logoUrlDark, branding?.logoUrl, branding?.iconUrlDark, branding?.iconUrl]
      : [branding?.logoUrl, branding?.logoUrlDark, branding?.iconUrl, branding?.iconUrlDark];
    const fallback = dark ? './assets/images/zitadel-logo-light.svg' : './assets/images/zitadel-logo-dark.svg';
    this.logos = [
      ...new Set(candidates.filter((url): url is string => typeof url === 'string' && url.length > 0)),
      fallback,
    ];
    authService.labelPolicyLoading$.next(false);
  }

  public useNextLogo(): void {
    this.logoIndex = Math.min(this.logoIndex + 1, this.logos.length - 1);
  }
}
