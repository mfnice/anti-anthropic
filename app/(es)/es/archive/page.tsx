import ArchivePage from "@/components/ArchivePage";
import { ARCHIVE_PATH } from "@/lib/edition";
import { buildSectionMetadata } from "@/lib/site";

export const metadata = buildSectionMetadata("es", ARCHIVE_PATH);

export default function Page() {
  return <ArchivePage locale="es" />;
}
