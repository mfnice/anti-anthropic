import Link from "next/link";
import { ARCHIVE_PATH, edition, editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";
import { Wordmark } from "./Masthead";

export default function Footer({ locale }: { locale: Locale }) {
  const copy = edition[locale];
  const home = editionPath(locale);
  return (
    <footer className="colophon night-colophon">
      <div><Link href={home}><Wordmark /></Link><p>{copy.footer}</p></div>
      <div className="colophon-links"><Link href={editionPath(locale, "/articles")}>{copy.articles}</Link><Link href={editionPath(locale, ARCHIVE_PATH)}>{copy.archive}</Link><Link href={`${home}#petition`}>{copy.petition}</Link><a href="/feed.xml">RSS ↗</a><a href="#top">{copy.backTop} ↑</a></div>
    </footer>
  );
}
