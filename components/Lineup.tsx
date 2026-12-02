import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { ARCHIVE_PATH, VOICES_PATH, edition, editionPath } from "@/lib/edition";
import { JOURNAL } from "@/lib/journal";
import { AI_NEWS_SECTION } from "@/lib/ai-news";

export default function Lineup({ locale }: { locale: Locale }) {
  const copy = edition[locale];
  const latest = JOURNAL[0];
  const moreOpinions = JOURNAL.filter((story) => story.category === "opinion" && story.id !== latest.id).slice(0, 3);
  return (
    <section className="lineup section-space" id="lineup" aria-labelledby="lineup-title">
      <span id="ai-news" />
      <div className="section-head">
        <div><p className="eyeline"><i />THE LINEUP</p><h2 id="lineup-title">{copy.selections}<em>.</em></h2></div>
        <Link className="text-link" href={editionPath(locale, "/articles")}>{copy.all} <span aria-hidden>↗</span></Link>
      </div>
      <div className="lineup-grid">
        <Link className="feature-card feature-wire" href={editionPath(locale, `/articles/${latest.id}`)}>
          <div className="feature-art">
            <Image src="/media/server-rack.webp" alt="" fill sizes="(min-width: 761px) 46vw, 92vw" />
            <b lang="en" aria-hidden>{latest.category === "opinion" ? "OPINION" : "AI WIRE"}</b>
            <span className="art-corner" aria-hidden>↗</span>
          </div>
          <p className="card-meta"><span>{AI_NEWS_SECTION[locale].categories[latest.category]}</span><span> / </span>{latest.date.replaceAll("-", ".")}</p>
          <h3>{latest.copy[locale].title}</h3>
        </Link>
        <div className="lineup-sections">
          <Link href={editionPath(locale, ARCHIVE_PATH)} className="lineup-archive">
            <h3>{copy.archive}</h3><p>{copy.archiveTitle}</p><span aria-hidden>↗</span>
          </Link>
          <Link href={editionPath(locale, VOICES_PATH)} className="lineup-voices">
            <h3>{copy.voice}</h3><p>{copy.voiceDesc}</p><span aria-hidden>↗</span>
          </Link>
        </div>
      </div>
      {moreOpinions.length > 0 && (
        <div className="opinion-links">
          <h3>{copy.moreOpinions}</h3>
          <ul>
            {moreOpinions.map((story) => <li key={story.id}>
              <Link href={editionPath(locale, `/articles/${story.id}`)}>{story.copy[locale].title} <span aria-hidden>↗</span></Link>
            </li>)}
          </ul>
        </div>
      )}
    </section>
  );
}
