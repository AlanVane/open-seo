---
title: "嵌入其他仪表盘"
description: "在 GoHighLevel 或任何能嵌入网页的仪表盘里显示项目的实时排名和 Search Console 数据。"
---

嵌入链接把项目的一个页面实时、只读地显示在别的网站上，比如客户的 GoHighLevel 子账户。查看者不需要 OpenSEO 账户，也不能改动项目或消耗额度。

## 获取嵌入链接

1. 打开 **Project settings**，再进 **Integrations**。
2. 在 **Embed links** 下打开 **Show this project in another dashboard**。
3. 选一个视图，复制它的链接。

| 视图           | 链接显示的内容                                                                    |
| -------------- | --------------------------------------------------------------------------------- |
| Overview       | 排名和 Search Console 数据合在一起                                                |
| Rank Tracking  | 排名跟踪表格，带跟踪器选择器                                                      |
| Search Console | Search Console 的查询和页面，需先[连接 Search Console](/docs/google-integrations) |

只有工作区所有者和管理员能开启嵌入链接。

这个开关管项目里的所有嵌入链接。关掉会全部停用，重新打开会生成新链接。开启链接的人离开工作区后，链接也会失效。

每个项目的链接各自独立，所以给每个客户单独的项目。

## 添加到 GoHighLevel

**作为侧栏页面：**在你代理商账户的 **Settings → Custom Menu Links** 里创建链接，粘贴嵌入链接，并设为以 **Embedded Page (iFrame)** 打开。在客户的子账户里显示。

**作为仪表盘磁贴：**在客户的子账户里编辑 **Dashboard**，添加 **Embed** 组件，选 **URL**，粘贴嵌入链接。

## 自托管

嵌入链接需要账户，所以在 OpenSEO Cloud 和带自己登录的自托管安装上可用。
