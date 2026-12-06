package i18n

import (
	"strings"
	"testing"

	"golang.org/x/text/language"
)

func TestVNPCCCLocales(t *testing.T) {
	MustLoadSupportedLanguagesFromDir()
	for _, tc := range []struct {
		locale string
		login  string
		core   string
		mail   string
	}{
		{"vi", "Chào mừng bạn trở lại!", "Đã xảy ra lỗi nội bộ", "Đặt lại mật khẩu"},
		{"zh-TW", "歡迎回來！", "發生內部錯誤", "重設密碼"},
	} {
		t.Run(tc.locale, func(t *testing.T) {
			tag := language.Make(tc.locale)
			found := false
			for _, supported := range SupportedLanguages() {
				if supported == tag {
					found = true
					break
				}
			}
			if !found {
				t.Fatalf("Core did not embed supported locale %s", tc.locale)
			}
			login := NewLoginTranslator(language.English, []language.Tag{tag, language.English}, "lang")
			if got := login.LocalizeWithoutArgs("Login.Title", tc.locale); got != tc.login {
				t.Errorf("Login: got %q, want %q", got, tc.login)
			}
			core := NewZitadelTranslator(language.English)
			if got := core.LocalizeWithoutArgs("Errors.Internal", tc.locale); got != tc.core {
				t.Errorf("Core: got %q, want %q", got, tc.core)
			}
			mail := NewNotificationTranslator(language.English, []language.Tag{tag, language.English})
			if got := mail.LocalizeWithoutArgs("PasswordReset.Subject", tc.locale); got != tc.mail {
				t.Errorf("Mail: got %q, want %q", got, tc.mail)
			}
			if got := mail.Localize("PasswordReset.Greeting", map[string]interface{}{"DisplayName": "VNPCCC"}, tc.locale); !strings.Contains(got, "VNPCCC") {
				t.Errorf("Mail template variable was not rendered: %q", got)
			}
		})
	}
}
