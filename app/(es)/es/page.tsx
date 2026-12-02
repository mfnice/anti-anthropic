import HomePage from "@/components/HomePage";
import { buildHomeMetadata } from "@/lib/site";

export const metadata = buildHomeMetadata("es");

export default function SpanishPage() {
  return <HomePage locale="es" />;
}
