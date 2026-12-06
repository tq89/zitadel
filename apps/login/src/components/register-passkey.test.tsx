import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { RegisterPasskey } from "./register-passkey";

const push = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/lib/actions/passkeys", () => ({
  registerPasskeyLink: vi.fn(),
  verifyPasskeyRegistration: vi.fn(),
}));

describe("RegisterPasskey", () => {
  let registerPasskeyLink: any;
  let verifyPasskeyRegistration: any;
  let createCredential: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    vi.clearAllMocks();
    vi.stubGlobal("isSecureContext", true);
    vi.stubGlobal("PublicKeyCredential", function PublicKeyCredential() {});
    Object.defineProperty(navigator, "userActivation", {
      configurable: true,
      value: { isActive: false },
    });
    const actions = await import("@/lib/actions/passkeys");
    registerPasskeyLink = vi.mocked(actions.registerPasskeyLink);
    verifyPasskeyRegistration = vi.mocked(actions.verifyPasskeyRegistration);

    registerPasskeyLink.mockResolvedValue({
      passkeyId: "passkey-1",
      publicKeyCredentialCreationOptions: {
        publicKey: {
          rp: { id: window.location.hostname, name: "VNPCCC" },
          challenge: "Y2hhbGxlbmdl",
          user: { id: "dXNlcg", name: "user", displayName: "User" },
          excludeCredentials: [{ type: "public-key", id: "-_8" }],
          authenticatorSelection: { userVerification: "required", residentKey: "preferred" },
        },
      },
    });
    verifyPasskeyRegistration.mockResolvedValue({ loginName: "user@example.com" });

    const buffer = new Uint8Array([1, 2, 3]).buffer;
    createCredential = vi.fn().mockResolvedValue({
      id: "cred-1",
      type: "public-key",
      rawId: buffer,
      response: { attestationObject: buffer, clientDataJSON: buffer },
    });
    Object.defineProperty(navigator, "credentials", {
      configurable: true,
      value: { create: createCredential },
    });
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "credentials");
    Reflect.deleteProperty(navigator, "userActivation");
  });

  async function prepare() {
    fireEvent.click(screen.getByTestId("submit-button"));
    await screen.findByRole("button", { name: "create" });
  }

  test("uses the emailed code instead of a session in the browser", async () => {
    render(<RegisterPasskey sessionId="session-1" userId="user-1" code="code" codeId="code-id" isPrompt={false} />);

    expect(registerPasskeyLink).not.toHaveBeenCalled();
    await prepare();
    expect(createCredential).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "create" }));
    await waitFor(() => expect(verifyPasskeyRegistration).toHaveBeenCalled());

    expect(registerPasskeyLink).toHaveBeenCalledWith({ userId: "user-1", code: "code", codeId: "code-id" });
    expect(verifyPasskeyRegistration).toHaveBeenCalledWith(
      expect.objectContaining({ passkeyId: "passkey-1", sessionId: undefined, userId: "user-1" }),
    );
    // the sign-in continues with the code's user, not with the session in the browser
    await waitFor(() => expect(push).toHaveBeenCalled());
    const url = new URLSearchParams(push.mock.calls[0][0].split("?")[1]);
    expect(url.get("sessionId")).toBeNull();
    expect(url.get("userId")).toBe("user-1");
    expect(url.get("loginName")).toBe("user@example.com");
  });

  test("uses the session when there is no code", async () => {
    render(<RegisterPasskey sessionId="session-1" isPrompt={false} />);

    Object.defineProperty(navigator, "userActivation", { configurable: true, value: { isActive: true } });
    fireEvent.click(screen.getByTestId("submit-button"));

    await waitFor(() => expect(verifyPasskeyRegistration).toHaveBeenCalled());

    expect(registerPasskeyLink).toHaveBeenCalledWith({ sessionId: "session-1" });
    expect(verifyPasskeyRegistration).toHaveBeenCalledWith(
      expect.objectContaining({
        sessionId: "session-1",
        passkeyId: "passkey-1",
        publicKeyCredential: {
          id: "cred-1",
          type: "public-key",
          rawId: "AQID",
          response: { attestationObject: "AQID", clientDataJSON: "AQID" },
        },
      }),
    );
    await waitFor(() => expect(push).toHaveBeenCalled());
    expect(new URLSearchParams(push.mock.calls[0][0].split("?")[1]).get("sessionId")).toBe("session-1");
  });

  test("shows the error and stays on the page when the verification is rejected", async () => {
    verifyPasskeyRegistration.mockResolvedValue({ error: "Second factor required", errorKey: "secondFactorRequired" });

    render(<RegisterPasskey sessionId="session-1" isPrompt={false} />);

    await prepare();
    fireEvent.click(screen.getByRole("button", { name: "create" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("secondFactorRequired");
    expect(push).not.toHaveBeenCalled();
  });

  test.each([
    ["NotAllowedError", "cancelled"],
    ["InvalidStateError", "alreadyRegistered"],
    ["SecurityError", "invalidDomain"],
    ["NotSupportedError", "authenticatorUnavailable"],
    ["UnknownError", "createFailed"],
  ])("handles %s and reuses the email registration for retry", async (name, key) => {
    createCredential.mockRejectedValueOnce(new DOMException("Browser-specific message", name));
    render(<RegisterPasskey userId="user-1" code="code" codeId="code-id" isPrompt={false} />);

    await prepare();
    fireEvent.click(screen.getByRole("button", { name: "create" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(`errors.${key}`);
    expect(verifyPasskeyRegistration).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "create" }));
    await waitFor(() => expect(verifyPasskeyRegistration).toHaveBeenCalledTimes(1));
    expect(registerPasskeyLink).toHaveBeenCalledTimes(1);
    const { publicKey } = createCredential.mock.calls[1][0];
    expect(new TextDecoder().decode(publicKey.challenge)).toBe("challenge");
    expect(new TextDecoder().decode(publicKey.user.id)).toBe("user");
    expect(Array.from(new Uint8Array(publicKey.excludeCredentials[0].id))).toEqual([251, 255]);
    expect(publicKey.authenticatorSelection).toEqual({ userVerification: "required", residentKey: "preferred" });
  });

  test("rejects an RP ID for the internal proxy host", async () => {
    const response = await registerPasskeyLink();
    response.publicKeyCredentialCreationOptions.publicKey.rp.id = "login-internal.example";
    registerPasskeyLink.mockClear();
    render(<RegisterPasskey sessionId="session-1" isPrompt={false} />);

    fireEvent.click(screen.getByTestId("submit-button"));
    expect(await screen.findByRole("alert")).toHaveTextContent("errors.invalidDomain");
    expect(createCredential).not.toHaveBeenCalled();
    expect(verifyPasskeyRegistration).not.toHaveBeenCalled();
  });

  test("does not consume an emailed code when WebAuthn is unavailable", async () => {
    vi.stubGlobal("PublicKeyCredential", undefined);
    render(<RegisterPasskey userId="user-1" code="code" codeId="code-id" isPrompt={false} />);

    fireEvent.click(screen.getByTestId("submit-button"));
    expect(await screen.findByRole("alert")).toHaveTextContent("errors.unsupportedBrowser");
    expect(registerPasskeyLink).not.toHaveBeenCalled();
  });
});
