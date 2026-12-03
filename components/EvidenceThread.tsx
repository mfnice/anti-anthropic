"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { communityCopy, contributionKinds, threadMessageLimit, type ContributionKind } from "@/lib/community";
import type { ThreadPost } from "@/lib/types";
import { verificationCopy, verificationField, verificationMessage, verificationSiteKey } from "@/lib/human-verification";
import HumanVerification, { type HumanVerificationRef } from "./HumanVerification";
import { useI18n } from "./LanguageProvider";
import styles from "./CommunityArchive.module.css";

interface ThreadPage {
  posts: ThreadPost[];
  next: number | null;
}

async function readPage(endpoint: string, signal?: AbortSignal): Promise<ThreadPage> {
  const response = await fetch(endpoint, { cache: "no-store", signal });
  if (!response.ok) throw new Error("Thread unavailable");
  return response.json();
}

function Discussion({ id }: { id: string }) {
  const { locale, t } = useI18n();
  const copy = communityCopy[locale];
  const endpoint = `/api/threads/${encodeURIComponent(id)}`;
  const [page, setPage] = useState<ThreadPage | null>(null);
  const [readError, setReadError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [kind, setKind] = useState<ContributionKind>("experience");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [postError, setPostError] = useState(false);
  const challengeRef = useRef<HumanVerificationRef>(null);

  useEffect(() => {
    const controller = new AbortController();
    setReadError(false);
    readPage(endpoint, controller.signal).then((data) => {
      if (!controller.signal.aborted) setPage(data);
    }).catch(() => {
      if (!controller.signal.aborted) setReadError(true);
    });
    return () => controller.abort();
  }, [endpoint, attempt]);

  async function loadOlder() {
    if (!page?.next || loadingOlder) return;
    setLoadingOlder(true);
    setReadError(false);
    try {
      const older = await readPage(`${endpoint}?before=${page.next}`);
      setPage((current) => current && ({ posts: [...current.posts, ...older.posts], next: older.next }));
    } catch {
      setReadError(true);
    } finally {
      setLoadingOlder(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    if (verificationSiteKey && !fields.get(verificationField)) {
      setPostError(true);
      setFeedback(verificationCopy[locale].required);
      return;
    }
    setFeedback("");
    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fields)),
      });
      if (!response.ok) {
        setPostError(true);
        const payload = await response.json().catch(() => null);
        const message = response.status === 400
          ? payload?.error === "invalid_source" ? copy.invalidSource : copy.invalid
          : response.status === 429 ? copy.rateLimit : t.form.genericErr;
        setFeedback(verificationMessage(locale, payload?.error) ?? message);
        return;
      }
      const { post }: { post: ThreadPost } = await response.json();
      setPage((current) => current && ({ ...current, posts: [post, ...current.posts] }));
      form.reset();
      setKind("experience");
      setPostError(false);
      setFeedback(copy.published);
    } catch {
      setPostError(true);
      setFeedback(t.form.networkErr);
    } finally {
      challengeRef.current?.reset();
      setSending(false);
    }
  }

  return (
    <div className={styles.discussion}>
      <p className={styles.hint}>{copy.invitation}</p>
      {page ? (
        <>
          {page.posts.length ? (
            <ul className={styles.threadPosts}>
              {page.posts.map((post) => (
                <li key={post.id}>
                  <div className={styles.messageHead}>
                    <span><strong>{post.nickname}</strong> · {copy.kinds[post.kind]}</span>
                    <time dateTime={post.created_at}>{new Date(post.created_at).toLocaleDateString(locale)}</time>
                  </div>
                  <p>{post.message}</p>
                  {post.source_url && <a className={styles.sourceLink} href={post.source_url} rel="ugc nofollow noopener noreferrer" target="_blank">{new URL(post.source_url).hostname} ↗</a>}
                </li>
              ))}
            </ul>
          ) : <p className={styles.meta}>{copy.empty}</p>}
          {page.next && <button type="button" className={styles.action} disabled={loadingOlder} onClick={loadOlder}>{loadingOlder ? copy.loading : copy.older}</button>}
        </>
      ) : !readError && <p role="status">{copy.loading}</p>}
      {readError && <div className={styles.meta} role="alert">{copy.readError} {!page && <button type="button" className={styles.action} onClick={() => setAttempt(attempt + 1)}>{copy.retry}</button>}</div>}
      {page && <form onSubmit={submit} className={styles.form}>
        <div className={styles.formRow}>
          <label>{t.form.nickLabel}<input name="nickname" required maxLength={20} autoComplete="nickname" /></label>
          <label>{copy.kind}
            <select name="kind" value={kind} onChange={(event) => setKind(event.target.value as ContributionKind)}>
              {contributionKinds.map((key) => <option value={key} key={key}>{copy.kinds[key]}</option>)}
            </select>
          </label>
        </div>
        <label>{t.form.messageLabel}<textarea name="message" required maxLength={threadMessageLimit} rows={3} /></label>
        <label>{kind === "source" ? copy.link : copy.optionalLink}
          <input name="source_url" type="url" placeholder="https://…" maxLength={2048} required={kind === "source"} />
        </label>
        <p className={styles.hint}>{copy.privacy}</p>
        <HumanVerification action="thread" challengeRef={challengeRef} />
        <button type="submit" className={styles.submit} disabled={sending}>{sending ? t.form.submitting : copy.publish} <b aria-hidden>→</b></button>
        {feedback && <p role={postError ? "alert" : "status"} className={postError ? styles.error : styles.meta}>{feedback}</p>}
      </form>}
    </div>
  );
}

export default function EvidenceThread({ id }: { id: string }) {
  const { locale } = useI18n();
  const [visited, setVisited] = useState(false);
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (details.current?.open) setVisited(true);
  }, []);
  return (
    <details ref={details} className={styles.thread} onToggle={(event) => { if (event.currentTarget.open) setVisited(true); }}>
      <summary>{communityCopy[locale].discussion}</summary>
      {visited && <Discussion key={id} id={id} />}
    </details>
  );
}
