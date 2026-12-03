import EvidenceThread from "./EvidenceThread";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { accessSlug, afterHours, guideSlug } from "@/lib/after-hours";
import { AI_NEWS_SECTION } from "@/lib/ai-news";
import { edition, editionPath } from "@/lib/edition";
import { JOURNAL, type JournalEntry } from "@/lib/journal";
import { absoluteUrl, buildJournalMetadata, localeHtmlLang, siteCoverPath, siteName, storyCover } from "@/lib/site";
import { LanguageProvider } from "./LanguageProvider";
import Masthead from "./Masthead";
import Footer from "./Footer";

export type JournalParams = { params: Promise<{ entry?: string[] }> };

export function journalPaths() {
  return [{ entry: [] }, ...JOURNAL.map(({ id }) => ({ entry: [id] }))];
}

function resolveArticle(entry?: string[]) {
  if (!entry?.length) return;
  const article = entry.length === 1 && JOURNAL.find(({ id }) => id === entry[0]);
  if (!article) notFound();
  return article;
}

export async function journalMetadata(locale: Locale, { params }: JournalParams) {
  return buildJournalMetadata(locale, resolveArticle((await params).entry));
}

function StoryDate({ article, locale }: { article: JournalEntry; locale: Locale }) {
  return <div className="card-meta"><span>{AI_NEWS_SECTION[locale].categories[article.category]}</span><span> / </span><time dateTime={article.date}>{article.date.replaceAll("-", ".")}</time></div>;
}

function JournalIndex({ locale }: { locale: Locale }) {
  const copy = edition[locale];
  const [lead, ...rest] = JOURNAL;
  const leadUrl = editionPath(locale, `/articles/${lead.id}`);
  return (
    <>
      <header className="journal-head">
        <div><p className="eyeline"><i />AI JOURNAL</p><h1>{copy.articleIndex}<em>.</em></h1></div>
        <p>{copy.indexIntro}</p>
      </header>
      <article className="journal-lead">
        <Link className="journal-image feature-art" href={leadUrl} aria-label={lead.copy[locale].title}>
          <Image src={storyCover(lead.id).path} alt="" fill sizes="(min-width: 750px) 48vw, 90vw" />
        </Link>
        <div className="journal-lead-copy">
          <StoryDate article={lead} locale={locale} />
          <h2><Link href={leadUrl}>{lead.copy[locale].title}</Link></h2>
          <p>{lead.copy[locale].summary}</p>
          <Link className="text-link" href={leadUrl}>{copy.readStory} ↗</Link>
        </div>
      </article>
      <h2 className="journal-archive-heading">{copy.more}</h2>
      <ol className="story-list">
        {rest.map((entry) => (
          <li key={entry.id}><Link href={editionPath(locale, `/articles/${entry.id}`)}>
            <StoryDate article={entry} locale={locale} />
            <div><h3>{entry.copy[locale].title}</h3><p>{entry.copy[locale].summary}</p></div>
            <span aria-hidden>↗</span>
          </Link></li>
        ))}
      </ol>
    </>
  );
}

function Story({ locale, article }: { locale: Locale; article: JournalEntry }) {
  const copy = edition[locale];
  const content = article.copy[locale];
  const next = JOURNAL[(JOURNAL.indexOf(article) + 1) % JOURNAL.length];
  const home = editionPath(locale);
  const url = absoluteUrl(editionPath(locale, `/articles/${article.id}`));
  const image = storyCover(article.id);
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: content.title,
    description: content.summary,
    url,
    mainEntityOfPage: url,
    inLanguage: localeHtmlLang[locale],
    datePublished: article.date,
    image: absoluteUrl(image.path),
    author: { "@type": "Organization", name: siteName, url: absoluteUrl() },
    citation: article.sources.map(({ url }) => url),
  };

  return (
    <article className="story-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <Link className="text-link back-link" href={editionPath(locale, "/articles")}>← {copy.previous}</Link>
      <StoryDate article={article} locale={locale} />
      <h1>{content.title}</h1>
      <p className="story-deck">{content.summary}</p>
      {image.path !== siteCoverPath && (
        <Image className="story-art" src={image.path} width={image.width} height={image.height} alt="" sizes="(max-width: 900px) 92vw, 825px" />
      )}
      {content.body.map((paragraph) => <p className="story-body" key={paragraph}>{paragraph}</p>)}
      {article.sources.length > 0 && (
        <div className="story-sources">
          <h2>{copy.source}</h2>
          {article.sources.map((source) => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label} ↗</a>)}
        </div>
      )}
      {article.id === guideSlug && <div className="story-actions">
        <Link className="text-link" href={`${home}#speak`}>{afterHours[locale].join} ↗</Link>
      </div>}
      {article.id === accessSlug && <div className="story-actions">
        <Link className="text-link" href={editionPath(locale, "/archive")}>{afterHours[locale].evidence} ↗</Link>
        <Link className="text-link" href={`${home}#petition`}>{copy.petition} ↗</Link>
      </div>}
      <EvidenceThread key={article.id} id={`article-${article.id}`} />
      <Link className="story-next" href={editionPath(locale, `/articles/${next.id}`)}>
        <span className="eyeline">{copy.next} →</span><strong>{next.copy[locale].title}</strong>
      </Link>
    </article>
  );
}

export async function JournalPage({ locale, params }: JournalParams & { locale: Locale }) {
  const article = resolveArticle((await params).entry);
  const path = article ? `/articles/${article.id}` : "/articles";
  return (
    <LanguageProvider initialLocale={locale}>
      <Masthead locale={locale} path={path} />
      <main className="journal section-space" id="content">{article ? <Story locale={locale} article={article} /> : <JournalIndex locale={locale} />}</main>
      <Footer locale={locale} />
    </LanguageProvider>
  );
}
