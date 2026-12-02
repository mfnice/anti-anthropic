"use client";

import { useEffect, useState } from "react";
import { communityCopy } from "@/lib/community";
import { PETITION_PATH, editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";
import type { PetitionSnapshot } from "@/lib/petition";
import { useI18n } from "./LanguageProvider";
import styles from "./CommunityArchive.module.css";

function downloadCard(locale: Locale, title: string, description: string, url: URL, total: string, date: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");

  ctx.fillStyle = "#fff4df";
  ctx.fillRect(0, 0, 1200, 630);
  ctx.fillStyle = "#231621";
  ctx.font = "900 32px sans-serif";
  ctx.fillText("VOICE WALL", 64, 82);
  ctx.fillRect(64, 104, 1072, 2);
  ctx.font = "bold 76px sans-serif";
  ctx.fillText(title, 64, 222, 1072);

  ctx.font = "36px sans-serif";
  let line = "";
  let y = 312;
  const words = locale === "zh" ? Array.from(description) : description.split(" ");
  const space = locale === "zh" ? "" : " ";
  for (const word of words) {
    const next = line ? line + space + word : word;
    if (line && ctx.measureText(next).width > 1072) {
      ctx.fillText(line, 64, y);
      line = word;
      y += 50;
    } else {
      line = next;
    }
  }
  ctx.fillText(line, 64, y);
  if (total) {
    ctx.font = "bold 34px sans-serif";
    ctx.fillText(total, 64, 482, 770);
    ctx.font = "26px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(date, 1136, 482);
    ctx.textAlign = "left";
  }
  ctx.fillStyle = "#ef796c";
  ctx.fillRect(0, 526, 1200, 104);
  ctx.fillStyle = "#231621";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(url.host + url.pathname + url.hash, 64, 591, 1072);
  const link = document.createElement("a");
  link.download = `voice-wall-petition-${locale}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function PetitionShare({ snapshot }: { snapshot: PetitionSnapshot | null }) {
  const { locale, t } = useI18n();
  const copy = communityCopy[locale];
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");
  const [cardError, setCardError] = useState(false);
  const [nativeShare, setNativeShare] = useState(false);
  useEffect(() => { setNativeShare(typeof navigator.share === "function"); }, []);
  const petitionUrl = () => new URL(editionPath(locale, PETITION_PATH), window.location.origin);

  async function copyLink() {
    const url = petitionUrl().href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setManualLink("");
    } catch {
      setCopied(false);
      setManualLink(url);
    }
  }

  async function share() {
    try {
      await navigator.share({ title: t.petition.title, text: t.petition.statement, url: petitionUrl().href });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  function save() {
    try {
      setCardError(false);
      const total = snapshot ? `${snapshot.count.toLocaleString(locale)} ${t.petition.countLabel}` : "";
      const date = snapshot ? new Date(snapshot.asOf).toLocaleDateString(locale) : "";
      downloadCard(locale, t.petition.title, t.petition.description, petitionUrl(), total, date);
    } catch {
      setCardError(true);
    }
  }

  return <div className={styles.share}>
    <div className={styles.actions}>
      <button type="button" className={styles.action} onClick={copyLink}>{copied ? t.petition.copied : copy.copyLink}</button>
      <button type="button" className={styles.action} onClick={save}>{copy.card} ↓</button>
      {nativeShare && <button type="button" className={styles.action} onClick={share}>{t.petition.share} ↗</button>}
    </div>
    {manualLink && <input type="url" readOnly aria-label={copy.copyLink} value={manualLink} onFocus={(event) => event.target.select()} />}
    {cardError && <p className={styles.error} role="alert">{copy.cardError}</p>}
  </div>;
}
