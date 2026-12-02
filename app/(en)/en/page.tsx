import HomePage from "@/components/HomePage";
import { buildHomeMetadata } from "@/lib/site";

export const metadata = buildHomeMetadata("en");

export default function EnglishPage() {
  return <HomePage locale="en" />;
}
