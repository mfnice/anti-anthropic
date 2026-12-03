import type { MetadataRoute } from "next";
import { siteDescription, siteName, siteTitle } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteTitle,
    short_name: siteName,
    description: siteDescription,
    lang: "zh-CN",
    start_url: "/",
    display: "standalone",
    background_color: "#13101e",
    theme_color: "#13101e",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
