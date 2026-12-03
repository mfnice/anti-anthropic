"use client";

import { useRef, useState } from "react";
import { communityCopy, detailLimits, incidentCategories } from "@/lib/community";
import { edition } from "@/lib/edition";
import { verificationCopy, verificationField, verificationMessage, verificationSiteKey } from "@/lib/human-verification";
import HumanVerification, { type HumanVerificationRef } from "./HumanVerification";
import CommentFeed from "./CommentFeed";
import styles from "./CommunityArchive.module.css";
import { STICKER_MAP } from "@/lib/stickers";
import { useI18n } from "./LanguageProvider";
import StickerPicker from "./StickerPicker";
import Sticker from "./Sticker";

export default function SubmitForm({ embedded = false }: { embedded?: boolean }) {
  const { locale, t } = useI18n();
  const copy = communityCopy[locale];
  const issue = edition[locale];
  const Heading = embedded ? "h2" : "h1";
  const FormHeading = embedded ? "h3" : "h2";
  const [nickname, setNickname] = useState("");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [stickers, setStickers] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");
  const challengeRef = useRef<HumanVerificationRef>(null);

  function toggleSticker(id: string) {
    setStickers((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const details = new FormData(form);
    const token = details.get(verificationField);
    if (verificationSiteKey && !token) {
      setStatus("error");
      setErrorMsg(verificationCopy[locale].required);
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nickname,
          message,
          email: email || undefined,
          stickers,
          category: details.get("category") || null,
          occurred_when: details.get("occurred_when"),
          tool_version: details.get("tool_version"),
          evidence_note: details.get("evidence_note"),
          [verificationField]: token,
        }),
      });

      if (!res.ok) {
        setStatus("error");
        const payload = await res.json().catch(() => null);
        setErrorMsg(verificationMessage(locale, payload?.error)
          ?? (res.status === 429 ? copy.rateLimit : res.status === 400 ? copy.invalid : t.form.genericErr));
        return;
      }

      document.dispatchEvent(new Event("voice-wall:message-posted"));
      setStatus("ok");
      form.reset();
      setMessage("");
      setStickers([]);
      // 昵称和邮箱保留，方便连续发言
    } catch {
      setStatus("error");
      setErrorMsg(t.form.networkErr);
    } finally {
      challengeRef.current?.reset();
    }
  }

  return (
    <section id="speak" className={styles.speak} aria-labelledby="speak-title">
      <div className={styles.inner}>
        <header className={styles.speakHeader}>
          <div>
            <Heading id="speak-title" className={styles.heading}>{issue.voice}</Heading>
            <p className={styles.intro}>{t.form.description}</p>
          </div>
          <div className={styles.voiceActions}>
            <a className="ticket" href="#message">{issue.write}<span aria-hidden>↘</span></a>
            {!embedded && <a className={styles.petitionShortcut} href="#petition">{issue.petition}<span aria-hidden>↘</span></a>}
          </div>
        </header>
        <div className={styles.wallGrid}>
          <CommentFeed embedded={embedded} />
          <div className={styles.sheet}>
            <FormHeading className={styles.formTitle} id="write-title">{issue.write}</FormHeading>
            <form onSubmit={handleSubmit} className={styles.form} aria-labelledby="write-title">
              <label htmlFor="message">{t.form.messageLabel}
                <textarea id="message" required maxLength={200} rows={4} value={message}
                  onChange={(event) => setMessage(event.target.value)} placeholder={t.form.messagePlaceholder} />
              </label>
              <div className={styles.formRow}>
                <label htmlFor="nickname">{t.form.nickLabel}
                  <input id="nickname" type="text" required maxLength={20} autoComplete="nickname"
                    value={nickname} onChange={(event) => setNickname(event.target.value)} placeholder={t.form.nickPlaceholder} />
                </label>
                <label htmlFor="email">{t.form.emailLabel} <small>{t.form.emailHint}</small>
                  <input id="email" type="email" autoComplete="email" value={email}
                    onChange={(event) => setEmail(event.target.value)} placeholder={t.form.emailPlaceholder} />
                </label>
              </div>
              <label>{copy.category}
                <select name="category" defaultValue="">
                  <option value="">{copy.general}</option>
                  {incidentCategories.map((key) => <option value={key} key={key}>{copy.categories[key]}</option>)}
                </select>
              </label>
              <details className={styles.extraFields}>
                <summary>{copy.details}</summary>
                <div className={styles.form}>
                  <div className={styles.formRow}>
                    <label>{copy.occurred_when}<input name="occurred_when" maxLength={detailLimits.occurred_when} /></label>
                    <label>{copy.tool_version}<input name="tool_version" maxLength={detailLimits.tool_version} /></label>
                  </div>
                  <label>{copy.evidence_note}<textarea name="evidence_note" maxLength={detailLimits.evidence_note} rows={3} /></label>
                  <p className={styles.hint}>{copy.privacy}</p>
                </div>
              </details>
              <div className={styles.stickers}>
                <StickerPicker selected={stickers} onToggle={toggleSticker} />
                {stickers.map((id) => (
                  <button type="button" key={id} onClick={() => toggleSticker(id)}
                    className={styles.chosen} aria-label={t.form.removeSticker + " " + STICKER_MAP[id].label}>
                    <Sticker id={id} size={20} />
                  </button>
                ))}
              </div>
              <HumanVerification action="comment" challengeRef={challengeRef} />
              <button type="submit" disabled={status === "sending"} className={styles.submit}>
                {status === "sending" ? t.form.submitting : t.form.submit} <b aria-hidden="true">→</b>
              </button>
              {status === "ok" && <p role="status">{t.form.okMsg}</p>}
              {status === "error" && <p role="alert" className={styles.error}>{errorMsg}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
