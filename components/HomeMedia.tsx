import Image from "next/image";
import Link from "next/link";
import { afterHours, accessSlug, guideSlug } from "@/lib/after-hours";
import { editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";
import { JOURNAL } from "@/lib/journal";
import { getPublisherContent, podcastSite } from "@/lib/publisher-feeds";
import { localeHtmlLang } from "@/lib/site";
import VideoFeature from "./VideoFeature";
import styles from "./HomePage.module.css";

const lessonUrl = "https://www.3blue1brown.com/lessons/gpt/";

export default async function HomeMedia({ locale }: { locale: Locale }) {
  const copy = afterHours[locale];
  const { news, podcast: leadEpisode } = await getPublisherContent(locale === "zh");
  const formatter = new Intl.DateTimeFormat(localeHtmlLang[locale], {
    month: "short", day: "numeric", timeZone: "Asia/Singapore",
  });
  const fallback = news.length === 0;
  const entries = fallback ? JOURNAL
    .filter(({ id }) => id !== guideSlug && id !== accessSlug)
    .slice(0, 5)
    .map((story) => ({
      url: editionPath(locale, `/articles/${story.id}`),
      title: story.copy[locale].title,
      date: story.date,
      lang: localeHtmlLang[locale],
      source: "AI After Hours",
    })) : news;

  return (
    <div className={styles.mediaGrid}>
      <section id="news" aria-labelledby="news-title">
        <div className={styles.sectionHead}>
          <h2 id="news-title">{copy.news}</h2>
          <Link className={styles.textLink} href={editionPath(locale, "/articles")}>{copy.moreNews}<span aria-hidden>↗</span></Link>
        </div>
        <div className={styles.mediaPanel}>
          <p className={styles.feedNote}>{fallback ? copy.newsFallback : copy.feedNote}</p>
          <ul className={styles.newsList}>
            {entries.map((entry) => (
              <li key={entry.url}>
                <a className={styles.newsLink} href={entry.url} target={fallback ? undefined : "_blank"} rel={fallback ? undefined : "noreferrer"}>
                  <div>
                    <div className={styles.byline}><span>{entry.source}</span><time dateTime={entry.date}>{formatter.format(new Date(entry.date))}</time></div>
                    <strong lang={entry.lang}>{entry.title}</strong>
                  </div>
                  <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="watch" aria-labelledby="watch-title">
        <div className={styles.sectionHead}><h2 id="watch-title">{copy.listen}</h2></div>
        <div className={styles.mediaPanel}>
          <div className={styles.episode}>
            <div className={styles.episodeArt}><Image src="/media/after-hours-radio.webp" alt="" fill sizes="120px" /></div>
            <div className={styles.episodeInfo}>
              <p className={styles.byline}>{copy.podcast} · Latent Space</p>
              <h3 lang="en">{leadEpisode?.title ?? "The AI Engineer Podcast"}</h3>
              {leadEpisode?.audio && (
                <audio controls preload="none" src={leadEpisode.audio} aria-label={leadEpisode.title} />
              )}
              {leadEpisode && <a href={leadEpisode.url} target="_blank" rel="noreferrer">{copy.episode} ↗</a>}
              <a href={podcastSite} target="_blank" rel="noreferrer">{copy.show} ↗</a>
            </div>
          </div>
          <div className={styles.video}>
            <p className={styles.byline}>{copy.video} · 3Blue1Brown</p>
            <h3>{copy.videoTitle}</h3>
            <VideoFeature title={copy.videoTitle} action={copy.videoAction} />
            <a href={lessonUrl} target="_blank" rel="noreferrer">{copy.lesson} ↗</a>
          </div>
        </div>
      </section>
    </div>
  );
}
