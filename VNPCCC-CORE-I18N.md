# VNPCCC — Core and Console localization

Target: Vietnamese (vi) and Taiwan Traditional Chinese (zh-TW), preserving upstream languages. Base: v4.21.0.

## Catalog status
| Namespace | Keys per locale | Status |
|---|---:|---|
| Login V2 | 329 | Complete |
| Login V1 | 429 | Complete |
| Notifications | 55 | Complete |
| Console and self-service | 2080 | Complete |
| Core errors and audit events | 1018 | Complete |
| Total | 3911 | Complete |

Static parity verified for all five namespaces (no missing/extra keys, empty values relative to reference, or mismatched placeholders/HTML tags). The upstream English Core had two Errors.Instance mapping blocks; the latter silently shadowed AlreadyExists and NotChanged in PyYAML. Consolidated them into a single block, retaining the detailed NotFound message and both other keys. All three catalogs now contain 1018 distinct Core keys. Technical acronyms, product names and language self-names may remain unchanged.

## Integration
- Core reads supported languages from embedded legacy Login V1 locale file names; both locale files now exist.
- Console language labels and canonical browser/profile locale resolution are implemented.
- Login V2 uses a shared allowed-language intersection that preserves Core restrictions and normalizes locale codes.
- Legacy external registration offers native Vietnamese and Traditional Chinese labels.
- Angular locale data registered; Vietnamese country data registered. Traditional Chinese country-list display remains to verify.
- Tests added for Core embedded catalogs and Login V2 restriction handling.

## Release gate
Run `python .github/scripts/vnpccc-check-core-locales.py` with Python 3 and PyYAML.
The workflow runs validation/compilation on the feature branch but does not push Core images from it. Publishing is restricted to vnpccc-i18n. Before merging or deploying, verify CI, validate the actual Console/self-service and login flows (including Google), check country labels, review translations linguistically, and integrate the Core build dispatch with scheduled upstream sync. Do not deploy until both matching Core/Login images are validated.

Target images (not published by the feature branch):
- ghcr.io/tq89/zitadel:v4.21.0
- ghcr.io/tq89/zitadel-login:v4.21.0
