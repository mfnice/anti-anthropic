import { Suspense } from "react";
import { connection } from "next/server";
import { getPetitionData } from "@/lib/petition";
import type { Locale } from "@/lib/i18n";
import { communityCopy } from "@/lib/community";
import { VOICES_PATH } from "@/lib/edition";
import { LanguageProvider } from "./LanguageProvider";
import Masthead from "./Masthead";
import Footer from "./Footer";
import Petition from "./Petition";
import SubmitForm from "./SubmitForm";
import styles from "./CommunityArchive.module.css";

async function LivePetition() {
  await connection();
  const snapshot = await getPetitionData().catch(() => null);
  return <Petition initialData={snapshot} />;
}

export default function VoicesPage({ locale }: { locale: Locale }) {
  return (
    <LanguageProvider initialLocale={locale}>
      <Masthead locale={locale} path={VOICES_PATH} />
      <main className={`${styles.community} ${styles.night}`} id="content">
        <div className={styles.standalone}><SubmitForm /></div>
        <section id="petition" className={styles.petition} aria-labelledby="petition-title">
          <Suspense fallback={<p className={styles.inner} role="status">{communityCopy[locale].loading}</p>}>
            <LivePetition />
          </Suspense>
        </section>
      </main>
      <Footer locale={locale} />
    </LanguageProvider>
  );
}
