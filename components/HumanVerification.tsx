"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { useEffect, useImperativeHandle, useRef, useState, type RefObject } from "react";
import {
  verificationCopy, verificationField, verificationSiteKey, type VerificationAction,
} from "@/lib/human-verification";
import { useI18n } from "./LanguageProvider";
import styles from "./CommunityArchive.module.css";

export type HumanVerificationRef = { reset: () => void };

export default function HumanVerification({ action, challengeRef }: {
  action: VerificationAction;
  challengeRef: RefObject<HumanVerificationRef | null>;
}) {
  const { locale } = useI18n();
  const copy = verificationCopy[locale];
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<TurnstileInstance>(null);
  const [size, setSize] = useState<"normal" | "compact">();
  const [status, setStatus] = useState<"checking" | "verified" | "retry" | "unavailable">("checking");

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const measure = () => setSize(element.clientWidth < 300 ? "compact" : "normal");
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function reset() {
    setStatus("checking");
    widget.current?.reset();
  }

  useImperativeHandle(challengeRef, () => ({ reset }), []);
  if (!verificationSiteKey) return null;

  return (
    <div ref={container} className={styles.verification}>
      {size && <Turnstile
        ref={widget}
        siteKey={verificationSiteKey}
        options={{
          action,
          appearance: "interaction-only",
          language: locale === "zh" ? "zh-cn" : locale,
          size,
          retry: "never",
          responseFieldName: verificationField,
        }}
        onWidgetLoad={() => setStatus("checking")}
        onSuccess={() => setStatus("verified")}
        onExpire={() => setStatus("checking")}
        onError={() => setStatus("retry")}
        onTimeout={() => setStatus("retry")}
        onUnsupported={() => setStatus("unavailable")}
        scriptOptions={{ onError: () => setStatus("unavailable") }}
      />}
      <p className={styles.hint} role="status">
        {status === "checking" ? copy.checking : status === "verified" ? copy.verified : status === "retry" ? copy.unavailable : copy.reload}
      </p>
      {status === "retry" && <button className={styles.action} type="button" onClick={reset}>{copy.retry}</button>}
    </div>
  );
}
