---
title: "团队"
description: "邀请团队成员进你的 OpenSEO 组织，把他们限制在特定项目，以及所有者、管理员和成员各能做什么。"
---

你的 OpenSEO 账户自带一个组织。你邀请进来的每个人花同一份额度，能打开所有项目或只有你选的那些。没有按席位收费。

## 团队共享什么

- **项目：**项目里的一切，包括已存关键词、排名跟踪、站点审计、AI 可见度跟踪和报告。
- **套餐和额度：**整个组织一个套餐、一份额度余额。
- **Google 连接：**项目的 Search Console 或 Analytics 连接对所有人可用，但用的是建立连接的人的 Google 账户。那个人离开组织后连接会被移除。

API 密钥和 agent 连接是私人的。每个团队成员连接自己的 agent。

做客户工作时，保持一个组织，把每个客户的网站作为独立项目。有人只需要看一个客户，就只邀请他进那个项目。

## 邀请团队成员

1. 打开 **Settings**，选 **Organization** 标签。
2. 点 **Invite teammate**。
3. 填对方邮箱。
4. 在 **Role** 下选 **Admin** 给所有项目，或选 **Member** 并勾选他能打开的项目。**Select all** 勾上当前所有项目；之后新增的项目不会包含在内，除非你改他的权限。
5. 点 **Send invite**。

对方收到一封邮件，里面的链接 7 天有效。

待处理邀请显示在 Members 列表里，带到期日和将打开的项目。用行内菜单 **Resend invitation** 重发同一链接并更新有效期，或 **Cancel invitation** 取消。

邮件没到，让对方检查垃圾箱和公司邮件过滤器的隔离区，然后重发。每个组织每天最多发 50 封邀请邮件。

## 接受邀请

打开邮件里的链接，点 **Accept invitation**。你已登出的话，先选 **Create account** 或 **Sign in**，之后会回到邀请页。

邀请只对发送的那个邮箱有效。你用别的地址登录时会看到 "Invitation unavailable"；选 **Use a different account**，用受邀邮箱登录。

## 角色

| 角色   | 能做什么                                                                                                                                                                                                         |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Owner  | 一切，包括账单：套餐、买额度、自动充值和发票。每个组织有一个所有者。                                                                                                                                             |
| Admin  | 所有项目里除账单外的一切：创建、归档、删除项目，删除审计，连接和断开 Search Console 与 Analytics，邀请和移除团队成员。                                                                                           |
| Member | 只有分给他的项目，应用里和通过他的 agent、API 密钥都一样。在这些项目里他能做研究、用数据，包括 Search Console 和 Analytics。不能创建或删除项目、审计，不能连接 Search Console 或 Analytics，也不能管账单或团队。 |

账单页面对管理员和成员显示「Only the organization owner can change the plan or buy credits.」

要改一个人能打开的项目，或把他提为管理员，在他的行菜单里选 **Edit access**。改动立即生效，包括他们的 agent 下次调用工具时。

## 移除团队成员或转让所有权

- **移除成员：**打开 Members 列表里该成员的行菜单。他立即失去权限，他的 agent 和 API 密钥在这个组织里停用，用他 Google 账户连接的 Search Console 和 Analytics 被断开。
- **转让所有权：**所有者可以打开某个成员的行菜单选 **Transfer ownership**。新所有者管账单，你变成管理员。

没有退出组织的按钮。请所有者或管理员移除你。

## 切换组织

你属于多个组织时，点侧栏底部你的邮箱，在 **Organization** 下选一个。下次登录 OpenSEO 记住你的选择。不能创建额外的组织；只能受邀加入。

## 组织里的 agent

agent 连接在你批准时活跃的组织里有效。你属于多个组织时，批准页有 **Workspace** 选择器。想在别的组织里用你的 agent，重新连接并选那个组织。API 密钥在创建时活跃的组织里有效。见 [Workspaces and revoking access](/docs/mcp#workspaces-and-revoking-access)。

## 删除账户

你名下的组织还有其他成员时，不能删除自己的账户。先转让所有权或移除他们。你是唯一成员的组织随账户一起删除，套餐被取消。

## 自托管

- **密码登录**（Docker 和 Cloudflare 的默认方式）：邀请可用，但不发邮件。OpenSEO 复制邀请链接让你自己发。没有链接的人无法注册。
- **Cloudflare Access：**所有人共用一个组织，没有 Organization 标签。要加人，把邮箱加进 `ACCESS_ALLOWED_EMAILS` 并重新部署。见 [Cloudflare](/docs/self-hosting/cloudflare)。
