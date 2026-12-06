import { BehaviorSubject } from 'rxjs';
import { LabelPolicy } from 'src/app/proto/generated/zitadel/policy_pb';
import { GrpcAuthService } from 'src/app/services/grpc-auth.service';
import { SignoutBrandingService } from 'src/app/services/signout-branding.service';
import { StorageService } from 'src/app/services/storage.service';
import { SignedoutComponent } from './signedout.component';

describe('SignedoutComponent', () => {
  const key = 'labelPolicyOnSignout';
  const authService = { labelPolicyLoading$: new BehaviorSubject(true) } as GrpcAuthService;
  const storage = new StorageService();
  const mockBranding = { logoUrl: '/light.svg', logoUrlDark: '/dark.svg' } as LabelPolicy.AsObject;

  function openSignedoutPage() {
    return new SignedoutComponent(authService, new SignoutBrandingService(storage));
  }

  afterEach(() => {
    localStorage.removeItem('theme');
    localStorage.removeItem(key);
    storage.removeItem(key);
  });

  for (const theme of ['light', 'dark']) {
    it(`restores the ${theme} logo on return and after a reload`, () => {
      localStorage.setItem('theme', `${theme}-theme`);
      const branding = new SignoutBrandingService(storage);
      branding.update(mockBranding);
      branding.save();

      expect(openSignedoutPage().logos[0]).toBe(`/${theme}.svg`);
      expect(openSignedoutPage().logos[0]).toBe(`/${theme}.svg`);
    });
  }

  it('uses the other custom logo if loading the preferred asset fails', () => {
    localStorage.setItem('theme', 'dark-theme');
    localStorage.setItem(key, JSON.stringify(mockBranding));
    const page = openSignedoutPage();
    expect(page.logos[page.logoIndex]).toBe('/dark.svg');

    page.useNextLogo();
    expect(page.logos[page.logoIndex]).toBe('/light.svg');
    expect(openSignedoutPage().logos[0]).toBe('/dark.svg');
  });

  it('falls back when legacy storage contains malformed JSON', () => {
    localStorage.setItem('theme', 'light-theme');
    localStorage.setItem(key, 'undefined');
    expect(openSignedoutPage().logos[0]).toBe('./assets/images/zitadel-logo-dark.svg');
  });

  it('clears an old organization logo when signing out without an active policy', () => {
    const branding = new SignoutBrandingService(storage);
    branding.update(mockBranding);
    branding.save();
    branding.update();
    branding.save();

    expect(openSignedoutPage().logos).toEqual(['./assets/images/zitadel-logo-light.svg']);
  });
});
