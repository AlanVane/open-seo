---
title: "故障排查"
description: "连接、登录、站点审计、排名跟踪、Google 集成、额度与自托管问题在哪里找解决办法。"
---

## 连接 agent

- [ChatGPT](/docs/chatgpt#troubleshooting)：插件不可用、没有 Developer mode、OAuth 报错，或工具不出现在对话里。
- [Claude](/docs/claude-code-plugin#troubleshooting)：插件技能不显示、`/reload-plugins` 输出、插件缓存和登录问题。
- [Codex](/docs/codex-plugin#troubleshooting)：安装后找不到服务器、登录报错，以及版本之间变动的 CLI 命令。
- [任意 MCP 客户端](/docs/mcp#troubleshooting)：服务器地址、授权失败，以及你的 agent 找不到的项目。

## 站点审计

- [审计结果看起来不对时](/docs/site-audits#when-an-audit-looks-wrong)：爬取被拦截、被限速或不完整，以及审计没有发现任何问题。
- [OpenSEO-Audit 爬虫](/docs/crawler)：爬虫如何表明身份，以及如何在 robots.txt 或防火墙里放行。

## 排名跟踪

- [关键词被标记为 "Not checked"](/docs/rank-tracking#keywords-marked-not-checked)：为什么关键词没有新排名，以及如何把它和排名下滑区分开。

## Search Console 和 Analytics

- [站点没有出现在列表里](/docs/google-integrations#if-your-site-isnt-listed)：找不到站点、无法选择属性、缺少权限和连接过期。

## 额度和团队成员

- [额度用完时](/docs/billing#when-you-run-out)：额度耗尽后哪些功能会停，以及如何获取更多。
- [邀请团队成员](/docs/teams#invite-a-teammate)：邀请没有送达，以及如何重发。

## 自托管

- [Docker](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER.md#troubleshooting)
- [Cloudflare](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_CLOUDFLARE.md#troubleshooting)

## 仍然解决不了？

发邮件到 [support@openseo.so](mailto:support@openseo.so)，附上你试过的步骤、失败的环节和报错信息。不要包含密码、API 密钥或登录验证码。
