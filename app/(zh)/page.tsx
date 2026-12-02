import HomePage from "@/components/HomePage";
import { buildHomeMetadata } from "@/lib/site";

export const metadata = buildHomeMetadata("zh");

export default function ChinesePage() {
  return <HomePage locale="zh" />;
}
