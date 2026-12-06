import "server-only";

import { matchLanguage } from "@/lib/i18n";

/**
 * Authentication utility functions that don't require server actions
 */

/**
 * Compare two identifiers (loginname, email, phone) case insensitively.
 *
 * User lookup is performed with EQUALS_IGNORE_CASE, so any follow up check that
 * verifies *which* identifier the user was found by has to ignore case as well.
 * Otherwise entering "Jackson@example.com" for the user "jackson@example.com"
 * resolves the user but is then rejected as unknown.
 */
export function equalsIgnoreCase(a: string | undefined, b: string | undefined): boolean {
  if (a === undefined || b === undefined) {
    return false;
  }
  return a.toLowerCase() === b.toLowerCase();
}

/**
 * Check if a language code is valid (supported by the login UI)
 */
export function isValidLanguage(code: string): boolean {
  return matchLanguage(code) !== null;
}

/**
 * Extract the canonical locale from ui_locales, retaining regional variants.
 */
export function getValidLocaleFromUILocales(uiLocales: string[] | undefined): string | null {
  for (const locale of uiLocales ?? []) {
    const match = matchLanguage(locale);
    if (match) return match;
  }
  return null;
}

/**
 * Validate authentication request parameters
 */
export function validateAuthRequest(searchParams: URLSearchParams): string | null {
  const oidcRequestId = searchParams.get("authRequest");
  const samlRequestId = searchParams.get("samlRequest");

  const requestId =
    searchParams.get("requestId") ??
    (oidcRequestId ? `oidc_${oidcRequestId}` : samlRequestId ? `saml_${samlRequestId}` : undefined);

  return requestId || null;
}

/**
 * Check if request is an RSC request
 */
export function isRSCRequest(searchParams: URLSearchParams): boolean {
  return searchParams.has("_rsc");
}
