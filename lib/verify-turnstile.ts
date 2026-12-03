import {
  verificationRequired, verificationSiteKey, verificationUnavailable, type VerificationAction,
} from "./human-verification";
import { siteUrl } from "./site";

interface VerificationResult {
  success: boolean;
  hostname?: string;
  action?: string;
  "error-codes"?: string[];
}

export async function verifyHuman(token: unknown, action: VerificationAction): Promise<Response | null> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!verificationSiteKey && !secret) return null;

  const unavailable = () => Response.json({ error: verificationUnavailable }, { status: 503 });
  const required = () => Response.json({ error: verificationRequired }, { status: 403 });

  if (!verificationSiteKey || !secret) return unavailable();
  if (typeof token !== "string" || !token || token.length > 2048) return required();

  const usingTestKey = process.env.NODE_ENV === "development" && secret === "1x0000000000000000000000000000000AA";
  if (usingTestKey && token !== "XXXX.DUMMY.TOKEN.XXXX") return required();

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      cache: "no-store",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return unavailable();

    const result: VerificationResult = await response.json();
    if (result.success !== true) {
      const errors = result["error-codes"] ?? [];
      return errors.includes("internal-error") || errors.includes("invalid-input-secret") ? unavailable() : required();
    }

    // Cloudflare's development-only success key reports example.com without an action.
    if (usingTestKey && result.hostname === "example.com") {
      return null;
    }

    return result.action === action && result.hostname === new URL(siteUrl).hostname ? null : required();
  } catch {
    return unavailable();
  }
}
