import type { Metadata } from "next";
import { accessSlug, guideSlug } from "./after-hours";
import { JOURNAL_UPDATED_AT, type JournalEntry } from "./journal";
import { ARCHIVE_PATH, VOICES_PATH, edition, editionPath } from "./edition";
import type { Locale } from "./i18n";

export { localePath } from "./edition";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "") ||
  "https://www.anti-anthropic.com";

export const siteName = "AI After Hours";
export const siteUpdatedAt = JOURNAL_UPDATED_AT;
export const homeUpdatedAt = [siteUpdatedAt, "2026-12-04"].sort().at(-1)!;
export const siteCoverPath = "/media/after-hours-cover.jpg";

export const localeHtmlLang: Record<Locale, string> = {
  zh: "zh-CN",
  en: "en",
  es: "es",
};

const openGraphLocales: Record<Locale, string> = {
  zh: "zh_CN",
  en: "en_US",
  es: "es_ES",
};

export const siteLocaleCopy: Record<
  Locale,
  { title: string; description: string; ogDescription: string }
> = {
  zh: {
    title: "AI After Hours｜Anti-Anthropic 公平准入倡议与 AI 焦虑指南",
    description: "读 AI 焦虑实用指南，交流工具使用体验，追踪 AI 新闻和播客。查阅 Anti-Anthropic 公平准入倡议、Claude 地区政策、封号与申诉档案。",
    ogDescription: "在 AI 时代按自己的节奏生活。实用指南、AI 新闻、播客、社区交流与公平使用倡议。",
  },
  en: {
    title: "AI After Hours | Anti-Anthropic Campaign and AI Anxiety Guides",
    description: "Practical guides for AI anxiety, AI news and podcasts, and a community for sharing experiences. Explore Anti-Anthropic’s campaign for fair Claude access.",
    ogDescription: "Find your pace in the age of AI with practical guides, news, podcasts, conversations and a campaign for fair access.",
  },
  es: {
    title: "AI After Hours | Campaña Anti-Anthropic y guías sobre ansiedad por la IA",
    description: "Guías para afrontar la ansiedad por la IA, noticias, pódcast y una comunidad para compartir experiencias. Conoce la campaña Anti-Anthropic por un acceso justo a Claude.",
    ogDescription: "Encuentra tu ritmo en la era de la IA con guías, noticias, pódcast, conversaciones y una campaña por el acceso justo.",
  },
};

export const siteTitle = siteLocaleCopy.zh.title;
export const siteDescription = siteLocaleCopy.zh.description;

export function storyCover(id: string) {
  if (id === guideSlug) return { path: "/media/after-hours-guide.webp", width: 766, height: 510 };
  if (id === accessSlug) return { path: "/media/after-hours-access.webp", width: 766, height: 510 };
  return { path: siteCoverPath, width: 1200, height: 630 };
}

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteUrl}/`).toString();
}

export function languageAlternates(path = "") {
  const chineseUrl = absoluteUrl(editionPath("zh", path));
  return {
    "zh-CN": chineseUrl,
    en: absoluteUrl(editionPath("en", path)),
    es: absoluteUrl(editionPath("es", path)),
    "x-default": chineseUrl,
  };
}

function localizedMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  socialDescription = description,
  article?: JournalEntry,
): Metadata {
  const canonical = absoluteUrl(editionPath(locale, path));
  const ogLocale = openGraphLocales[locale];
  const { path: imagePath, width, height } = storyCover(article?.id ?? "");
  const cover = { url: absoluteUrl(imagePath), width, height, alt: title };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
    alternates: {
      canonical,
      languages: languageAlternates(path),
      types: { "application/rss+xml": absoluteUrl("/feed.xml") },
    },
    openGraph: {
      ...(article
        ? { type: "article", publishedTime: article.date, authors: [siteName] }
        : { type: "website" }),
      url: canonical,
      siteName,
      title,
      description: socialDescription,
      locale: ogLocale,
      alternateLocale: Object.values(openGraphLocales).filter((value) => value !== ogLocale),
      images: [cover],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: socialDescription,
      images: [cover],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function buildHomeMetadata(locale: Locale): Metadata {
  const copy = siteLocaleCopy[locale];
  return {
    ...localizedMetadata(locale, "", copy.title, copy.description, copy.ogDescription),
    verification: { google: "cTl68GY4QA-sAA5H_9jG8VabjuInuQWw-TJ4NvAgXrk" },
  };
}

const sectionMetadata = {
  zh: {
    "/articles": { title: "AI 行业评论与报道", description: edition.zh.indexIntro },
    [ARCHIVE_PATH]: {
      title: "Anthropic 争议证据档案",
      description: "沿时间线查阅 Anthropic 训练数据、Claude 隐私与账号封禁争议的法院文件、当事方声明和原始出处。",
    },
    [VOICES_PATH]: {
      title: "AI 交流社区与 Anthropic 公平使用联署",
      description: "阅读用户留言，分享你使用 AI 服务的经历，或参与联署，要求 Anthropic 公开账号封禁与申诉规则。",
    },
  },
  en: {
    "/articles": { title: "AI industry reporting and opinion", description: edition.en.indexIntro },
    [ARCHIVE_PATH]: {
      title: "Anthropic controversies and primary sources",
      description: "Follow the timeline of disputes over Anthropic’s training data, Claude privacy and account bans through court records and public statements.",
    },
    [VOICES_PATH]: {
      title: "AI community and petition for fair Anthropic access",
      description: "Read comments from AI users, share your experience or sign the petition asking Anthropic to explain its account bans and appeals process.",
    },
  },
  es: {
    "/articles": { title: "Opinión y reportajes sobre la industria de la IA", description: edition.es.indexIntro },
    [ARCHIVE_PATH]: {
      title: "Controversias de Anthropic y fuentes primarias",
      description: "Consulta la cronología, los documentos judiciales y las declaraciones sobre los datos de entrenamiento de Anthropic, la privacidad en Claude y los bloqueos de cuentas.",
    },
    [VOICES_PATH]: {
      title: "Comunidad de IA y petición de acceso justo a Anthropic",
      description: "Lee testimonios de usuarios de IA, comparte tu experiencia o firma la petición para que Anthropic aclare cómo bloquea cuentas y resuelve las apelaciones.",
    },
  },
};

export function buildSectionMetadata(locale: Locale, path: "/articles" | typeof ARCHIVE_PATH | typeof VOICES_PATH): Metadata {
  const { title, description } = sectionMetadata[locale][path];
  return localizedMetadata(locale, path, `${title} · ${siteName}`, description);
}

export function buildJournalMetadata(locale: Locale, article?: JournalEntry): Metadata {
  if (article) {
    const { title, summary } = article.copy[locale];
    return localizedMetadata(locale, `/articles/${article.id}`, `${title} · ${siteName}`, summary, summary, article);
  }
  return buildSectionMetadata(locale, "/articles");
}
