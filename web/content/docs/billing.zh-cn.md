---
title: "套餐、额度和账单"
description: "每个套餐包含什么、什么消耗额度，以及在托管版 OpenSEO 上怎么管理充值、套餐变更和发票。"
---

托管版 OpenSEO 是按月套餐，套餐里带额度。查询新 SEO 数据消耗这些额度。应用按美元显示额度，$1 额度买 $1 的用量。当前价格和用量估算器见 [Pricing](/pricing)。

## 套餐

| 套餐 | 价格    | 包含额度                 |
| ---- | ------- | ------------------------ |
| Free | $0      | 注册时送 $0.50，用完不补 |
| Base | $10/月  | 每月 $10                 |
| Pro  | $30/月  | 每月 $36                 |
| Max  | $100/月 | 每月 $120                |

注册不需要信用卡。付费套餐额外有：

- 排名检查。免费套餐可以建跟踪器，但不升级就不跑检查。
- Prompt Research 和 Prompt Explorer。
- 站点审计最多 10,000 页，而不是 50 页。
- 购买额外额度和自动充值。

年付套餐等于 10 个月的钱。订阅时选 Yearly。把月付套餐转成年付，发邮件到 [support@openseo.so](mailto:support@openseo.so)。

## 什么消耗额度

额度支付你查询的新数据。每次查询的成本是 OpenSEO 拿数据的成本，再加 28%。

**消耗额度：**

- 关键词研究、SERP、域名概览和外链
- [排名检查](/docs/rank-tracking)
- [AI 可见度](/docs/ai-visibility)研究、提示词回答和跟踪检查
- Local SEO 搜索和排名网格
- [站点审计](/docs/site-audits)里的 Lighthouse 和 JavaScript 渲染

**不消耗额度：**

- 项目、项目上下文和已存关键词
- 保存的结果、导出和[报告](/docs/reports)
- [Search Console 和 Google Analytics](/docs/google-integrations) 数据
- 不带 Lighthouse 或渲染的站点审计爬取

短时间内重复查询同一条数据免费，因为结果在同一项目里复用。关键词研究和 Prompt Research 结果复用 24 小时，SERP 和域名数据 12 小时，外链 6 小时，Prompt Explorer 回答 7 天。

可能花大钱的功能会先显示费用。排名跟踪和 AI 可见度跟踪在你开始检查或定时前显示「最高」估算，带渲染的审计在表单上显示最高费用。

## 额度用完时

先扣套餐的月度额度，再扣你买的额外额度。两样都用完，需要额度的操作会停下并提示 "You don't have enough credits for this."。定时排名检查和 AI 可见度检查被跳过，直到你又有额度。你保存过的东西不会被删。

想继续，可以从免费套餐升级、买额度，或等套餐在续费日自动补满。

## 买额度和自动充值

在 **Billing** 页点 **Buy credits**，一次买 $10 到 $99 的额度。买的额度永不过期。套餐自带的额度每个计费周期重置，不结转。

**Auto-reload** 在你买的额度降到 $5 时自动买。选每次加多少（$10 到 $99）和月度预算（最高 $1,000）。预算包含手动买的额度。买的额度已经很低时，打开 auto-reload 会立刻买一次。

## 管理套餐

从侧栏底部你邮箱下方的菜单打开 **Billing**。只有组织所有者能改套餐或买额度；管理员能看到 Usage 标签。见 [Teams](/docs/teams)。

- **升级：**点 **Change plan**，再在想要的套餐上点 **Upgrade**。今天支付新套餐全价，计费周期重新开始。没用完的额度结转到新套餐续费时。
- **降级：**在更便宜的套餐上选 **Email us to switch**。
- **取消或换卡：**点 **Manage subscription** 打开 Stripe 账单门户。取消后，套餐会一直用到你已付费的周期结束。
- **扣款失败：**OpenSEO 会发邮件，里面是 **Fix your payment** 页面的链接。任何功能都不会立刻关闭。点 **Open billing portal** 更新银行卡。

## 用量和发票

- **Usage** 显示你组织最近 30 天的花费，按天、按功能、按项目。
- **Invoices** 列出最近 12 张发票，每张可下载 **PDF**。更早的在 **Manage subscription** 里。新组织默认会收到邮件收据。用 **Email me a receipt for each invoice** 选择是否让 Stripe 在每次付款后向你的账单邮箱发送收据。

结账时填公司名、税号和账单地址，它们会出现在发票上。要改发票上的信息，发邮件到 [support@openseo.so](mailto:support@openseo.so)。

## 退款

订阅有 30 天退款保证：扣款后 30 天内发邮件到 [support@openseo.so](mailto:support@openseo.so)。保证不覆盖买的额度。

检查或审计失败还扣了额度的话，发邮件给客服，附上项目、跑了什么、什么时候跑的。

## 自托管

自托管 OpenSEO 没有套餐、没有额度、没有 Billing 页。SEO 数据直接付给 DataForSEO，用了 AI 功能就付 OpenRouter。见 [Self-hosting](/docs/self-hosting)。
