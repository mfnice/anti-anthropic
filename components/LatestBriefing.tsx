import EvidenceThread from "./EvidenceThread";
import { DICTS, type Locale } from "@/lib/i18n";
import { edition } from "@/lib/edition";
import styles from "./CommunityArchive.module.css";

export default function LatestBriefing({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  return (
    <section id="briefings" aria-labelledby="briefings-title">
      <h2 id="briefings-title" className={styles.sectionTitle}>{edition[locale].briefings}</h2>
      <div className={styles.folderBody}>
        <p>{t.briefing.description} {t.briefing.updated}</p>
        {t.briefing.items.map((item) => (
          <article key={item.id} className={styles.record}>
            <p className={styles.recordDate}>{item.date}<br />{item.status}</p>
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              <div className={styles.sources}>
                {item.sources.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noreferrer">
                    {source.label} ↗
                  </a>
                ))}
              </div>
              <EvidenceThread id={item.id} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
