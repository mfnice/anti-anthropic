import { Suspense } from "react";
import { connection } from "next/server";
import { getPetitionData } from "@/lib/petition";
import type { Locale } from "@/lib/i18n";
import { communityCopy } from "@/lib/community";
import Facts from "./Facts";
import LatestBriefing from "./LatestBriefing";
import Manifesto from "./Manifesto";
import Petition from "./Petition";
import SubmitForm from "./SubmitForm";
import styles from "./CommunityArchive.module.css";

const archiveTitle = { zh: "公共档案", en: "Public archive", es: "Archivo público" };

async function LivePetition() {
  await connection();
  const snapshot = await getPetitionData().catch(() => null);
  return <Petition initialData={snapshot} />;
}

export default function CommunityArchive({ locale }: { locale: Locale }) {
  return (
    <div className={styles.community}>
      <section id="facts" className={styles.archive} aria-labelledby="archive-title">
        <div className={styles.inner}>
          <h2 className={styles.heading} id="archive-title">{archiveTitle[locale]}</h2>
          <div className={styles.folders}>
            <LatestBriefing />
            <Facts />
            <Manifesto />
          </div>
        </div>
      </section>
      <section id="petition" className={styles.petition} aria-labelledby="petition-title">
        <Suspense fallback={<p className={styles.inner} role="status">{communityCopy[locale].loading}</p>}>
          <LivePetition />
        </Suspense>
      </section>
      <SubmitForm />
    </div>
  );
}
