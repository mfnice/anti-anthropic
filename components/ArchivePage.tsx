import { ARCHIVE_PATH, edition } from "@/lib/edition";
import { DICTS, type Locale } from "@/lib/i18n";
import { LanguageProvider } from "./LanguageProvider";
import Masthead from "./Masthead";
import Footer from "./Footer";
import Facts from "./Facts";
import LatestBriefing from "./LatestBriefing";
import Manifesto from "./Manifesto";
import styles from "./CommunityArchive.module.css";

export default function ArchivePage({ locale }: { locale: Locale }) {
  const copy = edition[locale];
  const dict = DICTS[locale];
  const sections = [
    { href: "#events", label: copy.events, count: dict.facts.items.length },
    { href: "#briefings", label: copy.briefings, count: dict.briefing.items.length },
    { href: "#manifesto", label: copy.manifesto },
  ];

  return (
    <LanguageProvider initialLocale={locale}>
      <Masthead locale={locale} path={ARCHIVE_PATH} />
      <main className={`${styles.community} ${styles.night} ${styles.archive}`} id="content">
        <div className={`${styles.inner} ${styles.archiveLayout}`} id="facts">
          <header className={styles.archiveRail}>
            <div className={styles.fileCover}>
              <h1 className={styles.heading}>{copy.archive}</h1>
              <p className={styles.intro}>{copy.archiveDesc}</p>
            </div>
            <nav className={styles.fileIndex} aria-label={copy.contents}>
              {sections.map(({ href, label, count }) => (
                <a key={href} href={href}>
                  <span>{label}</span>
                  {count != null && <small>{count}</small>}
                  <span aria-hidden="true">↘</span>
                </a>
              ))}
            </nav>
          </header>
          <div className={styles.records}>
            <Facts locale={locale} />
            <LatestBriefing locale={locale} />
            <Manifesto locale={locale} />
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </LanguageProvider>
  );
}
