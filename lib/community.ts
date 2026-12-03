import type { Locale } from "./i18n";

export const incidentCategories = ["account", "refusal", "data", "commercial"] as const;
export type IncidentCategory = (typeof incidentCategories)[number];

export const contributionKinds = ["source", "correction", "experience"] as const;
export type ContributionKind = (typeof contributionKinds)[number];

export const detailLimits = { occurred_when: 80, tool_version: 100, evidence_note: 600 } as const;
export const threadMessageLimit = 1000;

interface CommunityCopy {
  categories: Record<IncidentCategory, string>;
  kinds: Record<ContributionKind, string>;
  category: string;
  general: string;
  details: string;
  occurred_when: string;
  tool_version: string;
  evidence_note: string;
  privacy: string;
  discussion: string;
  invitation: string;
  kind: string;
  link: string;
  optionalLink: string;
  publish: string;
  published: string;
  empty: string;
  older: string;
  loading: string;
  readError: string;
  retry: string;
  invalid: string;
  invalidSource: string;
  rateLimit: string;
  duplicateSignature: string;
  countUnavailable: string;
  copyLink: string;
  card: string;
  cardError: string;
}

export const communityCopy: Record<Locale, CommunityCopy> = {
  zh: {
    categories: { account: "封禁与风控", refusal: "过度拒绝", data: "版权与数据", commercial: "商业与 API" },
    kinds: { source: "补充信源", correction: "勘误", experience: "我有类似经历" },
    category: "留言分类", general: "AI 心得与交流", details: "添加可核验细节（选填）",
    occurred_when: "事情发生的时间或时段", tool_version: "模型、工具及版本", evidence_note: "脱敏的截图说明或日志摘要",
    privacy: "这些内容会公开。请隐去姓名、账号、密钥和其他私人信息。",
    discussion: "讨论与补充线索", invitation: "以下是读者投稿。如要勘误，请指出具体段落，并尽量附上原始出处。",
    kind: "投稿类型", link: "原始出处链接", optionalLink: "出处链接（选填）",
    publish: "发布到本条讨论", published: "已发布到本条讨论。", empty: "这条档案还没有读者投稿。",
    older: "查看更早的投稿", loading: "正在读取…", readError: "暂时无法读取留言。", retry: "重新读取",
    invalid: "请检查昵称、正文及所填细节。", invalidSource: "请填写有效的 HTTP 或 HTTPS 公开链接，移除链接中的登录凭据。", rateLimit: "发言过于频繁或内容重复，请稍后再试。",
    duplicateSignature: "你已经加入过这份联署。", countUnavailable: "联署人数暂时无法读取。", copyLink: "复制声明链接", card: "下载分享卡片", cardError: "卡片生成失败，请重试。",
  },
  en: {
    categories: { account: "Account restrictions", refusal: "Over-refusal", data: "Copyright & data", commercial: "Billing & API" },
    kinds: { source: "Additional source", correction: "Correction", experience: "Similar experience" },
    category: "Message category", general: "AI experiences and discussion", details: "Add supporting details (optional)",
    occurred_when: "Date or time period", tool_version: "Model, tool and version", evidence_note: "Redacted screenshot description or log excerpt",
    privacy: "These details will be public. Remove names, account details, keys and other private information.",
    discussion: "Discussion and evidence", invitation: "Readers contribute the posts below. For a correction, identify the passage and include the original source if available.",
    kind: "Contribution type", link: "Original source URL", optionalLink: "Source URL (optional)",
    publish: "Post to this discussion", published: "Your contribution is now in this discussion.", empty: "No one has contributed to this entry yet.",
    older: "Show earlier posts", loading: "Loading…", readError: "Messages are temporarily unavailable.", retry: "Try again",
    invalid: "Check your nickname, message and supporting details.", invalidSource: "Enter a public HTTP or HTTPS source URL and remove any embedded login details.", rateLimit: "Too many posts or a repeated message. Please try again later.",
    duplicateSignature: "You have already signed this petition.", countUnavailable: "The signature count is temporarily unavailable.", copyLink: "Copy petition link", card: "Download share card", cardError: "Could not generate the card. Please try again.",
  },
  es: {
    categories: { account: "Bloqueos de cuenta", refusal: "Rechazos excesivos", data: "Derechos de autor y datos", commercial: "Facturación y API" },
    kinds: { source: "Fuente adicional", correction: "Corrección", experience: "Experiencia similar" },
    category: "Categoría del mensaje", general: "Experiencias y conversación sobre IA", details: "Añadir detalles verificables (opcional)",
    occurred_when: "Fecha o período", tool_version: "Modelo, herramienta y versión", evidence_note: "Descripción de la captura o extracto del registro sin datos personales",
    privacy: "Estos datos serán públicos. Omite nombres, cuentas, claves y otros datos privados.",
    discussion: "Debate y aportaciones", invitation: "Estas son aportaciones de lectores. Para proponer una corrección, indica el pasaje y añade la fuente original si la tienes.",
    kind: "Tipo de aportación", link: "Enlace a la fuente original", optionalLink: "Enlace a la fuente (opcional)",
    publish: "Publicar en este debate", published: "Tu aportación ya aparece en este debate.", empty: "Esta entrada todavía no tiene aportaciones.",
    older: "Ver aportaciones anteriores", loading: "Cargando…", readError: "Los mensajes no están disponibles en este momento.", retry: "Volver a intentar",
    invalid: "Revisa tu apodo, el mensaje y los datos.", invalidSource: "Introduce un enlace público HTTP o HTTPS y elimina las credenciales de acceso.", rateLimit: "Hay demasiados envíos o un mensaje repetido. Inténtalo más tarde.",
    duplicateSignature: "Ya has firmado esta petición.", countUnavailable: "El número de firmas no está disponible en este momento.", copyLink: "Copiar enlace a la petición", card: "Descargar tarjeta para compartir", cardError: "No se pudo generar la tarjeta. Inténtalo de nuevo.",
  },
};
