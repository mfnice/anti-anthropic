import type { Locale } from "./i18n";

export const verificationSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
export const verificationField = "verification_token";
export const verificationRequired = "verification_required";
export const verificationUnavailable = "verification_unavailable";
export type VerificationAction = "comment" | "petition" | "thread";

export const verificationCopy = {
  zh: {
    checking: "正在进行人机验证…",
    verified: "人机验证已通过。",
    required: "请完成人机验证后再提交。",
    unavailable: "暂时无法完成人机验证，请重试。",
    reload: "验证服务未加载，请刷新页面后重试。",
    retry: "重新验证",
  },
  en: {
    checking: "Checking that you're human…",
    verified: "Human verification complete.",
    required: "Complete the human verification before submitting.",
    unavailable: "Human verification is temporarily unavailable. Try again.",
    reload: "Verification did not load. Refresh the page to try again.",
    retry: "Retry verification",
  },
  es: {
    checking: "Verificando que eres una persona…",
    verified: "Verificación humana completada.",
    required: "Completa la verificación humana antes de enviar.",
    unavailable: "La verificación no está disponible en este momento. Inténtalo de nuevo.",
    reload: "No se cargó la verificación. Recarga la página para volver a intentarlo.",
    retry: "Repetir la verificación",
  },
} satisfies Record<Locale, Record<string, string>>;

export function verificationMessage(locale: Locale, error: unknown) {
  if (error === verificationRequired) return verificationCopy[locale].required;
  if (error === verificationUnavailable) return verificationCopy[locale].unavailable;
}
