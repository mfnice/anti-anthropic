import Image from "next/image";
import Link from "next/link";
import { afterHours, homeSections } from "@/lib/after-hours";
import type { Locale } from "@/lib/i18n";
import { ARCHIVE_PATH, VOICES_PATH, edition, editionPath } from "@/lib/edition";
import LanguageSwitcher from "./LanguageSwitcher";

export function Wordmark() {
  return (
    <span className="site-brand" lang="en">
      <Image className="site-mark" src="/media/after-hours-mark.png" alt="" width={96} height={96} unoptimized />
      <span>AI AFTER <b>HOURS</b></span>
    </span>
  );
}

export default function Masthead({ locale, path = "" }: { locale: Locale; path?: string }) {
  const copy = edition[locale];
  const home = editionPath(locale);
  return (
    <header className="masthead night-masthead" id="top">
      <a href="#content" className="skip-link">{copy.skip}</a>
      <Link href={home} aria-label={`AI After Hours · ${copy.home}`}><Wordmark /></Link>
      <nav className="masthead-nav" aria-label={copy.nav}>
        {homeSections.map((section, index) => {
          const sectionPage = section === "speak" ? VOICES_PATH : section === "fair-access" ? ARCHIVE_PATH : null;
          const label = afterHours[locale].nav[index];
          return path
            ? <Link key={section} href={`${home}#${section}`} aria-current={path === sectionPage ? "location" : undefined}>{label}</Link>
            : <a key={section} href={`#${section}`}>{label}</a>;
        })}
      </nav>
      <div className="masthead-tools"><LanguageSwitcher path={path} /></div>
    </header>
  );
}
