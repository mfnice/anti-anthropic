import VoicesPage from "@/components/VoicesPage";
import { VOICES_PATH } from "@/lib/edition";
import { buildSectionMetadata } from "@/lib/site";

export const metadata = buildSectionMetadata("es", VOICES_PATH);

export default function Page() {
  return <VoicesPage locale="es" />;
}
