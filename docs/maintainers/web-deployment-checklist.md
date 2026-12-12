# Web 营销站与文档站部署清单（fork）

把 `web/` 作为独立 Cloudflare Worker 发布到单独域名，保留仓库内的营销页、文档、博客、定价、免费工具和隐私政策，使用 GitHub Actions 发布，并用 Cloudflare Access 限制为仅自己访问。

app 继续留在 `https://seo.alanpally.com`。营销站不能使用同一个主机名，必须另选一个域名。

## 1. 需要你填写的信息

只填写非敏感值。密钥不要写进本文件，也不要提交到仓库，直接填到 GitHub Environment 或 Cloudflare。

| 项目                       | 填写值                          | 说明                                                                              |
| -------------------------- | ------------------------------- | --------------------------------------------------------------------------------- |
| 营销站域名                 | `<MARKETING_DOMAIN>`            | 例如 `www.alanpally.com` 或 `marketing.alanpally.com`，不能是 `seo.alanpally.com` |
| 营销站完整 URL             | `https://<MARKETING_DOMAIN>`    | 用于 `SITE_URL`、canonical、sitemap                                               |
| app 域名                   | `https://seo.alanpally.com`     | 已确定，用作登录、注册、MCP、Agent setup 链接                                     |
| GitHub 仓库                | `AlanVane/open-seo`             | 已确定                                                                            |
| Cloudflare 账号 ID         | `<CLOUDFLARE_ACCOUNT_ID>`       | Cloudflare dashboard 右侧可复制                                                   |
| Cloudflare zone            | `<ZONE>`                        | 营销站域名所在的 zone，例如 `alanpally.com`                                       |
| Cloudflare Access 团队域名 | `<TEAM_DOMAIN>`                 | 例如 `yourteam.cloudflareaccess.com`                                              |
| 允许访问的邮箱             | `<YOUR_EMAIL>`                  | Cloudflare Access 只允许这个邮箱                                                  |
| Turnstile site key         | `<TURNSTILE_SITE_KEY>`          | 部署构建必须提供真实 site key                                                     |
| Turnstile secret key       | 不写在这里                      | 填到 Cloudflare Worker secret                                                     |
| DataForSEO API key         | 不写在这里                      | 需要免费工具可用时填写；格式 `base64("login:password")`                           |
| OpenRouter API key         | 不写在这里                      | 需要 `/seo-report` 可用时填写                                                     |
| Loops API key              | 不写在这里                      | 需要邮件订阅或 SEO 报告邮件时填写                                                 |
| Trustpilot API key         | 不写在这里                      | 可选；不填则页面不显示 Trustpilot 内容                                            |
| 免费工具每日预算           | `<FREE_TOOLS_DAILY_BUDGET_USD>` | 建议私有部署设 `1` 或 `0`，`0` 表示不调用付费接口                                 |
| 是否保留上游分析           | `<YES/NO>`                      | 建议 `NO`，否则访问数据会进入 Every App 的 Plausible/OpenAnalytics                |

填写前确认：

- [ ] `<MARKETING_DOMAIN>` 已经确定，并且该域名或父域名是同一个 Cloudflare 账号下的 zone
- [ ] `<MARKETING_DOMAIN>` 不是 `seo.alanpally.com`，也没有被其他 Worker 占用
- [ ] 已创建 Cloudflare API token，权限包含 Workers Scripts: Edit、Workers Routes: Edit、Zone DNS: Edit
- [ ] 已创建 Turnstile widget，hostname 列表包含 `<MARKETING_DOMAIN>`
- [ ] 已决定是否保留上游分析脚本
- [ ] 已决定免费工具和 SEO 报告是否要真正可用
- [ ] 已决定 Cloudflare Access 用邮箱一次性验证码还是 Google 登录

## 2. 部署形态

| 用途                         | 域名                          |
| ---------------------------- | ----------------------------- |
| app                          | `https://seo.alanpally.com`   |
| 营销站、文档、博客、隐私政策 | `https://<MARKETING_DOMAIN>`  |
| Cloudflare Access 保护范围   | `<MARKETING_DOMAIN>` 整个主机 |

不要使用 `seo.alanpally.com` 作为营销站域名。一个主机名不能同时挂到两个 Worker。如果一定要把营销站放到 `seo.alanpally.com`，必须先把 app 迁到 `app.alanpally.com`，这会改变登录和 MCP 地址，现有用户会被登出。

`web/` 构建时还会引用仓库根目录的 `src/` 和 `.agents/` 文件，必须从完整仓库 checkout。不要只把 `web/` 目录上传到 Cloudflare 或其他静态主机，它包含 `/api/*`、Durable Object 和 Workflow，必须作为 Cloudflare Worker 部署。

## 2.1 免费工具清单和依赖

部署整个 `web/` 会保留以下页面和接口。只部署文档站会全部丢失。

| 工具                      | 路径                         | 依赖                                     | 不配置依赖时          |
| ------------------------- | ---------------------------- | ---------------------------------------- | --------------------- |
| Backlink Checker          | `/backlink-checker`          | DataForSEO、Turnstile                    | 返回 503              |
| Competitor Keyword Finder | `/competitor-keyword-finder` | DataForSEO、Turnstile                    | 返回 503              |
| Keyword Generator         | `/keyword-generator`         | DataForSEO、Turnstile                    | 返回 503              |
| Website Traffic Checker   | `/website-traffic-checker`   | DataForSEO、Turnstile                    | 返回 503              |
| Competitor Analysis       | `/competitor-analysis`       | DataForSEO、Turnstile                    | 返回 503              |
| Spam Score Checker        | `/spam-score-checker`        | DataForSEO、Turnstile                    | 返回 503              |
| Domain Age Checker        | `/domain-age-checker`        | 公共 RDAP                                | 可用，不需要 key      |
| SERP Simulator            | `/serp-simulator`            | 浏览器本地计算                           | 可用，不需要 key      |
| SEO Report                | `/seo-report`                | DataForSEO、OpenRouter、Loops、Turnstile | 返回 503 或邮件不可用 |
| Newsletter                | `/api/subscribe`             | Loops                                    | 返回 503              |

`FREE_TOOLS_DAILY_BUDGET_USD` 控制所有付费工具的总预算。设为 `0` 时，六个 DataForSEO 工具和 SEO Report 都不会调用付费接口；Domain Age Checker 和 SERP Simulator 仍然可用。私有部署建议先设 `1` 或 `0`，确认账单后再调高。

`SEO_REPORT_PARTNER_ORIGINS` 必须清空，否则 `https://sfseo.dev` 可以向你的 Worker 提交报告并消耗你的 OpenRouter 和 DataForSEO 额度。

## 3. 发布前的代码和配置修改

以下修改在填好域名后执行。现在不要改，避免把未确定的域名写进仓库。

## 3.1 `web/wrangler.jsonc`

把 routes 改成营销站域名，并关闭可以绕过 Cloudflare Access 的入口：

```jsonc
"routes": [
  {
    "pattern": "<MARKETING_DOMAIN>",
    "custom_domain": true
  }
],
```

同时设置：

```jsonc
"workers_dev": false,
"preview_urls": false,
```

原因：

- `workers_dev: true` 会额外暴露 `open-seo-landing.<account>.workers.dev`，Cloudflare Access 默认保护不到这个地址。
- `preview_urls: true` 会暴露版本预览地址，同样可以绕过 Access。
- 如果保留 `env.preview`，不要运行 `deploy:preview`，或者也给预览地址加 Access。最省事的是私有部署不使用预览环境。

预算和合作方：

```jsonc
"FREE_TOOLS_DAILY_BUDGET_USD": "<FREE_TOOLS_DAILY_BUDGET_USD>",
"SEO_REPORT_PARTNER_ORIGINS": "",
```

`SEO_REPORT_PARTNER_ORIGINS` 当前默认允许 `https://sfseo.dev` 向你的实例提交报告并消耗额度，必须清空，除非你确实要和该合作方共享。

可选：把 rate limit 的 `namespace_id` 从 `1001` 改成 `2001`，避免和 app 的限流 namespace 混用。

## 3.2 `SITE_URL`

构建时必须设置 `SITE_URL=https://<MARKETING_DOMAIN>`，否则：

- `web/src/lib/seo.ts` 的 canonical 会指向 `https://openseo.so`
- `web/scripts/generate-sitemap.js` 生成的 sitemap 会指向 `https://openseo.so`
- 社交分享图的 URL 也会指向上游

也可以在 `web/src/lib/seo.ts:3` 和 `web/scripts/generate-sitemap.js:17` 把默认值改成营销站域名，但 GitHub Actions 里仍然建议显式设置 `SITE_URL`。

## 3.3 静态文件

- `web/public/robots.txt`：把 sitemap 改成 `https://<MARKETING_DOMAIN>/sitemap.xml`
- `web/public/llms.txt`：把指向本站和 app 的 URL 改成 `<MARKETING_DOMAIN>` 和 `https://seo.alanpally.com`
- `web/public/site.webmanifest`：按需修改名称和图标，保留上游内容则不用改

`llms.txt` 里有一些 `openseo.so` 是示例域名或上游文档地址，不要全局盲替换。只替换“本站地址”和“app 地址”。

## 3.4 app 链接

至少替换以下位置中指向 `https://app.openseo.so` 的地址为 `https://seo.alanpally.com`：

- `web/src/components/site-header.tsx:150,178,185`
- `web/src/components/landing-page.tsx:28,545,675,1023`
- `web/src/routes/_marketing/pricing.tsx:114`
- `web/src/routes/agent-setup[.]txt.ts:10`
- `web/src/components/agent-prompt.tsx:10`
- `web/src/lib/free-tools/tool-frame.tsx:6`
- `web/src/lib/free-tools/upsell-card.tsx:4`
- `web/src/lib/seo-report/links.ts:40`
- 其他 `rg -l "app\\.openseo\\.so" web/src` 找到的文件

如果保留上游博客和文档内容，里面作为示例的 `openseo.so` 可以不动。指向“登录、注册、MCP、Agent setup”的链接要改。

## 3.5 分析脚本

如果选择不保留上游分析：

- `web/src/routes/__root.tsx:62-70`：删除 Plausible 和 Every App OpenAnalytics 的注入
- `web/src/routes/js/script[.]js.ts`：删除或不再被引用
- `web/src/routes/api/event.ts`：删除或不再被引用
- `web/src/components/privacy-choices.tsx:362`：删除 Dub 分析脚本
- `web/src/components/privacy-choices.tsx:343`：如果不需要 Meta Pixel，保持 `META_PIXEL_ID` 未设置即可

如果保留隐私选择，还要改共享 cookie 的域名：

- `src/shared/privacy-choices.ts:127-132` 只在 host 是 `openseo.so` 或 `*.openseo.so` 时设置 `Domain=openseo.so`
- 你的营销站在 `www.alanpally.com`、app 在 `seo.alanpally.com` 时，这里不会共享 cookie
- 如果要让两边的隐私选择互通，把域名判断改成 `alanpally.com` 或改成可配置的 apex domain；如果删除了分析和像素，这一项可以不改

如果保留，访问数据会进入上游的分析账号。私有部署建议删除。

## 3.6 法务页面

按你的要求保留仓库现有文案：

- `web/content/legal/privacy.md`
- `web/content/legal/terms-and-conditions.md`
- `web/content/legal/partner-terms.md`

注意：这些文案写的是 Every App, Inc。私有部署且只有你访问时风险较低；如果以后对其他人开放，需要换成你自己的运营主体和联系方式。

## 3.7 GitHub Actions workflow

`.github/workflows/deploy-website.yml` 当前只允许上游仓库部署：

```yaml
if: >-
  (github.repository == 'bensenescu/open-seo' ||
  github.repository == 'every-app/private-open-seo') &&
  github.ref == 'refs/heads/main'
```

改成你的 fork：

```yaml
if: >-
  github.repository == 'AlanVane/open-seo' &&
  github.ref == 'refs/heads/main'
```

把 environment URL 改成营销站：

```yaml
environment:
  name: production
  url: https://${{ vars.WEBSITE_DOMAIN }}
```

在 Validate 步骤中增加 `WEBSITE_DOMAIN`：

```yaml
env:
  CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
  CLOUDFLARE_ACCOUNT_ID: ${{ vars.CLOUDFLARE_ACCOUNT_ID }}
  VITE_TURNSTILE_SITE_KEY: ${{ vars.WEBSITE_TURNSTILE_SITE_KEY }}
  WEBSITE_DOMAIN: ${{ vars.WEBSITE_DOMAIN }}
run: |
  failed=0
  for name in CLOUDFLARE_API_TOKEN CLOUDFLARE_ACCOUNT_ID VITE_TURNSTILE_SITE_KEY WEBSITE_DOMAIN; do
    ...
  done
```

在 Build and deploy 步骤中增加 `SITE_URL`：

```yaml
env:
  CLOUDFLARE_API_TOKEN: ${{ secrets.CLOUDFLARE_API_TOKEN }}
  CLOUDFLARE_ACCOUNT_ID: ${{ vars.CLOUDFLARE_ACCOUNT_ID }}
  VITE_TURNSTILE_SITE_KEY: ${{ vars.WEBSITE_TURNSTILE_SITE_KEY }}
  SITE_URL: https://${{ vars.WEBSITE_DOMAIN }}
  TRUSTPILOT_API_KEY: ${{ secrets.TRUSTPILOT_API_KEY }}
  TRUSTPILOT_BUSINESS_UNIT_ID: ${{ vars.TRUSTPILOT_BUSINESS_UNIT_ID }}
```

如果不需要每天重新部署刷新 Trustpilot，可以删除 workflow 里的 `schedule` 段。保留也不影响，缺少 Trustpilot 密钥时刷新会跳过。

不要使用根目录的 `pnpm deploy:web`。它在 `package.json:27` 写死了 `--repo bensenescu/open-seo`，会触发上游仓库，不是你的 fork。

## 4. GitHub 仓库设置

## 4.1 Environment

在 GitHub 仓库 Settings > Environments 创建 `production`，限制只能从 `main` 部署。

## 4.2 Secrets

| 名称                   | 必填 | 用途                             |
| ---------------------- | ---- | -------------------------------- |
| `CLOUDFLARE_API_TOKEN` | 是   | 部署 Worker 和 custom domain     |
| `TRUSTPILOT_API_KEY`   | 否   | 刷新 Trustpilot 内容，没有就跳过 |

## 4.3 Variables

| 名称                          | 必填 | 值                                    |
| ----------------------------- | ---- | ------------------------------------- |
| `CLOUDFLARE_ACCOUNT_ID`       | 是   | `<CLOUDFLARE_ACCOUNT_ID>`             |
| `WEBSITE_TURNSTILE_SITE_KEY`  | 是   | `<TURNSTILE_SITE_KEY>`                |
| `WEBSITE_DOMAIN`              | 是   | `<MARKETING_DOMAIN>`，不带 `https://` |
| `TRUSTPILOT_BUSINESS_UNIT_ID` | 否   | 有 Trustpilot 账号时填写              |

## 4.4 Cloudflare API token 权限

- Account > Workers Scripts > Edit
- Account > Workers Routes > Edit
- Zone > DNS > Edit，zone 包含 `<ZONE>`

如果 token 只作用于一个 zone，创建时把 Zone Resources 限定到 `<ZONE>`。

## 5. Cloudflare Access

推荐先创建 Access application，再部署 Worker。这样 custom domain 第一次可访问时就已经在 Access 后面，不会出现公开窗口。先建 Access、后部署也可以，Access 登录页会先于 Worker 出现，部署完成后再刷新即可。

顺序：

1. Cloudflare Zero Trust > Access > Applications > Add an application > Self-hosted
2. Application domain 填 `<MARKETING_DOMAIN>`，路径留空或 `/*`
3. Policy 选择 Allow，规则填 `Emails` = `<YOUR_EMAIL>`
4. 选择登录方式：One-time PIN 或 Google
5. 保存后再部署 Worker，用无痕窗口访问 `https://<MARKETING_DOMAIN>/`，应该先出现 Cloudflare Access 登录页

如果先部署后加 Access，从 Worker 部署成功到 Access 生效之间，站点是公开的。尽量缩短这个窗口，或者直接先建 Access。

必须确认：

- [ ] `workers_dev` 已设为 `false`
- [ ] `preview_urls` 已设为 `false`
- [ ] 没有运行过 `pnpm run deploy:preview`，或者预览地址也已加 Access
- [ ] `https://open-seo-landing.<account>.workers.dev` 无法直接打开
- [ ] 无痕窗口访问营销站会跳转 Access 登录
- [ ] 登录后 `/privacy`、`/terms-and-conditions`、`/docs`、`/blogs` 都能打开

Cloudflare Access 保护的是整个主机名，静态资源和 `/api/*` 也会一起被保护。Turnstile 仍然可以正常工作，但验证码的 hostname 必须是 `<MARKETING_DOMAIN>`。

## 6. 运行时 secrets

GitHub Actions 只负责构建和部署，不会设置 Worker 的运行时 secrets。首次部署成功后，在 `web/` 目录执行：

```sh
cd web

pnpm exec wrangler secret put TURNSTILE_SECRET_KEY
pnpm exec wrangler secret put DATAFORSEO_API_KEY
pnpm exec wrangler secret put LOOPS_API_KEY
pnpm exec wrangler secret put LOOPS_PRODUCT_UPDATES_LIST_ID
pnpm exec wrangler secret put OPENROUTER_API_KEY
pnpm exec wrangler secret put LOOPS_SEO_REPORT_READY_ID
pnpm exec wrangler secret put LOOPS_SEO_REPORT_FAILED_ID
pnpm exec wrangler secret put META_PIXEL_ID
```

按需设置，不用的可以跳过：

| Secret                                    | 不设置的后果                                   |
| ----------------------------------------- | ---------------------------------------------- |
| `TURNSTILE_SECRET_KEY`                    | 免费工具和订阅接口返回 503                     |
| `DATAFORSEO_API_KEY`                      | 免费工具返回 “Service temporarily unavailable” |
| `LOOPS_API_KEY`                           | 邮件订阅接口返回 503                           |
| `OPENROUTER_API_KEY`                      | `/seo-report` 不可用                           |
| `LOOPS_SEO_REPORT_READY_ID` / `FAILED_ID` | SEO 报告邮件不可用                             |
| `META_PIXEL_ID`                           | `/js/meta.js` 返回空脚本，不加载像素           |

注意：`VITE_TURNSTILE_SITE_KEY` 是构建时变量，放在 GitHub variable；`TURNSTILE_SECRET_KEY` 是运行时 secret，放在 Worker。

## 7. 发布步骤

填好第 1 节并完成第 3、4 节后，按以下顺序执行。

## 7.1 本地检查

```sh
node -v            # Node 22
corepack enable
pnpm -v            # 10.30.1

pnpm --dir web install --frozen-lockfile
pnpm --dir web run test:protection
pnpm --dir web run types:check

SITE_URL=https://<MARKETING_DOMAIN> pnpm --dir web run build
```

如果 `install` 报 `ERR_PNPM_TRUST_DOWNGRADE`，先处理 lockfile 或 pnpm 的 `trustPolicy` 配置，不要直接关闭安全策略。确认 `semver@6.3.1` 和 `undici-types@6.21.0` 为什么被判定为 trust downgrade，再决定刷新 lockfile 还是加 `trustPolicyExclude`。

## 7.2 提交并触发 GitHub Actions

```sh
git add web .github/workflows/deploy-website.yml
git commit -m "chore: prepare marketing site deployment"
git push origin main
```

在 GitHub Actions 里手动运行 `Deploy website`，或者等 push 触发。首次运行前确认 `production` environment 的 secrets 和 variables 已经填好。

## 7.3 首次部署后设置 secrets

按第 6 节执行 `wrangler secret put`。设置完成后不需要重新部署，secret 会立即生效。

## 7.4 验证

```sh
curl -I https://<MARKETING_DOMAIN>/
curl -I https://<MARKETING_DOMAIN>/privacy
curl -I https://<MARKETING_DOMAIN>/terms-and-conditions
curl -I https://<MARKETING_DOMAIN>/docs
curl -I https://<MARKETING_DOMAIN>/blogs
curl -s https://<MARKETING_DOMAIN>/sitemap.xml | head
curl -s https://<MARKETING_DOMAIN>/robots.txt
```

如果已经加了 Access，未登录的 `curl` 应该返回 302 到 Cloudflare Access，而不是 200。登录后在浏览器里逐页检查。

检查项：

- [ ] `/`、`/privacy`、`/terms-and-conditions`、`/pricing`、`/docs`、`/blogs` 都能打开
- [ ] `/privacy` 页面内容完整
- [ ] sitemap 里的 URL 是 `<MARKETING_DOMAIN>`
- [ ] `canonical` 是 `<MARKETING_DOMAIN>`
- [ ] 没有残留的 `https://openseo.so` canonical
- [ ] `https://open-seo-landing.<account>.workers.dev` 无法访问
- [ ] 无痕窗口访问会跳转 Access 登录
- [ ] 登录后免费工具和 `/seo-report` 按预期工作或按预期返回 503
- [ ] Cloudflare Worker 日志没有构建或运行时错误

## 8. 已知风险和注意事项

- 域名不能是 `seo.alanpally.com`。该主机名已经属于 app，Cloudflare 不允许一个 hostname 同时做两个 Worker 的 custom domain。
- `workers_dev: true` 和 `preview_urls: true` 会绕过 Cloudflare Access，必须在生产配置里关闭。
- 保留上游分析脚本会把你的访问数据送到 Every App 的 Plausible/OpenAnalytics 账号。私有部署建议删除。
- `src/shared/privacy-choices.ts:127-132` 把隐私 cookie 的 Domain 固定为 `openseo.so`。营销站和 app 分属 `www.alanpally.com` 与 `seo.alanpally.com` 时，两边的隐私选择不会自动共享；保留分析或像素时需要改这个域名。
- 保留上游法务文案意味着页面上的运营主体仍是 Every App, Inc。只自己访问时风险较低，对外公开前必须替换。
- 免费工具和 SEO 报告会产生真实 provider 费用。`SEO_REPORT_PARTNER_ORIGINS` 默认包含 `https://sfseo.dev`，必须清空或改成你自己的合作方。
- 保留上游定价页时，页面会显示托管版 10 美元/月和 credits。如果自托管版本不提供这些，需要改写或移除定价页。
- Trustpilot 快照当前是空的。没有 `TRUSTPILOT_API_KEY` 和 `TRUSTPILOT_BUSINESS_UNIT_ID` 时，页面不会显示 Trustpilot 内容。
- GitHub Actions 的 `pnpm install` 如果也触发 `ERR_PNPM_TRUST_DOWNGRADE`，需要先修 lockfile 或 pnpm 策略，否则 workflow 会在安装步骤失败。
- 本机 `pnpm --dir web install --frozen-lockfile` 已经触发过该错误，报的是 `semver@6.3.1` 和 `undici-types@6.21.0`。CI 使用干净环境，可能不复现，但不要把本地失败当成可以忽略。

## 9. 填好后交接

把第 1 节填好，并确认第 3、4、5 节的选择。不要在本文件里写任何密钥值。

然后告诉我：

1. 最终 `<MARKETING_DOMAIN>`
2. 是否删除上游分析脚本
3. 免费工具和 SEO 报告是否要真正可用
4. GitHub `production` environment 是否已经建好
5. Cloudflare Access 是否已经建好，还是需要我先部署再让你加

我会根据这些信息修改配置、workflow 和 URL，运行检查，然后触发 GitHub Actions 或给你最后一条手动发布命令。Cloudflare Access、GitHub secrets 和 Cloudflare API token 需要你在对应控制台完成，我不能替你创建这些凭据。
