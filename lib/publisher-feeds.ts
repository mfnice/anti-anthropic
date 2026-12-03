import { decodeHTML } from "entities";
import { XMLParser } from "fast-xml-parser";

const AI_TERMS = /\b(?:AI|LLM[s]?|GPT|ChatGPT|Anthropic|Claude|OpenAI|Gemini|DeepSeek|Qwen|Nvidia)\b|人工智能|大模型|生成式|智能体|机器学习/i;

const newsSources = [
  { name: "36氪", url: "https://www.36kr.com/feed", lang: "zh-CN", filter: AI_TERMS },
  { name: "The Verge", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml", lang: "en" },
  { name: "Google", url: "https://blog.google/technology/ai/rss/", lang: "en" },
  { name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml", lang: "en" },
];

export const podcastSite = "https://latent.space/podcasts/";
const podcastSource = { name: "Latent Space", url: "https://podcast.latent.space/feed.xml", lang: "en" };

interface PublisherSource {
  name: string;
  url: string;
  lang: string;
  filter?: RegExp;
}

type XmlNode = string | { "#text"?: string; "@_href"?: string; "@_rel"?: string };

interface XmlEntry {
  title?: XmlNode;
  link?: XmlNode | XmlNode[];
  pubDate?: string;
  published?: string;
  updated?: string;
  enclosure?: { "@_url"?: string; "@_type"?: string };
}

export interface PublisherItem {
  title: string;
  url: string;
  date: string;
  source: string;
  lang: string;
  audio?: string;
}

const xml = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: false,
  processEntities: false,
  isArray: (name, path) => name === "item" || name === "entry" || path === "feed.entry.link",
});

function plainTitle(node?: XmlNode) {
  const text = typeof node === "string" ? node : node?.["#text"];
  return decodeHTML(text ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 240);
}

function httpsUrl(value: unknown, base: string) {
  if (typeof value !== "string" || !value.trim()) return;
  try {
    const url = new URL(decodeHTML(value.trim()), base);
    if (url.protocol !== "https:" || url.username || url.password) return;
    url.hash = "";
    return url.href;
  } catch {
    return;
  }
}

async function fetchPublisher(source: PublisherSource): Promise<PublisherItem[]> {
  try {
    const response = await fetch(source.url, {
      signal: AbortSignal.timeout(5000),
      next: { revalidate: 3600 },
      headers: { Accept: "application/rss+xml, application/atom+xml, application/xml;q=0.9, text/xml;q=0.8" },
    });
    if (!response.ok) return [];
    const body = await response.text();
    if (body.length > 3_000_000 || /<!DOCTYPE/i.test(body)) return [];
    const parsed = xml.parse(body) as { rss?: { channel?: { item?: XmlEntry[] } }; feed?: { entry?: XmlEntry[] } };
    const entries = parsed.rss?.channel?.item ?? parsed.feed?.entry ?? [];

    return entries.slice(0, 120).flatMap((entry) => {
      const title = plainTitle(entry.title);
      if (!title || (source.filter && !source.filter.test(title))) return [];
      const link = Array.isArray(entry.link)
        ? entry.link.find((item) => typeof item !== "string" && (!item["@_rel"] || item["@_rel"] === "alternate"))
        : entry.link;
      const url = httpsUrl(typeof link === "string" ? link : link?.["@_href"] ?? link?.["#text"], source.url);
      const timestamp = Date.parse(entry.pubDate ?? entry.published ?? entry.updated ?? "");
      if (!url || !Number.isFinite(timestamp)) return [];
      const audio = entry.enclosure?.["@_type"]?.startsWith("audio/")
        ? httpsUrl(entry.enclosure["@_url"], source.url)
        : undefined;
      return [{ title, url, date: new Date(timestamp).toISOString(), source: source.name, lang: source.lang, audio }];
    }).sort((a, b) => b.date.localeCompare(a.date));
  } catch {
    return [];
  }
}

export async function getPublisherContent(preferChinese: boolean) {
  const [newsGroups, podcasts] = await Promise.all([
    Promise.all(newsSources.map(fetchPublisher)),
    fetchPublisher(podcastSource),
  ]);
  const seen = new Set<string>();
  const newestFirst = (a: PublisherItem, b: PublisherItem) => b.date.localeCompare(a.date);
  const leads = newsGroups.flatMap((items) => items.slice(0, 1)).sort(newestFirst);
  const more = newsGroups.flatMap((items) => items.slice(1, 3)).sort(newestFirst);
  const chinese = preferChinese ? newsGroups[0].slice(0, 1) : [];
  const news = [...chinese, ...leads, ...more].filter(({ url }) => {
    if (seen.has(url)) return false;
    seen.add(url);
    return true;
  }).slice(0, 5);
  return { news, podcast: podcasts.find(({ audio }) => audio) ?? podcasts[0] };
}
