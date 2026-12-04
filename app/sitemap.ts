import type { MetadataRoute } from "next";
import { ARCHIVE_PATH, VOICES_PATH, editionPath } from "@/lib/edition";
import { LOCALES } from "@/lib/i18n";
import { JOURNAL } from "@/lib/journal";
import { absoluteUrl, homeUpdatedAt, languageAlternates, siteCoverPath, siteUpdatedAt, storyCover } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const sections = ["", "/articles", ARCHIVE_PATH, VOICES_PATH];
  return LOCALES.flatMap((locale) => [
    ...sections.map((path) => ({
      url: absoluteUrl(editionPath(locale, path)),
      lastModified: path === "" ? homeUpdatedAt : siteUpdatedAt,
      alternates: { languages: languageAlternates(path) },
      images: [absoluteUrl(siteCoverPath)],
    })),
    ...JOURNAL.map((article) => {
      const path = `/articles/${article.id}`;
      return {
        url: absoluteUrl(editionPath(locale, path)),
        lastModified: article.date,
        images: [absoluteUrl(storyCover(article.id).path)],
        alternates: { languages: languageAlternates(path) },
      };
    }),
  ]);
}
