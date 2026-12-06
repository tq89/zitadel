"use client";

import { coerceToArrayBuffer, coerceToBase64Url } from "@/helpers/base64";
import { registerPasskeyLink, verifyPasskeyRegistration } from "@/lib/actions/passkeys";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { FormEvent, useCallback, useRef, useState } from "react";
import { Alert } from "./alert";
import { BackButton } from "./back-button";
import { Button, ButtonVariants } from "./button";
import { Spinner } from "./spinner";
import { Translated } from "./translated";

type CreationOptionsJSON = Omit<PublicKeyCredentialCreationOptions, "challenge" | "user" | "excludeCredentials"> & {
  challenge: string;
  user: Omit<PublicKeyCredentialUserEntity, "id"> & { id: string };
  excludeCredentials?: (Omit<PublicKeyCredentialDescriptor, "id"> & { id: string })[];
};

type PendingRegistration = {
  id: string;
  publicKey: PublicKeyCredentialCreationOptions;
};

function creationError(error: unknown) {
  if (typeof error === "object" && error !== null && "name" in error) {
    switch (error.name) {
      case "NotAllowedError":
      case "AbortError":
        return "cancelled";
      case "InvalidStateError":
        return "alreadyRegistered";
      case "SecurityError":
        return "invalidDomain";
      case "NotSupportedError":
      case "ConstraintError":
        return "authenticatorUnavailable";
    }
  }
  return "createFailed";
}

type Props = {
  sessionId?: string;
  userId?: string;
  isPrompt: boolean;
  requestId?: string;
  organization?: string;
  code?: string;
  codeId?: string;
  loginName?: string;
};

export function RegisterPasskey({
  sessionId,
  userId,
  isPrompt,
  organization,
  requestId,
  code,
  codeId,
  loginName: initialLoginName,
}: Props) {
  const t = useTranslations("passkey.set");
  const translateError = useTranslations("error");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pending, setPending] = useState<PendingRegistration>();
  const submitting = useRef(false);
  const codeUsed = useRef(false);

  const router = useRouter();

  // An emailed registration code authorizes the registration by itself, so it takes precedence
  // over a session that may be in the browser: that session might not be allowed to add an
  // authenticator (e.g. it only passed the password of a user with a second factor), or might
  // belong to another user.
  const useCode = !!(userId && code && codeId);

  const continueAndLogin = useCallback(
    (loginName?: string) => {
      const params = new URLSearchParams();

      if (organization) {
        params.set("organization", organization);
      }

      if (requestId) {
        params.set("requestId", requestId);
      }

      // in the emailed code flow, the sign-in continues with the code's user, not with the session
      if (sessionId && !useCode) {
        params.set("sessionId", sessionId);
      }

      if (userId) {
        params.set("userId", userId);
      }

      if (loginName ?? initialLoginName) {
        params.set("loginName", loginName ?? initialLoginName ?? "");
      }

      router.push("/passkey?" + params);
    },
    [organization, requestId, sessionId, useCode, userId, initialLoginName, router],
  );

  async function submitRegisterAndContinue(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) {
      return;
    }

    setError("");
    if (!window.isSecureContext) {
      setError(t("errors.insecureContext"));
      return;
    }
    if (typeof window.PublicKeyCredential !== "function" || typeof navigator.credentials?.create !== "function") {
      setError(t("errors.unsupportedBrowser"));
      return;
    }

    submitting.current = true;
    setLoading(true);
    try {
      let registration = pending;
      if (!registration) {
        if (codeUsed.current) {
          setError(t("errors.newLink"));
          return;
        }
        const request = useCode ? { userId, code, codeId } : sessionId ? { sessionId } : undefined;
        if (!request) {
          setError(t("errors.missingAuthorization"));
          return;
        }
        try {
          const response = await registerPasskeyLink(request);
          if (!("passkeyId" in response)) {
            setError(
              response.errorKey ? translateError(response.errorKey) : t(useCode ? "errors.newLink" : "errors.prepareFailed"),
            );
            return;
          }
          codeUsed.current = useCode;
          const options = response.publicKeyCredentialCreationOptions as unknown as {
            publicKey?: CreationOptionsJSON;
          };
          const publicKey = options?.publicKey;
          if (!response.passkeyId || !publicKey?.rp || !publicKey.user) {
            setError(t("errors.prepareFailed"));
            return;
          }
          // Login requests an RP ID for its own public hostname. Keep the server's options
          // intact and stop if the forwarded host did not describe this page.
          if (publicKey.rp.id !== window.location.hostname) {
            setError(t("errors.invalidDomain"));
            return;
          }
          registration = {
            id: response.passkeyId,
            publicKey: {
              ...publicKey,
              challenge: coerceToArrayBuffer(publicKey.challenge, "challenge"),
              user: { ...publicKey.user, id: coerceToArrayBuffer(publicKey.user.id, "user.id") },
              excludeCredentials: publicKey.excludeCredentials?.map((credential) => ({
                ...credential,
                id: coerceToArrayBuffer(credential.id, "excludeCredentials.id"),
              })),
            },
          };
          setPending(registration);
        } catch {
          setError(t("errors.prepareFailed"));
          return;
        }

        // A network round trip can expire the activation needed by some browsers.
        // Keep the challenge for the next click, especially for one-time email codes.
        if (!navigator.userActivation?.isActive) {
          return;
        }
      }

      let credential;
      try {
        credential = (await navigator.credentials.create({
          publicKey: registration.publicKey,
        })) as PublicKeyCredential | null;
      } catch (error) {
        setError(t(`errors.${creationError(error)}`));
        return;
      }

      const response = credential?.response as AuthenticatorAttestationResponse | undefined;
      if (
        credential?.type !== "public-key" ||
        !credential.rawId ||
        !response?.attestationObject ||
        !response.clientDataJSON
      ) {
        setError(t("errors.createFailed"));
        return;
      }

      setPending(undefined);
      try {
        const result = await verifyPasskeyRegistration({
          passkeyId: registration.id,
          sessionId: useCode ? undefined : sessionId,
          userId,
          publicKeyCredential: {
            id: credential.id,
            type: credential.type,
            rawId: coerceToBase64Url(credential.rawId, "rawId"),
            response: {
              attestationObject: coerceToBase64Url(response.attestationObject, "attestationObject"),
              clientDataJSON: coerceToBase64Url(response.clientDataJSON, "clientDataJSON"),
            },
          },
        });
        if ("error" in result) {
          setError(result.errorKey ? translateError(result.errorKey) : t("errors.verifyFailed"));
          return;
        }
        continueAndLogin(result.loginName);
      } catch {
        setError(t("errors.verifyFailed"));
      }
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  return (
    <form className="w-full" onSubmit={submitRegisterAndContinue}>
      {error && (
        <div className="py-4" role="alert">
          <Alert>{error}</Alert>
        </div>
      )}

      <div className="mt-8 flex w-full flex-row items-center">
        {isPrompt ? (
          <Button
            disabled={loading}
            type="button"
            variant={ButtonVariants.Secondary}
            onClick={() => {
              continueAndLogin();
            }}
          >
            <Translated i18nKey="set.skip" namespace="passkey" />
          </Button>
        ) : (
          <BackButton />
        )}

        <span className="flex-grow"></span>
        <Button
          type="submit"
          className="self-end"
          variant={ButtonVariants.Primary}
          disabled={loading}
          data-testid="submit-button"
        >
          {loading && <Spinner className="mr-2 h-5 w-5" />} {t(pending ? "create" : "submit")}
        </Button>
      </div>
    </form>
  );
}
