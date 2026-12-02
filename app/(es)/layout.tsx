import SiteDocument from "@/components/SiteDocument";
import "../globals.css";

export default function SpanishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument lang="es">{children}</SiteDocument>;
}
