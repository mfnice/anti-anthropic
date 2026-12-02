import { DICTS, type Locale } from "@/lib/i18n";
import { edition } from "@/lib/edition";
import styles from "./CommunityArchive.module.css";

export default function Manifesto({ locale }: { locale: Locale }) {
  const t = DICTS[locale];
  return (
    <section id="manifesto" aria-labelledby="manifesto-title">
      <h2 id="manifesto-title" className={styles.sectionTitle}>{edition[locale].manifesto}</h2>
      <div className={styles.folderBody}>
        <h3>{t.manifesto.title}</h3>
        <p>{t.manifesto.body}</p>
        <ul className={styles.bullets}>
          {t.manifesto.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
    </section>
  );
}
