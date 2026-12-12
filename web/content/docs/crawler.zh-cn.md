---
title: "OpenSEO-Audit 爬虫"
description: "OpenSEO 站点审计爬虫做什么、怎么表明身份，以及怎么放行或屏蔽它。"
---

OpenSEO-Audit 是 OpenSEO 站点审计背后的爬虫。只有 OpenSEO 用户对一个站点发起审计时，它才会访问该站点。它读取页面，检查坏链、缺标题、重定向链这类 SEO 问题。它不索引内容，也不收集 AI 训练数据。

## 它怎么表明身份

每个请求都带这个 user agent：

```
OpenSEO-Audit/1.0
```

来自 OpenSEO 托管应用的请求还带 [Web Bot Auth](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/) 签名，这是一种 HTTP 消息签名标准。user agent 可以伪造，签名不能。公钥公布在：

```
https://seo.alanpally.com/.well-known/http-message-signatures-directory
```

爬虫跑在 Cloudflare Workers 上，没有固定 IP。验证它请用签名，不要用 IP 列表。

## robots.txt

审计先对起始 URL 发一个 `HEAD` 请求（跟随重定向），找到站点真实地址。然后爬虫读 `robots.txt`，跳过它不允许的页面。针对 `OpenSEO-Audit` 的规则优先于针对 `*` 的规则。不让它进整个站点：

```
User-agent: OpenSEO-Audit
Disallow: /
```

不让它进某个部分（比如不需要审计的标签页），改成列那个路径：

```
User-agent: OpenSEO-Audit
Disallow: /tag/
```

`robots.txt` 里一旦有 `OpenSEO-Audit` 的组，爬虫就忽略 `*` 组，所以还希望它遵守的 `*` 规则要复制过来。

## 抓取速度

爬虫对一个站点每秒发约一个请求，审计抓取的页面数有限，由发起审计的用户设定。站点用 `429 Too Many Requests` 回应时，爬虫按 `Retry-After` 头暂停、放慢，再把该页试一次。再被拒的页面记为限流，抓取继续。站点连续拒绝多个页面，或累计让爬虫等上几个小时，审计提前结束。爬虫不跟随指向图片、脚本、字体这类文件的链接。

## 在防火墙放行爬虫

防火墙或防机器人挡了 OpenSEO-Audit，就放行 user agent 含 `OpenSEO-Audit` 的请求。Cloudflare 上，建一条 WAF 自定义规则，对该 user agent 跳过防机器人。

自托管的 OpenSEO 发同样的 user agent，但不对请求签名。

两个可选审计功能用另一种方式加载页面，不带 `OpenSEO-Audit` user agent 也没有签名：

- "Render JavaScript" 用无头浏览器加载页面，通常是 [Cloudflare Browser Run](https://developers.cloudflare.com/browser-run/)。
- Lighthouse 检查从 [DataForSEO](https://dataforseo.com/) 的服务器跑，用 Lighthouse 自己的 Chrome user agent。
