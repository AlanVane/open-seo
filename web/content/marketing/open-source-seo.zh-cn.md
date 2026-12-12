---
title: Semrush 和 Ahrefs 的开源替代品
description: OpenSEO 是 MIT 许可的 SEO 平台。用 Docker 或 Cloudflare 自托管，或使用托管版，每月 10 美元起。搜索数据按用量付费。
---

OpenSEO 支持关键词研究、排名监控、外链查询、站点审计、竞争对手研究和 AI 可见度追踪。它自带 [MCP 服务器](/features/mcp)，Claude 或 ChatGPT 这样的 AI agent 可以使用同一份数据。代码以 MIT 许可证[发布在 GitHub](https://github.com/every-app/open-seo)。

## 哪些部分收费

OpenSEO 的软件本身免费。你付费的是搜索数据，比如搜索量、排名和外链，这些数据来自 [DataForSEO](https://dataforseo.com/)，按查询次数计费。你可以直接向 DataForSEO 付费，也可以付给我们代购。

|                                  | 自托管                                                                | 托管版（seo.alanpally.com）    |
| -------------------------------- | --------------------------------------------------------------------- | ------------------------------ |
| 软件                             | $0                                                                    | 每月 10 美元起，含 10 美元用量 |
| 搜索数据                         | 按 DataForSEO 定价直接付给它。新账号送 1 美元额度，充值最低 50 美元。 | DataForSEO 价格加 28%          |
| 主机                             | 你自己的服务器或 Cloudflare 账号                                      | 包含                           |
| Search Console 和 Analytics 数据 | 免费，用你自己的 Google OAuth 客户端                                  | 免费，用 Google 登录           |
| 先试用                           | DataForSEO 的 1 美元赠送额度                                          | 0.5 美元额度，无需绑卡         |

托管版上常见查询的花费：

- 一次关键词研究查询约 5 美分。
- 一次域名外链概览约 8 美分。
- 一个设备每周监控 100 个关键词，每月 3 到 6 美元。
- 标准站点审计和你的 Search Console 数据不消耗额度。

自托管同样的查询大约便宜五分之一，因为省掉了 28% 的服务费。[估算你自己的月开销](/pricing)。

## 如何自托管

自己运行 OpenSEO 有两种方式：

- [Docker](/docs/self-hosting/docker)，跑在你自己的服务器或电脑上。镜像已预构建，用 Docker Compose 即可启动。
- [Cloudflare](/docs/self-hosting/cloudflare)，无需维护服务器。一条命令部署到你自己的 Cloudflare 账号，较小的站点审计在 Cloudflare 免费套餐上也能跑。

两种方式都需要 DataForSEO API 密钥。其余步骤见[自托管指南](/docs/self-hosting)。

## 常见问题

### 有 Semrush 或 Ahrefs 的开源替代品吗？

有。OpenSEO 采用 MIT 许可证，覆盖大多数人用这两个工具做的事情：关键词研究、排名监控、外链、站点审计和竞争对手研究。Semrush 和 Ahrefs 运营自己的爬虫，关键词和外链数据库更大。OpenSEO 向 DataForSEO 采购数据，按用量计费。完整对比见 [Semrush 对比](/semrush-alternative)和 [Ahrefs 对比](/ahrefs-alternative)，或查看我们的[其他开源 SEO 工具清单](/blogs/best-open-source-seo-tools)。

### 有可以自托管的 SEO 工具吗？

有。OpenSEO 可以用 [Docker](/docs/self-hosting/docker) 跑在你自己的服务器上，或跑在你自己的 [Cloudflare](/docs/self-hosting/cloudflare) 账号里。第一个打开它的人创建管理员账号，队友通过邀请链接加入。搜索数据需要你自备 DataForSEO API 密钥。

### 有开源的关键词研究工具吗？

有。OpenSEO 的[关键词研究](/features/keyword-research)每次搜索最多返回 500 个建议词，带搜索量、难度、CPC 和搜索意图。覆盖 211 个国家或地区，其中 94 个提供全部指标，其余只提供搜索量和 CPC。托管版一次搜索约 5 美分。不想注册账号可以先试[免费关键词生成器](/keyword-generator)，最多返回 20 个建议词。

### 开源 SEO 工具都免费吗？

开源 SEO 软件使用起来不花钱。只爬取你自己网站的工具（比如站点审计器）运行起来也不花钱。而展示搜索量、排名或外链的工具需要付费数据源，OpenSEO 也是这样：

- 自托管 OpenSEO 的软件费用为 0。DataForSEO 给新账号 1 美元额度，充值最低 50 美元。
- 托管版 OpenSEO 每月 10 美元起，含 10 美元用量。新账号送 0.5 美元试用额度，无需绑卡。

## 为什么 OpenSEO 选择开源

开源把权力交给用户。任何人都可以自托管 OpenSEO 按成本价使用，别的公司也可以用更低价格提供同样的服务。这是对我们的一种制衡：我们不能一味涨价，托管版必须一直物有所值。

这也意味着你可以在它之上构建。如果你想用 AI 编程 agent 打造自己的 SEO 工具，直接从 OpenSEO 的关键词研究、外链和排名监控起步，不必重新造轮子。

开源是我们的使命。我们在[《SEO 软件的未来是开源》](/blogs/why-openseo-is-open-source)里写了我们为什么在意它。
