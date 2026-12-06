# VNPCCC — Core/Console localization (draft)

Target: Vietnamese (vi) and Taiwan Traditional Chinese (zh-TW), while preserving upstream languages and Login V2.
Base: the working v4.21.0 Login V2 fork. Do not merge or deploy until the checklist passes.

## Status
- [x] Login V2: existing 329-key catalogs.
- [x] Notification email/SMS: 10 templates, 55 fields per new locale; template variable parity checked.
- [x] Legacy Login V1: 429 fields per locale translated, template placeholders checked; embedding/runtime tests pending.
- [ ] Core messages: complete vi.yaml and zh-TW.yaml against English.
- [ ] Angular Console (including self-service): complete vi.json and zh-TW.json against English (2076 keys at baseline). Draft catalogs now cover 106 keys per locale including navigation, common labels, first 40 user keys and native language names; intentionally incomplete.
- [ ] Console locale selection: inspect all uses of supportedLanguagesRegexp; use exact canonical matches and preserve regional Chinese tags, including browser fallback and user profile preferences. Initial resolver implemented, other consumers and tests pending.
- [ ] Country-name display: verify viable localized country data or deliberate fallback.
- [ ] Core supported/allowed languages: verify both locale files are embedded, and set/update restrictions and default language via supported APIs.
- [ ] Login V2: verify Core restrictions, dropdown and request locale agree; preserve deliberate restrictions rather than bypassing them.
- [ ] Test notification rendering, Core errors, V1 login, Console/self-service and V2 with Google sign-in.
- [ ] CI: run strict catalog checker, build both platform images, verify matching tags, smoke test before publishing and deploying.
- [ ] Scheduled sync: integrate Core build dispatch with existing release-rebase workflow after tests; ensure gate runs before advancing/publishing both images.

## Source namespaces
- internal/api/ui/login/static/i18n: file names determine Core supported locales via internal/i18n/languages.go.
- internal/static/i18n: API/backend errors.
- internal/notification/static/i18n: notification templates.
- console/src/assets/i18n: Angular Console catalogs.
- apps/login/locales: Login V2 catalogs.

Run the draft checker with Python 3 and PyYAML: `python .github/scripts/vnpccc-check-core-locales.py`.
It checks file/key/placeholder parity; it is not a linguistic review or a functional test.
The draft Core workflow is intentionally gated and runs only on the release-pinned vnpccc-i18n branch.
No Core image has been built or published. Do not add empty English copies as Vietnamese or Traditional Chinese.
Do not deploy this draft.
