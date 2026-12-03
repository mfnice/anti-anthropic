# AI After Hours

围绕 AI 焦虑、工具体验和公平使用的独立社区。中文、英语和西班牙语版在同一首页提供指南、新闻、播客、视频、讨论和联署。原有文章、Anthropic 档案和发声墙链接均可继续访问。

文章位于 `/articles`、`/en/articles` 和 `/es/articles`，每篇有独立地址。原创指南和公平准入声明位于 `lib/community-articles.ts`，历史报道由 `lib/journal.ts` 汇总，并通过 `/feed.xml` 提供订阅。

首页在服务端读取 36氪、The Verge、Google 和 Hugging Face 的公开 RSS，以及 Latent Space 的播客 RSS。订阅地址位于 `lib/publisher-feeds.ts`。订阅结果缓存一小时，有访问时触发过期缓存的刷新。新闻保留发布方原文和链接，全部新闻源不可用时显示站内报道。播客使用发布方提供的音频，视频点击后加载 YouTube 播放器。

站点地图位于 `/sitemap.xml`，正式域名由 `NEXT_PUBLIC_SITE_URL` 决定，默认使用 `https://www.anti-anthropic.com`。三语页面各自配置规范链接和语言版本。

## 本地跑起来

```bash
npm install
npm run dev
```

开发模式下，留言、档案讨论和联署都可以使用进程内存预览，重启后清空。正式部署使用 Supabase 持久化。

## 接入 Supabase（正式使用）

1. 在 [supabase.com](https://supabase.com) 建一个免费项目
2. 在 Dashboard → SQL Editor 里执行 `supabase/schema.sql`
3. 复制 `.env.example` 为 `.env.local`，填入 Dashboard → Settings → API 里的 URL 和 `service_role` key
4. 重启 `npm run dev`，留言自动落库

## 公开表单的人机验证

发帖、联署和档案讨论支持 Cloudflare Turnstile。启用后，服务端会在保存前检查单次使用的验证凭证、网站域名和对应操作。只有服务商要求进一步验证时才显示交互挑战。

1. 在 Cloudflare 面板创建 Managed 模式的 [Turnstile 控件](https://developers.cloudflare.com/turnstile/get-started/)，将正式域名添加到控件允许的域名。
2. 在部署环境设置 `NEXT_PUBLIC_TURNSTILE_SITE_KEY` 和 `TURNSTILE_SECRET_KEY`。前者在构建时读取，后者只供服务端使用。站点域名取自 `NEXT_PUBLIC_SITE_URL`，默认是 `https://www.anti-anthropic.com`。
3. 重新部署。两个变量均未设置时保留现有的表单验证和限流。只设置其中一个时，公开提交会提示验证服务不可用。

本地可用 [Cloudflare 测试密钥](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)预览。请使用真实密钥部署正式站点。

## 视觉素材

- 首页原创插画及分享封面位于 `public/media/after-hours-*`。
- 字体及许可位于 `app/fonts/`。

## 表情包库（站长自管，无用户上传）

- 目录：`lib/stickers.ts`，emoji 型直接写字符，图片型放 `public/stickers/` 再加一行 `{ id, label, src }`
- 用户在留言框点「表情包」选择，随评论一起显示在表单旁的留言墙
- 服务端按白名单校验 id、去重、上限 8 个，改造/删减库不影响老数据

## 隐私设计

- 邮箱**选填**，数据库允许 NULL
- 联署使用独立的 `petition_signatures` 表，与公开留言内容分开存储
- 公开接口只返回联署人数、昵称和时间，不返回邮箱或风控字段
- 联署邮箱只有在用户明确勾选后才会保存，仅用于本次行动的后续联系
- 公开留言可带分类、时间段、工具版本和脱敏的证据摘要。接口仅选择公开字段，邮箱和风控信息不出现在公开响应中。
- 公开留言墙只展示最近 7 天的用户留言；到期后仅从墙上隐藏，不删除数据
- 留言墙中标记为“提示”的占位内容由接口补充，不写入数据库，也不计入真实留言数

已有远程 Supabase 项目升级时，在 SQL Editor 执行
`supabase/migrations/202607240001_create_petition_signatures.sql`。迁移会把早期联署记录
从 `comments` 移到独立表，并清理内部标记。

随后执行 `supabase/migrations/202612020001_community_contributions.sql`，再部署新版应用。此迁移为既有留言增加可空字段，并创建启用 RLS 的 `thread_posts` 表。全新项目直接执行完整的 `supabase/schema.sql`。

档案讨论按条目永久 ID 归档，中英西版本共享读者投稿。时间线、简报的译文使用相同的 `id`，文章沿用原 slug。讨论独立于七天留言墙，支持信源、勘误、类似经历和更早投稿的翻页。联署人数取自签名表的精确计数，三语首页可复制本语言的声明链接并下载 PNG 卡片。

## 以后可以升级的

- 敏感词过滤 / 举报按钮
