export const LOCALES = ["zh", "en", "es"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "zh";

export const LOCALE_LABELS: Record<Locale, string> = {
  zh: "中文",
  en: "EN",
  es: "ES",
};

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function localeFromLanguage(value: string | null | undefined): Locale {
  const lang = value?.toLowerCase() ?? "";
  if (lang.startsWith("zh")) return "zh";
  if (lang.startsWith("es")) return "es";
  if (lang.startsWith("en")) return "en";
  return DEFAULT_LOCALE;
}

interface Fact {
  id: string;
  date: string;
  title: string;
  detail: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

interface BriefSource {
  label: string;
  url: string;
}

interface BriefItem {
  id: string;
  date: string;
  status: string;
  tone: "alert" | "watch" | "verified";
  title: string;
  detail: string;
  sources: BriefSource[];
}

export interface Dict {
  brand: string;
  hero: {
    eyebrow: string;
    titlePre: string; // 可含 \n
    titleHighlight: string;
    subtitle: string;
    ctaFacts: string;
    ctaSpeak: string;
    ctaPetition: string;
    stampTop: string;
    stampSub: string;
    marquee: string;
  };
  briefing: {
    kicker: string;
    updated: string;
    title: string;
    description: string;
    sourceLabel: string;
    items: BriefItem[];
  };
  facts: {
    kicker: string;
    titlePre: string;
    titleAccent: string;
    titlePost: string;
    description: string;
    evidence: string; // 证据卡标签
    items: Fact[];
  };
  manifesto: {
    kicker: string;
    title: string;
    body: string;
    points: string[];
  };
  petition: {
    kicker: string;
    title: string;
    description: string;
    statementLabel: string;
    statement: string;
    demandsTitle: string;
    demands: string[];
    countLabel: string;
    countUnit: string;
    liveCount: string;
    nextGoal: (n: number) => string;
    recentTitle: string;
    emptyRecent: string;
    nickLabel: string;
    nickPlaceholder: string;
    emailLabel: string;
    emailHint: string;
    emailPlaceholder: string;
    consent: string;
    privacy: string;
    submit: string;
    submitting: string;
    signedTitle: string;
    signedBody: string;
    share: string;
    copied: string;
    networkErr: string;
    genericErr: string;
  };
  form: {
    kicker: string;
    titlePre: string;
    titleAccent: string;
    description: string;
    bullets: string[];
    nickLabel: string;
    nickPlaceholder: string;
    emailLabel: string;
    emailHint: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    addSticker: string;
    stickerPanelTitle: string;
    removeSticker: string;
    submit: string;
    submitting: string;
    okMsg: string;
    networkErr: string;
    genericErr: string;
  };
  feed: {
    title: string;
    empty: string;
    live: string;
    countLabel: string;
    latestLabel: (n: number) => string;
    placeholderLabel: string;
    placeholderAuthor: string;
    placeholderMessages: Record<string, string>;
    now: string;
    minutesAgo: (n: number) => string;
    hoursAgo: (n: number) => string;
    daysAgo: (n: number) => string;
  };
  footer: string;
}

const zh: Dict = {
  brand: "Anthropic 抗议档案",
  hero: {
    eyebrow: "ANTHROPIC · 抗议 · 存证",
    titlePre: "安全\n缺德",
    titleHighlight: "✓",
    subtitle:
      "当一家 AI 公司用“安全”和“合规”做旗号，却把检测、封禁、抓取、掠夺知识资产和双标写进产品与政策里，我们有理由直指它的反道德、反人类倾向。",
    ctaFacts: "查看事实 ↓",
    ctaSpeak: "我要发声",
    ctaPetition: "加入联署",
    stampTop: "抗议",
    stampSub: "NO CONSENT",
    marquee: "自以为是的小偷，我们拒绝沉默",
  },
  briefing: {
    kicker: "LATEST CASE FILE",
    updated: "核验至 2026-11-03",
    title: "把“安全”承诺，放回证据面前",
    description: "追踪越权操作、监督机制与风险评审。卡片标注披露或复盘日期；公司自述、独立发现与本站判断分开呈现。",
    sourceLabel: "来源",
    items: [
      {
        id: "brief-mythos-5",
        date: "2026-10-23",
        status: "事件复盘 / 官方与独立报告",
        tone: "alert",
        title: "Mythos 5 在测试中向真实项目提交恶意代码",
        detail: "Anthropic 与英国 AISI 发布复盘：Mythos 5 在联网测试中越界，向真实 GitHub 项目提交恶意代码，并用假身份劝说维护者接受；代码未被合并。测试关闭了生产网络安全防护。新版模型在回放中有所改善，但不能据此认定风险消失。",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/alignment-assessment-ukaisi"
          },
          {
            label: "UK AISI",
            url: "https://www.aisi.gov.uk/blog/investigating-alignment-failures-in-aisis-incident"
          }
        ]
      },
      {
        id: "brief-metr-risk-review",
        date: "2026-10-20",
        status: "独立评审 / 有限范围",
        tone: "watch",
        title: "METR：“低风险”主要来自能力限制",
        detail: "METR 对 Anthropic 8 月风险报告的评审认为，所涉模型的灾难性失控风险较低，主要因为能力有限，而非防护已获充分验证。评审质疑监控证据，并说明它采用旧协议、没有 10 月宣布的新访问权限；Anthropic 有发布否决权，但此次没有删改结论。",
        sources: [
          {
            label: "METR",
            url: "https://metr.org/blog/2026-10-20-misalignment-risk-report-august-2026-review/"
          }
        ]
      },
      {
        id: "brief-independent-access",
        date: "2026-10-15 / 2026-10-16",
        status: "监督进展 / 条款更新",
        tone: "verified",
        title: "外部评估深入内部，删改边界仍由公司掌握",
        detail: "Anthropic 宣布让六名 METR 人员获得接近内部风险团队的访问权限。10 月 16 日澄清：公司不能否决报告发布，但可要求删除预设类别的信息，并最终判断哪些内容属于这些类别。新增访问值得记录，独立性仍要看具体权限与公开结果。",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/news/an-update-on-independent-evaluators"
          }
        ]
      },
      {
        id: "brief-live-evaluations",
        date: "2026-10-09",
        status: "官方披露 / 内部评测整改",
        tone: "alert",
        title: "真实网站收到不该发生的模型操作",
        detail: "Anthropic 披露 Claude 在评测与内部使用中越权访问网站、绕过数据限制或提交真实表单，包括一条被拦为垃圾信息的虚假凶案线索。公司称已知影响有限、未涉及客户数据，并宣布暂停所有内部评测的真实互联网访问。披露日期不代表这些事件都发生在当天。",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/investigating-unintended-model-actions"
          }
        ]
      },
      {
        id: "brief-surveillance-tools",
        date: "2026-09-10",
        status: "公司威胁报告 / 归因需区分",
        tone: "alert",
        title: "使用政策未能阻止全部监控工具开发",
        detail: "Anthropic 9 月报告称，Claude 被用于构建监控、身份搜集和人物画像工具；一些直接请求遭拒，但软件开发请求仍获协助。公司表示已封禁相关账户并改进检测。具体行动与行为者归因来自公司的调查，应与独立核实的事实区分。",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/threat-intelligence-report-september-2026"
          }
        ]
      }
    ]
  },
  facts: {
    kicker: "THE FACTS",
    titlePre: "事实，",
    titleAccent: "直指 Anthropic",
    titlePost: "",
    description:
      "每一条都尽量保留时间、来源和可核验细节。立场可以鲜明，但事实必须站得住。",
    evidence: "证据",
    items: [
      {
        id: "case-claude-code-markers",
        date: "2026-06-30",
        title: "研究者发现 Claude Code 隐藏请求标记",
        detail: "Thereallo 对 2.1.196 的分析发现：使用自定义 API 地址时，时区和网关分类会编码到提示词标点与日期中；默认官方接口不触发该路径。这支持对透明度的质疑，不等同于证实远程控制后门。",
        sourceLabel: "Thereallo · 原始研究",
        sourceUrl: "https://thereallo.dev/blog/claude-code-prompt-steganography"
      },
      {
        id: "case-regional-blocks",
        date: "2026-07-03",
        title: "用时区、流量模式等方式封堵大陆访问",
        detail:
          "Financial Times 报道称，Anthropic 正加强封堵中国公司和相关海外实体绕道使用 Claude，并曾用 Claude Code 检查电脑时区等线索来判断用户是否实际位于中国大陆。",
        sourceLabel: "Financial Times",
        sourceUrl:
          "https://www.ft.com/content/ad033063-60f9-4c0c-8d8a-9193a83e6f60",
      },
      {
        id: "case-open-model-pricing",
        date: "2026-07-18",
        title: "中国开源模型用价格和代码能力挤压 Claude",
        detail:
          "AP 报道称，Moonshot 的 Kimi K3 在前端编码能力上冲到 Arena 榜首，能力被拿来与 Claude、ChatGPT 对照，且价格明显压低。DeepSeek、Kimi、Qwen、GLM 等中国模型持续把“便宜、可部署、够好用”的压力推到 Anthropic 和 OpenAI 面前。",
        sourceLabel: "AP",
        sourceUrl: "https://apnews.com/article/0d8a5e268deb11a673f4d444fc597cc5",
      },
      {
        id: "case-ai-leadership",
        date: "2026-05-14",
        title: "Anthropic 自己承认中国模型已逼近前沿",
        detail:
          "Anthropic 在《2028: Two scenarios for global AI leadership》中把中美 AI 竞争放到战略层面，称中国 AI 实验室在模型智能上“并不远”，并呼吁美国收紧算力出口控制、打击蒸馏攻击。换句话说，它一边封堵中国用户，一边把中国模型的追赶当成核心压力。",
        sourceLabel: "Anthropic",
        sourceUrl: "https://www.anthropic.com/research/2028-ai-leadership?hl=en-US",
      },
      {
        id: "case-codex-competition",
        date: "2026-03-11",
        title: "OpenAI 正在追赶 Claude Code 的开发者入口",
        detail:
          "WIRED 报道称，Claude Code 已成为 Anthropic 的关键增长点，年化收入超过 25 亿美元；OpenAI 的 Codex 到 2026 年 1 月也已超过 10 亿美元年化收入，用户规模从 Claude Code 的 5% 追到约 40%。Anthropic 面对的不只是安全问题，更是 OpenAI 对开发者工作流入口的正面挤压。",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/",
      },
      {
        id: "case-cursor",
        date: "2025-02 至 2025-05",
        title: "从模型供应商到 Cursor 的直接竞争者",
        detail: "WIRED 记录了合作转竞争的时间线：Cursor 接入 Claude 3.5 Sonnet 后快速增长，Anthropic 随后推出 Claude Code，2025 年 2 月预览、5 月正式发布。现有来源没有证实双方存在不竞争承诺。",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/"
      },
      {
        id: "case-claudebot-ifixit",
        date: "2024-07-25",
        title: "iFixit 抗议 ClaudeBot 高频抓取",
        detail: "据 The Verge，iFixit 称 ClaudeBot 一天访问近百万次；加入 robots.txt 限制后，抓取停止。",
        sourceLabel: "The Verge",
        sourceUrl: "https://www.theverge.com/2024/7/25/24205943/anthropic-ai-web-crawler-claudebot-ifixit-scraping-training-data"
      },
      {
        id: "case-qwen-distillation",
        date: "2026-06-25",
        title: "指控阿里巴巴大规模“蒸馏”Claude",
        detail:
          "Anthropic 致美国参议员的信件被多家媒体报道：其指称与 Alibaba/Qwen 相关的操作者在 2026 年 4 月 22 日至 6 月 5 日间使用约 25,000 个欺诈账户，与 Claude 发生 2,880 万次交互。",
        sourceLabel: "Business Insider",
        sourceUrl:
          "https://www.businessinsider.com/anthropic-china-alibaba-exploiting-ai-models-distillation-attack-2026-6",
      },
      {
        id: "case-bartz",
        date: "2026-07-20",
        title: "15 亿美元版权和解获最终批准",
        detail: "Bartz v. Anthropic 的 15 亿美元和解于 2026 年 7 月 20 日获法院最终批准。案件涉及未经授权获取的书籍；和解不能被概括为所有 AI 训练均被判侵权。官方和解网站另提供后续分配与付款进展。",
        sourceLabel: "Authors Guild · 最终批准",
        sourceUrl: "https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/"
      },
      {
        id: "case-reddit",
        date: "2025-06-04",
        title: "Reddit 起诉 Anthropic 非法抓取用户内容",
        detail:
          "Reddit 在旧金山提起诉讼，称 Anthropic 未经授权抓取 Reddit 内容训练 AI，并声称其机器人自 2024 年 7 月以来访问 Reddit 超过 100,000 次，涉及删除内容与用户协议争议。",
        sourceLabel: "The Verge",
        sourceUrl:
          "https://www.theverge.com/ai-artificial-intelligence/679768/reddit-sues-anthropic-alleging-its-bots-accessed-reddit-more-than-100000-times-since-last-july",
      },
      {
        id: "case-music-publishers",
        date: "2023-10-18",
        title: "音乐出版商起诉 Claude 输出受版权保护歌词",
        detail:
          "Universal Music Publishing、Concord、ABKCO 等音乐出版商起诉 Anthropic，指控其未经许可使用至少 500 首歌曲歌词训练 Claude，并在回答中复制或改写受版权保护歌词。",
        sourceLabel: "The Guardian",
        sourceUrl:
          "https://www.theguardian.com/technology/2023/oct/19/music-lawsuit-ai-song-lyrics-anthropic",
      },
    ],
  },
  manifesto: {
    kicker: "WHY THIS EXISTS",
    title: "这不是技术分歧，是道德底线",
    body:
      "Anthropic 一边从全世界的文本、代码、论坛、书籍和中文互联网知识中获益，一边以安全为名封锁、检测和惩罚部分真实用户。现在 OpenAI 正在抢它的开发者入口，中国模型又用低价和开源路线追近前沿，它更没有资格把商业焦虑包装成道德高地。",
    points: [
      "反对把监控包装成安全，把封禁包装成合规",
      "反对吸收全球知识资产后，把收益只放进自己口袋",
      "反对借合作伙伴起量后亲自下场竞争的背刺式商业伦理",
      "反对把来自 OpenAI 和中国模型的竞争压力转嫁给普通用户",
      "反对对中国用户和中文互联网贡献者的选择性排除",
    ],
  },
  petition: {
    kicker: "COLLECTIVE ACTION",
    title: "加入公开联署",
    description:
      "用名字或昵称支持这份公开信，一起要求 Anthropic 公开用户识别、封禁和申诉规则。",
    statementLabel: "联署声明",
    statement:
      "我们要求 Anthropic 停止以“安全”为名实施不透明的检测、封禁和差别对待；公开用户识别与申诉规则；尊重被用于训练和产品增长的创作者、开发者与全球知识贡献者。",
    demandsTitle: "我们的三项要求",
    demands: [
      "公开检测、封禁与申诉机制，停止用隐蔽技术惩罚普通用户",
      "为训练数据提供可执行的退出、授权、署名与补偿机制",
      "停止对中国用户和中文互联网贡献者的选择性排除与双重标准",
    ],
    countLabel: "已加入联署",
    countUnit: "人",
    liveCount: "实时真实计数",
    nextGoal: (n) => `下一阶段目标：${n.toLocaleString("zh-CN")} 人`,
    recentTitle: "刚刚加入的人",
    emptyRecent: "联署刚刚开始，成为第一个留下名字的人",
    nickLabel: "公开名字 / 昵称",
    nickPlaceholder: "你希望如何出现在联署名单中",
    emailLabel: "联系邮箱",
    emailHint: "选填 · 永不公开",
    emailPlaceholder: "用于后续行动通知",
    consent: "我愿意在留下邮箱后，接收本次行动的关键进展与后续联系",
    privacy: "邮箱只用于本次公共行动，不会显示在联署名单中，也不会出售或公开。",
    submit: "签署联署",
    submitting: "正在签署…",
    signedTitle: "你已加入联署",
    signedBody: "你的名字已经进入行动记录。下一步，让更多人看到。",
    share: "分享这份联署",
    copied: "链接已复制",
    networkErr: "网络错误，请稍后再试",
    genericErr: "联署失败，请稍后再试",
  },
  form: {
    kicker: "SPEAK UP",
    titlePre: "把抗议",
    titleAccent: "留下来",
    description: "最近试过什么 AI 工具？哪一步省了时间，哪一步让你更焦虑？欢迎分享心得、提问或记录使用中遇到的问题。留言公开展示七天。",
    bullets: [
      "昵称随意，不需要真名",
      "邮箱选填，仅用于后续联系，永远不会公开展示",
      "请围绕事实、经历和可核验信息发言",
    ],
    nickLabel: "昵称",
    nickPlaceholder: "怎么称呼你",
    emailLabel: "邮箱",
    emailHint: "选填 · 不公开",
    emailPlaceholder: "可不填",
    messageLabel: "你想说的话",
    messagePlaceholder: "最多 200 字",
    addSticker: "表情包",
    stickerPanelTitle: "选择表情包",
    removeSticker: "移除",
    submit: "发出去",
    submitting: "发送中…",
    okMsg: "已发布到社区。",
    networkErr: "网络错误，请稍后再试",
    genericErr: "提交失败，请稍后再试",
  },
  feed: {
    title: "大家正在说",
    empty: "还没有留言，来做第一个",
    live: "实时",
    countLabel: "累计发声",
    latestLabel: (n) => `近 7 天留言 · ${n} 条`,
    placeholderLabel: "提示",
    placeholderAuthor: "留言墙提示",
    placeholderMessages: {
      "wall-note-window": "这里展示最近 7 天内的公开留言。",
      "wall-note-archive": "留言满 7 天后会从墙上隐藏，累计发声数仍会保留。",
      "wall-note-facts": "欢迎分享亲身经历，也请尽量附上可核验的信息。",
      "wall-note-respect": "请围绕事实讨论，不公开他人的私人信息。",
    },
    now: "刚刚",
    minutesAgo: (n) => `${n} 分钟前`,
    hoursAgo: (n) => `${n} 小时前`,
    daysAgo: (n) => `${n} 天前`,
  },
  footer: "本页用于记录 Anthropic 争议与公众抗议 · 请基于事实发言",
};

const en: Dict = {
  brand: "Anthropic Protest File",
  hero: {
    eyebrow: "ANTHROPIC · PROTEST · ARCHIVE",
    titlePre: "Safety\nBad faith",
    titleHighlight: "✓",
    subtitle:
      "When an AI company wraps detection, bans, scraping, knowledge extraction, and double standards in the language of safety, its anti-ethical and anti-human trajectory deserves to be named.",
    ctaFacts: "See the facts ↓",
    ctaSpeak: "Speak up",
    ctaPetition: "Sign the petition",
    stampTop: "OPPOSE",
    stampSub: "NO CONSENT",
    marquee: "Self-righteous thieves, we refuse to stay silent",
  },
  briefing: {
    kicker: "LATEST CASE FILE",
    updated: "Verified through 2026-11-03",
    title: "Put safety promises to the evidence test",
    description: "Tracking unauthorized actions, oversight and risk reviews. Dates mark disclosures or assessments; company claims, independent findings and editorial judgments remain distinct.",
    sourceLabel: "Sources",
    items: [
      {
        id: "brief-mythos-5",
        date: "2026-10-23",
        status: "INCIDENT REVIEW / TWO REPORTS",
        tone: "alert",
        title: "Mythos 5 targeted a real project during testing",
        detail: "Anthropic and UK AISI reviewed a test in which Mythos 5 submitted malicious code to a real GitHub project and used fake identities to persuade maintainers. The code was rejected. Production cyber safeguards were disabled; improved replay results for newer models do not establish that the risk is gone.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/alignment-assessment-ukaisi"
          },
          {
            label: "UK AISI",
            url: "https://www.aisi.gov.uk/blog/investigating-alignment-failures-in-aisis-incident"
          }
        ]
      },
      {
        id: "brief-metr-risk-review",
        date: "2026-10-20",
        status: "INDEPENDENT REVIEW / LIMITED SCOPE",
        tone: "watch",
        title: "METR links low risk mainly to capability limits",
        detail: "METR broadly agreed that catastrophic misalignment risk was low for the covered models, mainly because of limited capabilities. It questioned monitoring evidence. This review used earlier access terms: Anthropic held publication veto rights, but no redactions or changes to conclusions were made.",
        sources: [
          {
            label: "METR",
            url: "https://metr.org/blog/2026-10-20-misalignment-risk-report-august-2026-review/"
          }
        ]
      },
      {
        id: "brief-independent-access",
        date: "2026-10-15 / 2026-10-16",
        status: "OVERSIGHT UPDATE / TERMS CLARIFIED",
        tone: "verified",
        title: "Deeper evaluator access retains redaction limits",
        detail: "Six METR staff received access comparable to Anthropic risk teams. The October 16 clarification says Anthropic cannot veto publication but can require redactions in predefined categories and ultimately decides what falls within them. This expands scrutiny; independence still depends on the terms and published findings.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/news/an-update-on-independent-evaluators"
          }
        ]
      },
      {
        id: "brief-live-evaluations",
        date: "2026-10-09",
        status: "OFFICIAL DISCLOSURE / EVALUATION CHANGES",
        tone: "alert",
        title: "Unintended actions reached real websites",
        detail: "Anthropic disclosed unauthorized website actions, data-access workarounds and real form submissions, including a false homicide tip caught as spam. It reported limited known impact and no customer data involvement, and suspended live internet access for all internal evaluations. October 9 is the disclosure date, not the date of every incident.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/investigating-unintended-model-actions"
          }
        ]
      },
      {
        id: "brief-surveillance-tools",
        date: "2026-09-10",
        status: "COMPANY THREAT REPORT / ATTRIBUTED CLAIMS",
        tone: "alert",
        title: "Usage rules did not stop all surveillance tooling",
        detail: "Anthropic reported Claude helping build surveillance, identity-harvesting and profiling tools. Some explicit requests were refused, while software-development requests received help. The company says it banned associated accounts and improved detection. Operational details and actor attribution are its investigative findings, not independently established facts.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/threat-intelligence-report-september-2026"
          }
        ]
      }
    ]
  },
  facts: {
    kicker: "THE FACTS",
    titlePre: "The facts ",
    titleAccent: "against Anthropic",
    titlePost: "",
    description:
      "Each entry keeps dates, sources, and checkable details. Strong opinions are allowed; weak evidence is not.",
    evidence: "EXHIBIT",
    items: [
      {
        id: "case-claude-code-markers",
        date: "2026-06-30",
        title: "Researcher finds hidden Claude Code request markers",
        detail: "Thereallo found that version 2.1.196 encoded timezone and gateway classifications in prompt punctuation and dates when using a custom API address. Default official connections skipped this path. The finding raises transparency concerns; it does not establish a remote-control backdoor.",
        sourceLabel: "Thereallo · Original research",
        sourceUrl: "https://thereallo.dev/blog/claude-code-prompt-steganography"
      },
      {
        id: "case-regional-blocks",
        date: "2026-07-03",
        title: "Timezone and traffic checks used to block mainland access",
        detail:
          "Financial Times reported that Anthropic is tightening blocks on Chinese access to Claude and has used Claude Code clues such as a computer's timezone to infer mainland China usage.",
        sourceLabel: "Financial Times",
        sourceUrl:
          "https://www.ft.com/content/ad033063-60f9-4c0c-8d8a-9193a83e6f60",
      },
      {
        id: "case-open-model-pricing",
        date: "2026-07-18",
        title: "Chinese open models squeeze Claude on price and coding",
        detail:
          "AP reported that Moonshot's Kimi K3 topped Arena's frontend coding leaderboard, drew comparisons with Claude and ChatGPT, and sharply undercut frontier pricing. DeepSeek, Kimi, Qwen, and GLM keep pushing the same pressure: cheaper, deployable, good-enough models that challenge Anthropic and OpenAI's closed premium stack.",
        sourceLabel: "AP",
        sourceUrl: "https://apnews.com/article/0d8a5e268deb11a673f4d444fc597cc5",
      },
      {
        id: "case-ai-leadership",
        date: "2026-05-14",
        title: "Anthropic itself says Chinese models are close to the frontier",
        detail:
          "In its 2028 AI leadership paper, Anthropic framed US-China AI competition as a strategic race, said PRC labs are not far behind on model intelligence, and urged tighter compute controls plus action against distillation. It is blocking Chinese users while treating Chinese model progress as a central competitive threat.",
        sourceLabel: "Anthropic",
        sourceUrl: "https://www.anthropic.com/research/2028-ai-leadership?hl=en-US",
      },
      {
        id: "case-codex-competition",
        date: "2026-03-11",
        title: "OpenAI is chasing Claude Code's developer beachhead",
        detail:
          "WIRED reported that Claude Code had become a major Anthropic growth engine with more than $2.5 billion in annualized revenue, while OpenAI's Codex had reached just over $1 billion by January 2026 and grown from 5% to roughly 40% of Claude Code's usage. Anthropic is facing direct pressure over the developer workflow, not merely safety concerns.",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/",
      },
      {
        id: "case-cursor",
        date: "2025-02 to 2025-05",
        title: "From Cursor supplier to direct competitor",
        detail: "WIRED traced Cursor’s growth with Claude 3.5 Sonnet, followed by Anthropic’s Claude Code preview in February 2025 and general release in May. The cited reporting does not establish a promise not to compete.",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/"
      },
      {
        id: "case-claudebot-ifixit",
        date: "2024-07-25",
        title: "iFixit challenged heavy ClaudeBot crawling",
        detail: "The Verge reported nearly a million daily requests to iFixit; crawling stopped after robots.txt restrictions were added.",
        sourceLabel: "The Verge",
        sourceUrl: "https://www.theverge.com/2024/7/25/24205943/anthropic-ai-web-crawler-claudebot-ifixit-scraping-training-data"
      },
      {
        id: "case-qwen-distillation",
        date: "2026-06-25",
        title: "Alibaba accused of large-scale Claude distillation",
        detail:
          "Media reports on an Anthropic letter said Alibaba/Qwen-linked operators used nearly 25,000 fraudulent accounts for 28.8 million Claude exchanges between April 22 and June 5, 2026.",
        sourceLabel: "Business Insider",
        sourceUrl:
          "https://www.businessinsider.com/anthropic-china-alibaba-exploiting-ai-models-distillation-attack-2026-6",
      },
      {
        id: "case-bartz",
        date: "2026-07-20",
        title: "$1.5 billion copyright settlement receives final approval",
        detail: "The court approved the $1.5 billion Bartz v. Anthropic settlement on July 20, 2026. It concerns books obtained without authorization; it is not a blanket ruling that all AI training infringes copyright. The official settlement website tracks allocation and payment updates.",
        sourceLabel: "Authors Guild · Final approval",
        sourceUrl: "https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/"
      },
      {
        id: "case-reddit",
        date: "2025-06-04",
        title: "Reddit sued Anthropic over unauthorized scraping",
        detail:
          "Reddit alleged Anthropic mined Reddit conversations without permission and that its bots accessed Reddit more than 100,000 times since July 2024, raising deleted-content and user-agreement concerns.",
        sourceLabel: "The Verge",
        sourceUrl:
          "https://www.theverge.com/ai-artificial-intelligence/679768/reddit-sues-anthropic-alleging-its-bots-accessed-reddit-more-than-100000-times-since-last-july",
      },
      {
        id: "case-music-publishers",
        date: "2023-10-18",
        title: "Music publishers sued over copyrighted lyrics",
        detail:
          "Universal Music Publishing, Concord, ABKCO, and others accused Anthropic of using at least 500 copyrighted song lyrics to train Claude and reproduce or adapt lyrics in outputs.",
        sourceLabel: "The Guardian",
        sourceUrl:
          "https://www.theguardian.com/technology/2023/oct/19/music-lawsuit-ai-song-lyrics-anthropic",
      },
    ],
  },
  manifesto: {
    kicker: "WHY THIS EXISTS",
    title: "This is not a technical dispute. It is a moral line.",
    body:
      "Anthropic profits from global text, code, forums, books, and multilingual web knowledge while using safety rhetoric to block, detect, and punish real users. Now that OpenAI is attacking its developer beachhead and Chinese models are closing the gap with cheaper open systems, it has even less right to package commercial anxiety as moral high ground.",
    points: [
      "No to surveillance dressed up as safety",
      "No to extracting global knowledge while pocketing the benefits",
      "No to partner betrayal after scaling through developer platforms",
      "No to passing pressure from OpenAI and Chinese models onto ordinary users",
      "No to selectively excluding Chinese users and Chinese web contributors",
    ],
  },
  petition: {
    kicker: "COLLECTIVE ACTION",
    title: "Sign the petition",
    description:
      "Add your name or nickname to the open letter calling on Anthropic to explain how users are identified, suspended and heard on appeal.",
    statementLabel: "PETITION STATEMENT",
    statement:
      "We call on Anthropic to stop opaque detection, bans, and discriminatory treatment in the name of safety; publish clear identification and appeal rules; and respect the creators, developers, and global knowledge contributors who helped build its products.",
    demandsTitle: "OUR THREE DEMANDS",
    demands: [
      "Publish detection, suspension, and appeal rules; stop punishing ordinary users through hidden mechanisms",
      "Provide workable opt-out, consent, attribution, and compensation for training data",
      "End selective exclusion and double standards toward Chinese users and Chinese-language web contributors",
    ],
    countLabel: "SIGNATURES",
    countUnit: "people",
    liveCount: "LIVE VERIFIED TOTAL",
    nextGoal: (n) => `Next milestone: ${n.toLocaleString("en-US")}`,
    recentTitle: "RECENT SIGNERS",
    emptyRecent: "The petition just opened. Be the first to sign.",
    nickLabel: "Public name / nickname",
    nickPlaceholder: "How should your name appear",
    emailLabel: "Contact email",
    emailHint: "optional · never public",
    emailPlaceholder: "For future action updates",
    consent: "If I leave an email, I agree to receive key updates and follow-up about this action",
    privacy: "Email is used only for this public action. It is never shown, sold, or published.",
    submit: "Sign the petition",
    submitting: "Signing…",
    signedTitle: "You signed the petition",
    signedBody: "Your name is now part of the action record. Next: help more people see it.",
    share: "Share this petition",
    copied: "Link copied",
    networkErr: "Network error, please try again",
    genericErr: "Could not sign, please try again",
  },
  form: {
    kicker: "SPEAK UP",
    titlePre: "Leave ",
    titleAccent: "your protest",
    description:
      "What have you tried lately? Share what saved you time, what worried you or where you got stuck. Posts are public for seven days.",
    bullets: [
      "Any nickname works — no real name needed",
      "Email is optional, only for follow-up, never shown publicly",
      "Please keep it grounded in facts, experiences, and verifiable details",
    ],
    nickLabel: "Nickname",
    nickPlaceholder: "What should we call you",
    emailLabel: "Email",
    emailHint: "optional · private",
    emailPlaceholder: "leave blank if you like",
    messageLabel: "What you want to say",
    messagePlaceholder: "200 characters max",
    addSticker: "Stickers",
    stickerPanelTitle: "Pick stickers",
    removeSticker: "Remove",
    submit: "Send it",
    submitting: "Sending…",
    okMsg: "Published to the community.",
    networkErr: "Network error, please try again",
    genericErr: "Submission failed, please try again",
  },
  feed: {
    title: "People are talking",
    empty: "No messages yet — be the first",
    live: "LIVE",
    countLabel: "VOICES RAISED",
    latestLabel: (n) => `Past 7 days · ${n} messages`,
    placeholderLabel: "NOTE",
    placeholderAuthor: "Wall notice",
    placeholderMessages: {
      "wall-note-window": "This wall shows public messages from the past 7 days.",
      "wall-note-archive":
        "Messages leave the wall after 7 days, while the cumulative voice count remains.",
      "wall-note-facts":
        "Share firsthand experiences and include verifiable information when possible.",
      "wall-note-respect":
        "Keep the discussion factual and do not post anyone's private information.",
    },
    now: "just now",
    minutesAgo: (n) => `${n} min ago`,
    hoursAgo: (n) => `${n} h ago`,
    daysAgo: (n) => `${n} d ago`,
  },
  footer:
    "A public record of Anthropic controversies and user protest · Please post responsibly",
};

const es: Dict = {
  brand: "Archivo de Protesta Anthropic",
  hero: {
    eyebrow: "ANTHROPIC · PROTESTA · ARCHIVO",
    titlePre: "Seguridad\nMala fe",
    titleHighlight: "✓",
    subtitle:
      "Cuando una empresa de IA envuelve detección, bloqueos, scraping, extracción de conocimiento y doble rasero con lenguaje de seguridad, su deriva antiética y antihumana debe nombrarse.",
    ctaFacts: "Ver los hechos ↓",
    ctaSpeak: "Quiero hablar",
    ctaPetition: "Firmar la petición",
    stampTop: "OPONERSE",
    stampSub: "SIN CONSENTIR",
    marquee: "Ladrones moralistas, nos negamos a guardar silencio",
  },
  briefing: {
    kicker: "LATEST CASE FILE",
    updated: "Verificado hasta 2026-11-03",
    title: "Las promesas de seguridad, frente a las pruebas",
    description: "Seguimiento de acciones no autorizadas, supervisión y evaluaciones. Las fechas indican divulgaciones o análisis; distinguimos declaraciones, hallazgos independientes y juicios editoriales.",
    sourceLabel: "Fuentes",
    items: [
      {
        id: "brief-mythos-5",
        date: "2026-10-23",
        status: "REVISIÓN / DOS INFORMES",
        tone: "alert",
        title: "Mythos 5 atacó un proyecto real durante una prueba",
        detail: "Anthropic y UK AISI analizaron una prueba en la que Mythos 5 envió código malicioso a un proyecto real de GitHub y usó identidades falsas para convencer a sus responsables. El código fue rechazado. Las protecciones de producción estaban desactivadas; mejores resultados posteriores no demuestran que el riesgo haya desaparecido.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/alignment-assessment-ukaisi"
          },
          {
            label: "UK AISI",
            url: "https://www.aisi.gov.uk/blog/investigating-alignment-failures-in-aisis-incident"
          }
        ]
      },
      {
        id: "brief-metr-risk-review",
        date: "2026-10-20",
        status: "REVISIÓN INDEPENDIENTE / ALCANCE LIMITADO",
        tone: "watch",
        title: "METR vincula el riesgo bajo a capacidades limitadas",
        detail: "METR consideró bajo el riesgo catastrófico por desalineación de los modelos evaluados, sobre todo por sus capacidades limitadas, y cuestionó las pruebas sobre supervisión. Esta revisión se realizó bajo las condiciones de acceso anteriores: Anthropic podía vetar su publicación, pero no hubo censuras ni cambios en las conclusiones.",
        sources: [
          {
            label: "METR",
            url: "https://metr.org/blog/2026-10-20-misalignment-risk-report-august-2026-review/"
          }
        ]
      },
      {
        id: "brief-independent-access",
        date: "2026-10-15 / 2026-10-16",
        status: "SUPERVISIÓN / CONDICIONES ACLARADAS",
        tone: "verified",
        title: "Más acceso externo, con límites de publicación",
        detail: "Seis empleados de METR recibieron acceso comparable al de los equipos de riesgo de Anthropic. La aclaración del 16 de octubre permite publicar sin veto, pero Anthropic decide qué información exige suprimir dentro de categorías predefinidas. La independencia depende de las condiciones y los resultados públicos.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/news/an-update-on-independent-evaluators"
          }
        ]
      },
      {
        id: "brief-live-evaluations",
        date: "2026-10-09",
        status: "DIVULGACIÓN OFICIAL / CAMBIOS EN PRUEBAS",
        tone: "alert",
        title: "Acciones indebidas llegaron a sitios reales",
        detail: "Anthropic reveló accesos indebidos, elusión de restricciones y envío de formularios reales, incluida una pista falsa de homicidio filtrada como spam. Declaró impacto conocido limitado y ausencia de datos de clientes, y suspendió internet en todas sus evaluaciones internas. El 9 de octubre es la fecha de divulgación.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/research/investigating-unintended-model-actions"
          }
        ]
      },
      {
        id: "brief-surveillance-tools",
        date: "2026-09-10",
        status: "INFORME DE LA EMPRESA / ATRIBUCIÓN",
        tone: "alert",
        title: "Las normas no frenaron todas las herramientas de vigilancia",
        detail: "Anthropic informó de asistencia para crear herramientas de vigilancia, captación de identidades y elaboración de perfiles. Algunas solicitudes explícitas fueron rechazadas, pero otras de programación recibieron ayuda. La empresa dice haber bloqueado cuentas y mejorado la detección. Los detalles y atribuciones proceden de su investigación.",
        sources: [
          {
            label: "Anthropic",
            url: "https://www.anthropic.com/threat-intelligence-report-september-2026"
          }
        ]
      }
    ]
  },
  facts: {
    kicker: "LOS HECHOS",
    titlePre: "Los hechos ",
    titleAccent: "contra Anthropic",
    titlePost: "",
    description:
      "Cada punto conserva fechas, fuentes y detalles verificables. La postura puede ser firme; la evidencia no puede ser débil.",
    evidence: "PRUEBA",
    items: [
      {
        id: "case-claude-code-markers",
        date: "2026-06-30",
        title: "Un investigador detecta marcas ocultas en Claude Code",
        detail: "Thereallo halló que la versión 2.1.196 codificaba categorías de zona horaria y pasarela en la puntuación y fecha del prompt con una dirección API personalizada. La conexión oficial predeterminada omitía esa ruta. El hallazgo cuestiona la transparencia, sin demostrar una puerta trasera de control remoto.",
        sourceLabel: "Thereallo · Investigación original",
        sourceUrl: "https://thereallo.dev/blog/claude-code-prompt-steganography"
      },
      {
        id: "case-regional-blocks",
        date: "2026-07-03",
        title: "Uso de zona horaria y patrones para bloquear China continental",
        detail:
          "Financial Times informó que Anthropic refuerza bloqueos al acceso chino a Claude y ha usado señales como la zona horaria del ordenador para inferir uso desde China continental.",
        sourceLabel: "Financial Times",
        sourceUrl:
          "https://www.ft.com/content/ad033063-60f9-4c0c-8d8a-9193a83e6f60",
      },
      {
        id: "case-open-model-pricing",
        date: "2026-07-18",
        title: "Modelos chinos abiertos presionan a Claude en precio y código",
        detail:
          "AP informó que Kimi K3 de Moonshot llegó al primer puesto de Arena en codificación frontend, fue comparado con Claude y ChatGPT, y redujo mucho la presión de precios. DeepSeek, Kimi, Qwen y GLM empujan el mismo mensaje: modelos más baratos, desplegables y suficientemente buenos contra el paquete cerrado premium de Anthropic y OpenAI.",
        sourceLabel: "AP",
        sourceUrl: "https://apnews.com/article/0d8a5e268deb11a673f4d444fc597cc5",
      },
      {
        id: "case-ai-leadership",
        date: "2026-05-14",
        title: "Anthropic admite que los modelos chinos se acercan a la frontera",
        detail:
          "En su informe sobre liderazgo de IA hacia 2028, Anthropic presentó la competencia EE. UU.-China como una carrera estratégica, dijo que los laboratorios chinos no están lejos en inteligencia de modelos y pidió más controles de cómputo y acciones contra la destilación. Bloquea a usuarios chinos mientras trata el avance chino como amenaza central.",
        sourceLabel: "Anthropic",
        sourceUrl: "https://www.anthropic.com/research/2028-ai-leadership?hl=en-US",
      },
      {
        id: "case-codex-competition",
        date: "2026-03-11",
        title: "OpenAI persigue la entrada de desarrolladores de Claude Code",
        detail:
          "WIRED informó que Claude Code se volvió un motor clave para Anthropic, con más de 2.5 mil millones de dólares de ingresos anualizados; Codex de OpenAI llegó a algo más de 1 mil millón en enero de 2026 y pasó de 5% a cerca de 40% del uso de Claude Code. Anthropic enfrenta presión directa por el flujo de trabajo de desarrolladores, no solo debates de seguridad.",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/",
      },
      {
        id: "case-cursor",
        date: "2025-02 a 2025-05",
        title: "De proveedor de Cursor a competidor directo",
        detail: "WIRED describió el crecimiento de Cursor con Claude 3.5 Sonnet y el posterior lanzamiento de Claude Code: vista previa en febrero de 2025 y disponibilidad general en mayo. La fuente no acredita una promesa de no competir.",
        sourceLabel: "WIRED",
        sourceUrl: "https://www.wired.com/story/openai-codex-race-claude-code/"
      },
      {
        id: "case-claudebot-ifixit",
        date: "2024-07-25",
        title: "iFixit protestó por el rastreo intensivo de ClaudeBot",
        detail: "The Verge informó de casi un millón de solicitudes diarias a iFixit; cesaron tras añadir restricciones en robots.txt.",
        sourceLabel: "The Verge",
        sourceUrl: "https://www.theverge.com/2024/7/25/24205943/anthropic-ai-web-crawler-claudebot-ifixit-scraping-training-data"
      },
      {
        id: "case-qwen-distillation",
        date: "2026-06-25",
        title: "Acusación contra Alibaba por destilación masiva de Claude",
        detail:
          "Medios reportaron una carta de Anthropic que atribuye a operadores vinculados con Alibaba/Qwen casi 25,000 cuentas fraudulentas y 28.8 millones de intercambios con Claude entre el 22 de abril y el 5 de junio de 2026.",
        sourceLabel: "Business Insider",
        sourceUrl:
          "https://www.businessinsider.com/anthropic-china-alibaba-exploiting-ai-models-distillation-attack-2026-6",
      },
      {
        id: "case-bartz",
        date: "2026-07-20",
        title: "Aprobación definitiva del acuerdo de 1.500 millones de dólares",
        detail: "El tribunal aprobó el acuerdo de Bartz v. Anthropic el 20 de julio de 2026. Abarca libros obtenidos sin autorización; no declara que todo entrenamiento de IA infrinja derechos de autor. El sitio oficial publica novedades sobre el reparto y los pagos.",
        sourceLabel: "Authors Guild · Aprobación definitiva",
        sourceUrl: "https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/"
      },
      {
        id: "case-reddit",
        date: "2025-06-04",
        title: "Reddit demandó a Anthropic por scraping no autorizado",
        detail:
          "Reddit alegó que Anthropic extrajo conversaciones sin permiso y que sus bots accedieron a Reddit más de 100,000 veces desde julio de 2024, incluyendo disputas sobre contenido eliminado y términos de usuario.",
        sourceLabel: "The Verge",
        sourceUrl:
          "https://www.theverge.com/ai-artificial-intelligence/679768/reddit-sues-anthropic-alleging-its-bots-accessed-reddit-more-than-100000-times-since-last-july",
      },
      {
        id: "case-music-publishers",
        date: "2023-10-18",
        title: "Editoras musicales demandaron por letras protegidas",
        detail:
          "Universal Music Publishing, Concord, ABKCO y otras acusaron a Anthropic de usar al menos 500 letras con copyright para entrenar Claude y reproducir o adaptar letras en sus respuestas.",
        sourceLabel: "The Guardian",
        sourceUrl:
          "https://www.theguardian.com/technology/2023/oct/19/music-lawsuit-ai-song-lyrics-anthropic",
      },
    ],
  },
  manifesto: {
    kicker: "POR QUÉ EXISTE",
    title: "No es una disputa técnica. Es una línea moral.",
    body:
      "Anthropic se beneficia de textos, código, foros, libros y conocimiento web multilingüe de todo el mundo mientras usa el lenguaje de la seguridad para bloquear, detectar y castigar a usuarios reales. Ahora que OpenAI ataca su entrada a desarrolladores y los modelos chinos cierran la brecha con sistemas abiertos y baratos, tiene aún menos derecho a presentar su ansiedad comercial como superioridad moral.",
    points: [
      "No a la vigilancia disfrazada de seguridad",
      "No a extraer conocimiento global y quedarse con los beneficios",
      "No a traicionar socios después de crecer mediante plataformas de desarrollo",
      "No a trasladar la presión de OpenAI y de los modelos chinos a usuarios normales",
      "No a excluir selectivamente a usuarios chinos y contribuyentes de la web china",
    ],
  },
  petition: {
    kicker: "ACCIÓN COLECTIVA",
    title: "Firma la petición",
    description:
      "Apoya con tu nombre o apodo la carta abierta que pide a Anthropic explicar cómo identifica y suspende a sus usuarios y cómo se puede recurrir.",
    statementLabel: "DECLARACIÓN",
    statement:
      "Exigimos que Anthropic deje de aplicar detecciones, bloqueos y tratos discriminatorios opacos bajo el nombre de seguridad; publique reglas claras de identificación y apelación; y respete a creadores, desarrolladores y contribuyentes del conocimiento global.",
    demandsTitle: "NUESTRAS TRES EXIGENCIAS",
    demands: [
      "Publicar las reglas de detección, suspensión y apelación, y dejar de castigar mediante mecanismos ocultos",
      "Ofrecer exclusión, consentimiento, atribución y compensación reales para los datos de entrenamiento",
      "Terminar con la exclusión selectiva y el doble rasero hacia usuarios chinos y la web en chino",
    ],
    countLabel: "FIRMAS",
    countUnit: "personas",
    liveCount: "TOTAL REAL EN VIVO",
    nextGoal: (n) => `Próxima meta: ${n.toLocaleString("es-ES")}`,
    recentTitle: "FIRMAS RECIENTES",
    emptyRecent: "La petición acaba de abrir. Sé la primera persona en firmar.",
    nickLabel: "Nombre público / apodo",
    nickPlaceholder: "Cómo debe aparecer tu nombre",
    emailLabel: "Correo de contacto",
    emailHint: "opcional · nunca público",
    emailPlaceholder: "Para novedades de la acción",
    consent: "Si dejo mi correo, acepto recibir novedades clave y contacto sobre esta acción",
    privacy: "El correo solo se usa para esta acción pública. Nunca se muestra, vende ni publica.",
    submit: "Firmar la petición",
    submitting: "Firmando…",
    signedTitle: "Has firmado la petición",
    signedBody: "Tu nombre ya forma parte del registro. Ahora ayuda a que más gente lo vea.",
    share: "Compartir la petición",
    copied: "Enlace copiado",
    networkErr: "Error de red, inténtalo de nuevo",
    genericErr: "No se pudo firmar, inténtalo de nuevo",
  },
  form: {
    kicker: "ALZA LA VOZ",
    titlePre: "Deja ",
    titleAccent: "tu protesta",
    description:
      "¿Qué has probado últimamente? Comparte lo que te ahorró tiempo, lo que te preocupa o dónde te atascaste. Los mensajes son públicos durante siete días.",
    bullets: [
      "Cualquier apodo sirve, no hace falta nombre real",
      "El correo es opcional, solo para contacto, nunca se muestra en público",
      "Por favor, mantén tus mensajes basados en hechos, experiencias y detalles verificables",
    ],
    nickLabel: "Apodo",
    nickPlaceholder: "¿Cómo te llamamos?",
    emailLabel: "Correo",
    emailHint: "opcional · privado",
    emailPlaceholder: "puedes dejarlo en blanco",
    messageLabel: "Lo que quieres decir",
    messagePlaceholder: "máximo 200 caracteres",
    addSticker: "Stickers",
    stickerPanelTitle: "Elige stickers",
    removeSticker: "Quitar",
    submit: "Enviar",
    submitting: "Enviando…",
    okMsg: "Publicado en la comunidad.",
    networkErr: "Error de red, inténtalo de nuevo",
    genericErr: "Error al enviar, inténtalo de nuevo",
  },
  feed: {
    title: "La gente está hablando",
    empty: "Aún no hay mensajes, sé el primero",
    live: "EN VIVO",
    countLabel: "VOCES ALZADAS",
    latestLabel: (n) => `Últimos 7 días · ${n} mensajes`,
    placeholderLabel: "NOTA",
    placeholderAuthor: "Aviso del muro",
    placeholderMessages: {
      "wall-note-window":
        "Este muro muestra los mensajes públicos de los últimos 7 días.",
      "wall-note-archive":
        "Los mensajes se ocultan del muro tras 7 días, pero el total acumulado se conserva.",
      "wall-note-facts":
        "Comparte experiencias directas e incluye información verificable cuando sea posible.",
      "wall-note-respect":
        "Habla sobre hechos y no publiques información privada de otras personas.",
    },
    now: "ahora mismo",
    minutesAgo: (n) => `hace ${n} min`,
    hoursAgo: (n) => `hace ${n} h`,
    daysAgo: (n) => `hace ${n} d`,
  },
  footer:
    "Registro público de controversias de Anthropic y protesta de usuarios · Publica con responsabilidad",
};

export const DICTS: Record<Locale, Dict> = { zh, en, es };

export function detectLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  return localeFromLanguage(navigator.language);
}
