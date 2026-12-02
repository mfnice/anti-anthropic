import SiteDocument from "@/components/SiteDocument";
import "../globals.css";

export default function ChineseRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument lang="zh-CN">{children}</SiteDocument>;
}
