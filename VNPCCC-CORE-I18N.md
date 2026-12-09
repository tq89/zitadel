# VNPCCC — Core and Console localization

Vietnamese (vi) and Taiwan Traditional Chinese (zh-TW) catalogs for Core, Console, Login, and email on the VNPCCC fork.

## Catalog status
| Namespace | Keys per locale | Status |
|---|---:|---|
| Login V2 | 341 | Complete |
| Login V1 | 429 | Complete |
| Notifications | 55 | Complete |
| Console and self-service | 2080 | Complete |
| Core errors and audit events | 1021 | Complete |
| Total | 3926 | Complete |

Static parity verified for all five namespaces (no missing/extra keys, empty values relative to reference, or mismatched placeholders/HTML tags). The upstream English Core had two Errors.Instance mapping blocks; the latter silently shadowed AlreadyExists and NotChanged in PyYAML. Consolidated them into a single block, retaining the detailed NotFound message and both other keys. All three catalogs now contain 1021 distinct Core keys. Technical acronyms, product names and language self-names may remain unchanged.

## Integration
- Core reads supported languages from embedded legacy Login V1 locale file names; both locale files now exist.
- Console language labels and canonical browser/profile locale resolution are implemented.
- Login V2 uses a shared allowed-language intersection that preserves Core restrictions and normalizes locale codes.
- Legacy external registration offers native Vietnamese and Traditional Chinese labels.
- Angular locale data registered; Vietnamese country data registered. Traditional Chinese country-list display remains to verify.
- Tests added for Core embedded catalogs and Login V2 restriction handling.

## Release gate
Run `python .github/scripts/vnpccc-check-core-locales.py` with Python 3 and PyYAML.
After the project owner authorizes an image release, run `vnpccc-main-images.yml` manually. It verifies all five catalogs, tests the embedded locales, and builds both images from the same `main` commit. It publishes GitHub Container Registry tags of the form `main-<12-character commit SHA>` for `linux/amd64`.

- `ghcr.io/tq89/zitadel:main-<12-character commit SHA>`
- `ghcr.io/tq89/zitadel-login:main-<12-character commit SHA>`

The release-based `vnpccc-i18n` workflows continue to publish release-version tags.
