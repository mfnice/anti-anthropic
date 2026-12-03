import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { afterHours, accessSlug, guideSlug, homeSections, regionsPolicyUrl } from "@/lib/after-hours";
import { ARCHIVE_PATH, edition, editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";
import { JOURNAL } from "@/lib/journal";
import { absoluteUrl, localeHtmlLang, siteLocaleCopy, siteName, siteUpdatedAt } from "@/lib/site";
import { LanguageProvider } from "./LanguageProvider";
import Masthead from "./Masthead";
import Footer from "./Footer";
import HomeMedia from "./HomeMedia";
import Petition from "./Petition";
import SubmitForm from "./SubmitForm";
import community from "./CommunityArchive.module.css";
import styles from "./HomePage.module.css";

const topicArt = ["guide", "community", "news", "radio"] as const;

export default function HomePage({ locale }: { locale: Locale }) {
  const copy = afterHours[locale];
  const url = absoluteUrl(editionPath(locale));
  const websiteId = absoluteUrl("/#website");
  const guidePath = editionPath(locale, `/articles/${guideSlug}`);
  const accessPath = editionPath(locale, `/articles/${accessSlug}`);
  const featured = [guideSlug, accessSlug].map((slug) => JOURNAL.find(({ id }) => id === slug)!);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        alternateName: ["Anti-Anthropic", "Voice Wall", "发声墙"],
        url: absoluteUrl("/"),
        inLanguage: Object.values(localeHtmlLang),
      },
      {
        "@type": "CollectionPage",
        url,
        name: siteLocaleCopy[locale].title,
        description: siteLocaleCopy[locale].description,
        inLanguage: localeHtmlLang[locale],
        isPartOf: { "@id": websiteId },
        dateModified: siteUpdatedAt,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: featured.map((entry, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: absoluteUrl(editionPath(locale, `/articles/${entry.id}`)),
            name: entry.copy[locale].title,
          })),
        },
      },
    ],
  };

  return (
    <LanguageProvider initialLocale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <div className={styles.page}>
        <Masthead locale={locale} />
        <main id="content">
          <section className={styles.hero} aria-labelledby="home-title">
            <Image src="/media/after-hours-hero.webp" alt="" fill sizes="100vw" preload className={styles.heroImage} />
            <div className={styles.wrap}>
              <div className={styles.heroCopy}>
                <p className={styles.kicker}><i aria-hidden />{copy.kicker}</p>
                <h1 id="home-title" lang="en">AI AFTER<br /><span>HOURS</span></h1>
                <p className={styles.tagline}>{copy.headline}</p>
                <p className={styles.heroIntro}>{copy.intro}</p>
                <div className={styles.actions}>
                  <a className={styles.primary} href="#guides">{copy.start}<span aria-hidden>↘</span></a>
                  <a className={styles.secondary} href="#speak">{copy.join}<span aria-hidden>↘</span></a>
                </div>
              </div>
            </div>
          </section>

          <div className={styles.wrap}>
            <section className={styles.topics} aria-labelledby="topics-title">
              <h2 id="topics-title">{copy.explore}</h2>
              <div className={styles.topicGrid}>
                {topicArt.map((image, index) => (
                  <a className={styles.topic} href={`#${homeSections[index]}`} key={image}>
                    <div className={styles.topicImage}>
                      <Image src={`/media/after-hours-${image}.webp`} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" />
                    </div>
                    <div className={styles.topicBody}>
                      <h3>{copy.nav[index]}</h3>
                      <p>{copy.cardCopy[index]}</p>
                      <span aria-hidden>↗</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>

            <Suspense fallback={<div role="status" className={styles.mediaLoading}>{copy.loading}</div>}>
              <HomeMedia locale={locale} />
            </Suspense>

            <section id="guides" className={styles.guides} aria-labelledby="guides-title">
              <div className={styles.sectionHead}>
                <div><h2 id="guides-title">{copy.guideTitle}</h2><p>{copy.guideIntro}</p></div>
                <Link className={styles.textLink} href={guidePath}>{copy.guideLink}<span aria-hidden>↗</span></Link>
              </div>
              <div className={styles.guideGrid}>
                {copy.guides.map(([title, body]) => (
                  <article key={title}><h3>{title}</h3><p>{body}</p></article>
                ))}
              </div>
            </section>
          </div>

          <div className={`${community.community} ${community.night}`}>
            <SubmitForm embedded />
          </div>

          <section id="fair-access" className={`${styles.wrap} ${styles.accessSection}`} aria-labelledby="access-title">
            <div id="facts" className={styles.access}>
              <div className={styles.accessImage}>
                <Image src="/media/after-hours-access.webp" alt="" fill sizes="(max-width: 760px) 100vw, 42vw" />
              </div>
              <div className={styles.accessBody}>
                <p className={styles.kicker} lang="en"><i aria-hidden />{copy.accessKicker}</p>
                <h2 id="access-title">{copy.accessTitle}</h2>
                <p>{copy.accessIntro}</p>
                <div className={styles.actions}>
                  <a className={styles.primary} href="#petition">{edition[locale].petition}<span aria-hidden>↘</span></a>
                  <Link className={styles.secondary} href={editionPath(locale, ARCHIVE_PATH)}>{copy.evidence}<span aria-hidden>↗</span></Link>
                </div>
                <div className={styles.accessLinks}>
                  <Link href={accessPath}>{copy.accessStory} ↗</Link>
                  <a href={regionsPolicyUrl} target="_blank" rel="noreferrer">{copy.accessPolicy} ↗</a>
                </div>
              </div>
            </div>
          </section>

          <section id="petition" className={`${community.community} ${community.night} ${community.petition}`} aria-labelledby="petition-title">
            <Petition initialData={null} />
          </section>
        </main>
        <Footer locale={locale} />
      </div>
    </LanguageProvider>
  );
}
