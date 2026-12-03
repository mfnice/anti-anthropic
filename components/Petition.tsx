"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { communityCopy } from "@/lib/community";
import { verificationCopy, verificationField, verificationMessage, verificationSiteKey } from "@/lib/human-verification";
import type { PetitionSnapshot } from "@/lib/petition";
import HumanVerification, { type HumanVerificationRef } from "./HumanVerification";
import PetitionShare from "./PetitionShare";
import styles from "./CommunityArchive.module.css";
import { useI18n } from "./LanguageProvider";

function nextMilestone(count: number) {
  if (count < 50) return 50;
  if (count < 100) return 100;
  if (count < 250) return 250;
  if (count < 500) return 500;
  if (count < 1000) return 1000;
  return Math.ceil((count + 1) / 1000) * 1000;
}

export default function Petition({ initialData }: { initialData: PetitionSnapshot | null }) {
  const { locale, t } = useI18n();
  const copy = communityCopy[locale];
  const [data, setData] = useState<PetitionSnapshot | null | undefined>(initialData ?? undefined);
  const readVersion = useRef(0);
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "signed" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const challengeRef = useRef<HumanVerificationRef>(null);

  const goal = nextMilestone(data?.count ?? 0);

  const load = useCallback(async () => {
    const version = ++readVersion.current;
    try {
      const response = await fetch("/api/petition", { cache: "no-store" });
      if (!response.ok) throw new Error();
      const snapshot: PetitionSnapshot = await response.json();
      if (version === readVersion.current) setData(snapshot);
    } catch {
      if (version === readVersion.current) setData(null);
    }
  }, []);

  useEffect(() => {
    if (!initialData) void load();
    const timer = window.setInterval(load, 20000);
    return () => { window.clearInterval(timer); readVersion.current++; };
  }, [load, initialData]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const token = new FormData(event.currentTarget).get(verificationField);
    if (verificationSiteKey && !token) {
      setStatus("error");
      setErrorMsg(verificationCopy[locale].required);
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("/api/petition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname,
          email: email || undefined,
          contact_opt_in: email ? consent : false,
          [verificationField]: token,
        }),
      });
      const payload = await response.json();

      if (!response.ok) {
        setStatus("error");
        const message = response.status === 409 ? copy.duplicateSignature
          : response.status === 429 ? copy.rateLimit : t.petition.genericErr;
        setErrorMsg(verificationMessage(locale, payload?.error) ?? message);
        return;
      }

      readVersion.current++;
      setData(payload);
      setStatus("signed");
      setNickname("");
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setErrorMsg(t.petition.networkErr);
    } finally {
      challengeRef.current?.reset();
    }
  }

  return (
    <div className={styles.twoColumns}>
      <div>
        <h2 id="petition-title" className={styles.heading}>{t.petition.title}</h2>
        <p className={styles.intro}>{t.petition.description}</p>
        {data === undefined ? <p role="status" className={styles.unavailable}>{copy.loading}</p> : data ? <div className={styles.count}>
          <strong>{data.count.toLocaleString(locale)}</strong> <span>{t.petition.countLabel}</span>
        </div> : <p role="status" className={styles.unavailable}>{copy.countUnavailable} <button type="button" className={styles.action} onClick={load}>{copy.retry}</button></p>}
        {data && (
          <>
            <progress className={styles.progress} value={data.count} max={goal} aria-label={t.petition.nextGoal(goal)} />
            <p className={styles.meta}>{t.petition.nextGoal(goal)}</p>
          </>
        )}
        <details className={styles.statement}>
          <summary>{t.petition.statementLabel}</summary>
          <p>{t.petition.statement}</p>
          <h3>{t.petition.demandsTitle}</h3>
          <ol className={styles.demands}>
            {t.petition.demands.map((demand) => <li key={demand}>{demand}</li>)}
          </ol>
        </details>
        <PetitionShare snapshot={data ?? null} />
        {data && <details className={styles.statement}>
          <summary>{t.petition.recentTitle}</summary>
          {data.recent.length ? (
            <ul className={styles.signers}>
              {data.recent.map((signer) => <li key={signer.id}>{signer.nickname}</li>)}
            </ul>
          ) : <p>{t.petition.emptyRecent}</p>}
        </details>}
      </div>
      <div className={styles.sheet}>
        {status === "signed" ? (
          <div className={styles.success} role="status">
            <span aria-hidden="true">✓</span>
            <h3>{t.petition.signedTitle}</h3>
            <p>{t.petition.signedBody}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={styles.form}>
            <label htmlFor="petition-nickname">{t.petition.nickLabel}
              <input id="petition-nickname" type="text" required maxLength={20}
                autoComplete="nickname" value={nickname} onChange={(event) => setNickname(event.target.value)}
                placeholder={t.petition.nickPlaceholder} />
            </label>
            <label htmlFor="petition-email">{t.petition.emailLabel} <small>{t.petition.emailHint}</small>
              <input id="petition-email" type="email" autoComplete="email" value={email}
                onChange={(event) => { setEmail(event.target.value); if (!event.target.value) setConsent(false); }}
                placeholder={t.petition.emailPlaceholder} />
            </label>
            {email && <label className={styles.checkbox}>
              <input type="checkbox" required checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              {t.petition.consent}
            </label>}
            <p className={styles.hint}>{t.petition.privacy}</p>
            <HumanVerification action="petition" challengeRef={challengeRef} />
            <button type="submit" disabled={status === "sending"} className={styles.submit}>
              {status === "sending" ? t.petition.submitting : t.petition.submit} <b aria-hidden="true">→</b>
            </button>
            {status === "error" && <p role="alert" className={styles.error}>{errorMsg}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
