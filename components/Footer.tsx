import Link from "next/link";
import { PETITION_PATH, edition, editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";
import { Wordmark } from "./Masthead";

export default function Footer({ locale }: { locale: Locale }) {
  const copy = edition[locale];
  return (
    <footer className="colophon">
      <div><Link href={editionPath(locale)}><Wordmark /></Link><p>{copy.footer}</p></div>
      <div className="colophon-links"><Link href={editionPath(locale, "/articles")}>{copy.articles}</Link><Link href={editionPath(locale, PETITION_PATH)}>{copy.petition}</Link><a href="/feed.xml">RSS ↗</a><a href="#top">{copy.backTop} ↑</a></div>
    </footer>
  );
}
