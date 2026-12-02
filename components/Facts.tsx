import EvidenceThread from "./EvidenceThread";
import { DICTS, type Locale } from "@/lib/i18n";
import { edition } from "@/lib/edition";
import styles from "./CommunityArchive.module.css";

export default function Facts({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  return (
    <section id="events" aria-labelledby="events-title">
      <h2 id="events-title" className={styles.sectionTitle}>{edition[locale].events}</h2>
      <div className={styles.folderBody}>
        <p>{t.facts.description}</p>
        {t.facts.items.map((item) => (
          <article key={item.id} className={styles.record}>
            <p className={styles.recordDate}>{item.date}</p>
            <div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
              {item.sourceUrl && (
                <a href={item.sourceUrl} target="_blank" rel="noreferrer">
                  {item.sourceLabel ?? t.briefing.sourceLabel} ↗
                </a>
              )}
              <EvidenceThread id={item.id} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
