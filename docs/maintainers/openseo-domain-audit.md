# 上游域名 openseo.so 残留排查

排查日期：2026-12-12

本仓库是 OpenSEO 的 fork，当前部署使用：

- 营销站：`https://seodeck.dev`
- App：`https://app.seodeck.dev`
- 上游：`https://openseo.so`、`https://app.openseo.so`

这份记录只回答一个问题：仓库里还有哪些地方依赖上游域名，以及哪些是漏改、哪些是有意保留。它不代表要机械替换所有 `openseo.so`。

## 结论

排除本文件后，仓库里仍有 `openseo.so` 502 处，分布在 207 个文件。大部分集中在 `src/`、`web/content/`、`docs/` 和测试里，其中不少是测试 fixture、历史发布说明、维护者文档和内容示例，不应盲改。

真正需要优先处理的是三类：

- 营销站和 app 里用户会看到、会点击、会发信的位置。
- 运行时会发出的请求，包括 User-Agent、邮件链接、OAuth/MCP metadata、分享链接。
- 发布清单和插件元数据，包括 `server.json`、plugin manifests、marketplace JSON 和 Stripe app 配置。

另一个容易漏掉的点是运行时域名不一定写在代码里。app 的认证 origin 由环境变量 `BETTER_AUTH_URL` 决定，仓库里的 `openseo.so` 扫描发现不了它。

## 数量分布

以下统计不含本文件本身。

| 区域              | 出现次数 | 文件数 |
| ----------------- | -------: | -----: |
| `src/`            |      209 |     88 |
| `web/`            |      140 |     56 |
| `docs/`           |       47 |     16 |
| `plugins/`        |       36 |     16 |
| `.agents/`        |       23 |     12 |
| `deploy/`         |       13 |      4 |
| `tests/`          |        8 |      4 |
| `.github/`        |        6 |      4 |
| `README.md`       |       10 |      1 |
| `SECURITY.md`     |        3 |      1 |
| `server.json`     |        2 |      1 |
| `.oss-scanner/`   |        2 |      1 |
| `AGENTS.md`       |        1 |      1 |
| `.claude-plugin/` |        1 |      1 |
| `.cursor-plugin/` |        1 |      1 |

统计口径：

```sh
rg -o 'openseo\.so' --hidden -g '!node_modules' -g '!.git' \
  -g '!docs/maintainers/openseo-domain-audit.md' . | wc -l
rg -l 'openseo\.so' --hidden -g '!node_modules' -g '!.git' \
  -g '!docs/maintainers/openseo-domain-audit.md' . | wc -l
```

## 用户可见或运行时残留

这些位置会直接影响用户，或者让请求、邮件、metadata 指向上游。

## 营销站 `seodeck.dev`

- `web/src/components/support/support-page.tsx`：支持邮箱、隐私邮箱、Discord 和 GitHub Issues 仍指向上游。
- `web/src/components/money-back-guarantee.tsx`：退款说明里的支持邮箱。
- `web/src/routes/_marketing/seo-report.tsx`：SEO 报告 FAQ 里的支持邮箱。
- `web/src/lib/free-tools/tool-pages.zh-cn.ts`：中文免费工具 FAQ 里的支持邮箱。
- `web/content/docs/billing.md`、`chatgpt.md`、`troubleshooting.md`：文档里的支持邮箱。
- `web/content/legal/privacy.md`、`terms-and-conditions.md`、`partner-terms.md`：站点地址、隐私/法律/支持/DMCA 邮箱仍属于上游，法务主体仍是 Every App, Inc。
- `web/src/components/social-links.tsx`：YouTube、X、LinkedIn、Instagram 都是上游账号。
- `web/src/components/site-footer.tsx`：Y Combinator 公司页指向上游。
- `web/src/components/trustpilot.tsx`：Trustpilot 评价页指向上游。
- `web/scripts/generate-social-cards.js`：生成的社交分享图右下角固定写着 `openseo.so`。
- `web/src/lib/seo-report/read-page.ts`：报告抓取器的 User-Agent 带上游地址。
- `web/src/routes/api/domain-age-checker.ts`：Domain Age Checker 的 User-Agent 带上游地址。
- `web/src/lib/free-tools/server.ts`：免费工具缓存 key 使用上游域名。它不是用户可见链接，但仍是上游字符串。
- `web/src/lib/seo-report/links.ts`：报告链接白名单把 `openseo.so` 当作自家域名。部署到 `seodeck.dev` 后这个特判不再成立。
- `web/src/components/landing/landing-page.tsx`：首页终端演示仍用 `openseo.so` 作为被研究的站点。
- `web/src/components/serp-simulator-tool.tsx`：SERP 模拟器的示例 URL 是上游地址。
- `web/src/lib/feature-pages.ts` 和 `web/src/lib/feature-pages.zh-cn.ts`：功能页用上游域名做示例数据。如果保留上游内容示例，这一项可以不动。

## App `app.seodeck.dev`

- `src/shared/terms.ts`：注册和设置页使用的 Terms / Privacy URL 仍指向上游。
- `src/server/features/reports/sharePage.tsx`：公开分享报告页的营销链接指向上游。
- `src/routes/s/$token/og[.]png.ts`：报告社交图渲染失败时的兜底图指向上游。
- `src/server/lib/audit/web-bot-auth.ts`：审计爬虫的签名来源硬编码为 `https://app.openseo.so`。它不读 `BETTER_AUTH_URL`。
- `src/server/mcp/server.ts`：MCP server 的 `websiteUrl` 和 icon 指向上游。
- `src/server/mcp/report-format.md`：生成的报告会带 `https://openseo.so/docs/skills/...` 链接。
- `src/server/mcp/tools/report-tools.ts`：技能过期提示里的更新链接指向上游。
- `src/server/mcp/oauth-errors.ts`：重新认证提示里的文档链接指向上游。
- `src/client/lib/support.ts`：全应用支持邮箱常量。
- `src/routes/_app/billing_.fix-payment.tsx`：支付修复页的支持邮箱。
- `src/shared/i18n/messages/auth.ts`：账户删除提示里的支持邮箱。
- `src/shared/i18n/messages/settings-extra.ts`：工作区所有者删除账户提示里的支持邮箱。
- `src/server/account-deletion/signInBlock.ts`：删除计划中的登录拦截提示里的支持邮箱。
- `src/routes/_app/ai.tsx`：Agent setup、SEO Coach、技能文档链接指向上游。
- `src/client/features/settings/ApiKeySettings.tsx`：SSR 兜底 MCP URL 和 MCP 文档链接。
- `src/client/features/dashboard/DashboardSetupAction.tsx`：SSR 兜底 App origin。
- `src/client/features/ai-mcp/AgentSetupPanel.tsx`：Agent setup 文档链接。
- `src/client/features/integrations/GscPropertySetupHelp.tsx`、`GooglePropertyPicker.tsx`：Search Console 设置文档链接。
- `src/client/features/audit/results/Notices.tsx`：审计爬虫文档链接。
- `src/client/features/rank-tracking/optic/cells.tsx`：排名跟踪博客链接。
- `src/client/features/reports/OutdatedSkillsNote.tsx`：技能更新文档链接。
- `src/server/features/sam/openseo-fact-sheet.md`：Sam 的产品资料、支持邮箱、文档和 MCP 地址。
- `src/server/features/sam/SamChatAgent.ts`：Sam 的兜底 `baseUrl`。
- `src/server/features/sam/samSystemPrompt.ts`：Sam 回答产品问题时的支持邮箱。
- `src/shared/i18n/messages/dashboard-panels.ts`：Dashboard 技能安装 prompt 里的文档链接。
- `src/server/features/rank-tracking/services/scheduledRankChecks.ts`、`src/server/features/ai-visibility/services/scheduledAiVisibility.ts`：系统任务使用 `system@openseo.so`。
- `src/server/lib/scrape.ts`：onboarding 抓取器的 User-Agent 带上游地址。
- `src/server/features/indexnow/services/IndexNowService.ts`：IndexNow 的 User-Agent 带上游地址。
- `src/server/stripe-projects/handler.ts`：Stripe Projects 描述里的定价页指向上游。
- `src/shared/privacy-choices.ts`：隐私 cookie 的 `Domain` 只对 `openseo.so` 和子域生效。当前部署在 `seodeck.dev` 和 `app.seodeck.dev`，这段逻辑实际上不会设置共享 cookie。

## App 应改到 seodeck.dev 的链接

这些是 App 代码里应指向营销站或文档站的链接。改完后，用户在 App 里点文档、博客、定价、条款或工具说明时，会落在 `seodeck.dev`。

| 文件                                                                                    | 当前目标                                                                                     | 建议目标                                                                  |
| --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `src/shared/terms.ts`                                                                   | `https://openseo.so/terms-and-conditions`、`https://openseo.so/privacy`                      | `https://seodeck.dev/terms-and-conditions`、`https://seodeck.dev/privacy` |
| `src/routes/_authenticated.subscribe.tsx`                                               | `https://openseo.so/pricing`                                                                 | `https://seodeck.dev/pricing`                                             |
| `src/server/stripe-projects/handler.ts`                                                 | Stripe Projects 描述里的 `https://openseo.so/pricing`                                        | `https://seodeck.dev/pricing`                                             |
| `src/routes/_app/ai.tsx`                                                                | `https://openseo.so/docs/agent-setup`、`/docs/skills/seo-coach`、`/docs/skills/${name}`      | 同样的路径，域名改为 `https://seodeck.dev`                                |
| `src/client/features/ai-mcp/AgentSetupPanel.tsx`                                        | `https://openseo.so/docs/agent-setup`                                                        | `https://seodeck.dev/docs/agent-setup`                                    |
| `src/client/features/ai-mcp/agentUpdatePrompt.md`                                       | `https://openseo.so/docs/agent-setup#update-your-skills`                                     | `https://seodeck.dev/docs/agent-setup#update-your-skills`                 |
| `src/client/features/settings/ApiKeySettings.tsx`                                       | `https://openseo.so/docs/mcp`                                                                | `https://seodeck.dev/docs/mcp`                                            |
| `src/client/features/reports/OutdatedSkillsNote.tsx`                                    | `https://openseo.so/docs/agent-setup#update-your-skills`                                     | `https://seodeck.dev/docs/agent-setup#update-your-skills`                 |
| `src/client/features/audit/results/Notices.tsx`                                         | `https://openseo.so/docs/crawler`                                                            | `https://seodeck.dev/docs/crawler`                                        |
| `src/shared/audit-issues.ts`、`src/shared/audit-issues-zh.ts`                           | 审计问题里的 `https://openseo.so/docs/crawler`                                               | `https://seodeck.dev/docs/crawler`                                        |
| `src/shared/i18n/messages/dashboard-panels.ts`                                          | Dashboard 技能 prompt 里的 `https://openseo.so/docs/skills/setup`                            | `https://seodeck.dev/docs/skills/setup`                                   |
| `src/server/mcp/report-format.md`                                                       | `https://openseo.so/docs/skills/...`                                                         | `https://seodeck.dev/docs/skills/...`                                     |
| `src/server/mcp/tools/report-tools.ts`                                                  | `https://openseo.so/docs/agent-setup#update-your-skills`                                     | `https://seodeck.dev/docs/agent-setup#update-your-skills`                 |
| `src/server/mcp/oauth-errors.ts`                                                        | `https://openseo.so/docs/agent-setup`                                                        | `https://seodeck.dev/docs/agent-setup`                                    |
| `src/server/mcp/server.ts`                                                              | `websiteUrl` 和 icon 的 `https://openseo.so/...`                                             | `https://seodeck.dev/`、`https://seodeck.dev/android-chrome-512x512.png`  |
| `src/server/features/reports/sharePage.tsx`                                             | `https://openseo.so/?utm_source=shared_report`                                               | `https://seodeck.dev/?utm_source=shared_report`                           |
| `src/routes/s/$token/og[.]png.ts`                                                       | 兜底图 `https://openseo.so/social-card.jpg`                                                  | `https://seodeck.dev/social-card.jpg`                                     |
| `src/client/features/integrations/GscPropertySetupHelp.tsx`、`GooglePropertyPicker.tsx` | `https://openseo.so/blogs/google-search-console-setup`                                       | `https://seodeck.dev/blogs/google-search-console-setup`                   |
| `src/client/features/rank-tracking/optic/cells.tsx`                                     | `https://openseo.so/blogs/state-of-rank-tracking-november-2026`                              | `https://seodeck.dev/blogs/state-of-rank-tracking-november-2026`          |
| `src/server/features/sam/openseo-fact-sheet.md`                                         | `https://openseo.so/docs/ai-visibility`、`https://openseo.so/docs/chatgpt#custom-connection` | 同样的路径，域名改为 `https://seodeck.dev`                                |
| `src/server/lib/scrape.ts`、`src/server/features/indexnow/services/IndexNowService.ts`  | User-Agent 里的 `https://openseo.so`                                                         | `https://seodeck.dev`                                                     |

## App 自身域名应改为 app.seodeck.dev

这些不是文档站链接，而是 App 自己的 origin 或 MCP 地址，不能改成 `seodeck.dev`。

| 文件                                                     | 当前目标                                                | 建议目标                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `src/client/features/settings/ApiKeySettings.tsx`        | SSR 兜底 `https://app.openseo.so/mcp`                   | `https://app.seodeck.dev/mcp`                                                |
| `src/client/features/dashboard/DashboardSetupAction.tsx` | SSR 兜底 `https://app.openseo.so`                       | `https://app.seodeck.dev`                                                    |
| `src/server/features/sam/SamChatAgent.ts`                | 兜底 `baseUrl` 为 `https://app.openseo.so`              | `https://app.seodeck.dev`                                                    |
| `src/server/lib/audit/web-bot-auth.ts`                   | `SIGNATURE_AGENT_ORIGIN = "https://app.openseo.so"`     | `https://app.seodeck.dev`                                                    |
| `src/server/features/sam/openseo-fact-sheet.md`          | MCP endpoint `https://app.openseo.so/mcp`               | `https://app.seodeck.dev/mcp`                                                |
| `src/client/features/ai-mcp/agentSetupPrompt.ts`         | 把技能里的 `https://app.openseo.so` 替换成运行时 origin | 如果技能源文件也改成 `app.seodeck.dev`，这里的替换目标要同步改；否则保持现状 |

## App 里的邮箱和 cookie

这些不是文档或工具链接，不能机械替换成 `seodeck.dev`。

- `support@openseo.so` 出现在 `src/client/lib/support.ts`、`src/routes/_app/billing_.fix-payment.tsx`、`src/shared/i18n/messages/auth.ts`、`src/shared/i18n/messages/settings-extra.ts`、`src/server/account-deletion/signInBlock.ts`、`src/server/features/sam/samSystemPrompt.ts` 和 `src/server/features/sam/openseo-fact-sheet.md`。如果要改成 `support@seodeck.dev`，需要先确认邮箱已经可用。
- `system@openseo.so` 出现在 `src/server/features/rank-tracking/services/scheduledRankChecks.ts` 和 `src/server/features/ai-visibility/services/scheduledAiVisibility.ts`，是内部系统任务身份，优先级低，可改成 `system@seodeck.dev`。
- `src/shared/privacy-choices.ts` 的 cookie `Domain` 只有改成 `seodeck.dev` 才会在 `seodeck.dev` 和 `app.seodeck.dev` 之间共享。当前营销站已移除隐私选择面板，这一项不影响文档或工具对接。

## 免费 SEO 工具的现状

App 代码里没有直接指向 `/backlink-checker`、`/keyword-generator`、`/website-traffic-checker`、`/competitor-analysis`、`/spam-score-checker`、`/domain-age-checker`、`/serp-simulator` 或 `/seo-report` 的链接。现有跨站链接只有文档、博客、定价、条款和分享页。

如果目标是让 App 里出现这些免费工具的入口，那是新增链接或入口，不是把 `openseo.so` 替换掉。这些工具本身已经部署在 `seodeck.dev`，只要 App 新增链接时指向 `https://seodeck.dev/<tool-slug>` 即可。

## 发布清单和元数据

- `server.json`：MCP registry 的 `websiteUrl` 和 remote URL 指向上游。
- `plugins/openseo/.mcp.json`：插件连接的 MCP 地址是 `https://app.openseo.so/mcp`。
- `plugins/openseo/.claude-plugin/plugin.json`、`.codex-plugin/plugin.json`、`.cursor-plugin/plugin.json`：homepage、privacy、terms、support、author URL 指向上游。
- `.claude-plugin/marketplace.json`、`.cursor-plugin/marketplace.json`、`.agents/plugins/marketplace.json`：marketplace owner URL 指向上游。
- `README.md`、`SECURITY.md`、`.github/CONTRIBUTING.md`、`.github/ISSUE_TEMPLATE/*.yml`：上游站点、安全邮箱和部署说明。
- `deploy/stripe-app/stripe-app.json` 和 `deploy/stripe-app/README.md`：Stripe app 的 base URL、OAuth token endpoint、llm context URL 指向上游。
- `deploy/alchemy/alchemy.run.ts`、`deploy/alchemy/alchemy.access.ts`：上游 hosted-prod 的资源名和域名。它是上游生产部署配置，不参与当前 fork 的营销站部署，但运行时会直接操作上游资源。
- `.github/workflows/deploy-production.yml`：上游 hosted production workflow，已替换为本 fork 的 `.github/workflows/deploy-app.yml`。

## 随插件分发的技能

- `.agents/skills/**` 和 `plugins/openseo/skills/**` 里的报告格式说明，统一要求报告链接到 `https://openseo.so/docs/skills/...`。
- `setup-openseo` 技能里的 MCP 地址是 `https://app.openseo.so/mcp`，但 App 的 `getAgentSetupPrompt` 会在运行时把 `https://app.openseo.so` 替换成当前 origin。文档链接不会被替换。
- `.agents/skills/setup-openseo/SKILL.md` 还有 6 个 `https://openseo.so/docs/...` 链接。`src/client/features/ai-mcp/agentSetupPrompt.ts` 目前只替换 `https://app.openseo.so`，所以从 App 复制出来的安装 prompt 仍会把用户送到上游文档。要么在 `getAgentSetupPrompt` 里同时替换 `https://openseo.so`，要么直接改技能源文件。
- `src/client/features/ai-mcp/agentUpdatePrompt.md` 也包含 `https://openseo.so/docs/...` 链接，同样需要改成 `https://seodeck.dev/docs/...`。
- 如果插件定位为连接上游托管服务，这些地址是有意保留；如果插件要连接本 fork 的 App，则属于漏改。

## 可以保留的部分

- `web/tests/**`、`src/**/*.test.ts`、`tests/badseo/**` 里的 `openseo.so` 样例域名。测试需要一个外部域名做样本，不要求等于自己的域名。
- `docs/release-notes/**`、`docs/maintainers/**`、`.oss-scanner/**`、`AGENTS.md` 里的历史说明和上游运维记录。
- `web/content/blogs/**` 里作为内容示例出现的 `openseo.so`。
- 源码注释里的示例域名，例如 `app.openseo.so/sign-up`。
- `README.md` 里的上游仓库链接。如果 fork 要继续保留上游署名，这部分可以不动；如果对外作为独立产品，则需要另外决定。

## 清理时的建议映射

| 位置                               | 上游                     | 建议                         |
| ---------------------------------- | ------------------------ | ---------------------------- |
| app 自有链接、OAuth、MCP、分享链接 | `https://app.openseo.so` | `https://app.seodeck.dev`    |
| 营销站、文档、博客里的本站链接     | `https://openseo.so`     | `https://seodeck.dev`        |
| 支持邮箱                           | `support@openseo.so`     | 换成自己的支持地址           |
| 隐私请求                           | `privacy@openseo.so`     | 换成自己的隐私地址           |
| 法务通知                           | `legal@openseo.so`       | 换成自己的法务地址           |
| 安全报告                           | `security@openseo.so`    | 换成自己的安全地址           |
| DMCA                               | `DMCA@openseo.so`        | 换成自己的 DMCA 地址         |
| 示例数据、测试 fixture             | `openseo.so`             | 默认保留；只有品牌清理时才改 |

## 需要单独决策

- 支持、隐私、法务、安全邮箱换成什么地址。仓库里没有等价的本地邮箱。
- 法务页面是否继续保留 Every App, Inc 的主体信息。对外公开前需要替换。
- `plugins/openseo` 是否继续连接上游托管服务。如果是，plugin manifests 和技能文档里的上游地址是有意保留；如果否，需要全部指向 `app.seodeck.dev`。
- 首页终端演示、功能页示例数据和博客内容是否要改成 `seodeck.dev`。这些是内容选择，不是运行时依赖。

## 排查命令

```sh
rg -n 'openseo\.so' --hidden -g '!node_modules' -g '!.git'
rg -l 'openseo\.so' --hidden -g '!node_modules' -g '!.git'
```

运行时 origin 不在仓库里。检查 app 的 `BETTER_AUTH_URL`、MCP OAuth discovery、`/mcp` 的 `WWW-Authenticate` 和 `/api/health`，才能确认实际绑定的域名。
