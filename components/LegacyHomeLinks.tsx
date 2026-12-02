"use client";

import { useEffect } from "react";
import { ARCHIVE_PATH, PETITION_PATH, VOICES_PATH, editionPath } from "@/lib/edition";
import type { Locale } from "@/lib/i18n";

const legacyDestinations = new Map([
  ["#facts", ARCHIVE_PATH],
  ["#speak", VOICES_PATH],
  ["#petition", PETITION_PATH],
]);

export default function LegacyHomeLinks({ locale }: { locale: Locale }) {
  useEffect(() => {
    function forwardLegacyLink() {
      const destination = legacyDestinations.get(window.location.hash);
      if (!destination) return;

      const url = new URL(editionPath(locale, destination), window.location.origin);
      url.search = window.location.search;
      window.location.replace(url);
    }

    forwardLegacyLink();
    window.addEventListener("hashchange", forwardLegacyLink);
    return () => window.removeEventListener("hashchange", forwardLegacyLink);
  }, [locale]);

  return null;
}
