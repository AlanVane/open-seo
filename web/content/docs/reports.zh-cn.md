---
title: "报告"
description: "找到 agent 保存的报告，用链接分享，导出 PDF，并设置报告模板。"
---

报告是一页 HTML，agent 完成一次工作流（比如审计或关键词研究）后写出并保存到项目里。工作区里的每个人都能从项目打开它。

## 找到你的报告

在项目侧栏的 AI Tools 下打开 **Reports**。它列出最近的 100 份报告，包括每份是谁做的（比如 "Ben · Claude Code"）、遵循的技能或模板、上次更新时间。

应用里没有写报告的按钮。agent 用 `save_report` 工具创建报告，通常在 [SEO Audit](/docs/skills/seo-audit) 这类技能结束时。要一份报告，可以让它跑一次工作流（"audit badseo.dev"），或让它把研究结果保存成报告。应用内助手 SAM 只在对话里回答，不保存报告。

打开报告阅读。报告上方的按钮可以全屏打开（用 **Exit** 或 Esc 退出）或在新标签页打开。

## 分享报告

报告默认私有：只有工作区成员能打开。

1. 打开报告，点 **Share**。
2. 打开 **Public link**。
3. 点 **Copy link** 发出去。

任何拿到链接的人无需 OpenSEO 账户即可阅读报告。链接始终显示最新保存的版本，搜索引擎不会收录。页面顶部有报告标题、"Made with OpenSEO" 和一个 **Try OpenSEO** 按钮。

停止分享就关掉 **Public link**。已经打开页面的人最多还能再加载一分钟。重新打开会生成新链接，旧链接保持失效。删除报告也会关掉它的链接。

你的 agent 也能做同样的事：让它 "make this report public and give me the link"，或重新设为私有。

## 导出 PDF

点报告上的 **⋯** 菜单选 **Export**。报告会在新标签页打开、展开全部章节，并弹出浏览器打印对话框。选 **Save as PDF** 保存副本。Google Maps 排名网格会打印成静态图。

## 修改或删除报告

应用里没有报告编辑器。要修改就让 agent 更新那份报告。它会原地替换页面，分享链接显示新版本。没有版本历史或撤销，旧版本找不回来。

删除报告：在 Reports 页或报告本身的菜单里选 **Delete**。删除无法撤销。

## 报告模板

模板是某类报告的可复用简报：写给谁、有哪些章节、用什么语气。每个月都发同类报告（比如客户摘要）时用它。

1. 在 Reports 页点 **Templates**。
2. 点 **New template**。
3. 填 **Name**、简短的 **Description**，以及要求 agent 遵循的 **Instructions**。

每个项目最多 10 个模板。你点名模板，或描述它对应的那类报告（"write the client-ready audit summary"）时，agent 会遵循它。整个项目的品牌语气放在 Writing preferences 下的 **Context** 里，不要写进每个模板。

编辑或删除模板不影响已按它写出的报告。模板属于单个项目；要在别处复用，让 agent 把它复制到另一个项目。

## 额度

保存、阅读、分享和导出报告不消耗额度。写进报告的研究（比如关键词数据或带渲染的审计）照常消耗额度。

## 自托管

公开链接在用 OpenSEO 账户（密码登录，默认）的自托管实例上可用。藏在 Cloudflare Access 后或关闭登录时没有 **Share** 按钮，**Export** 是主要操作。Local SEO 排名网格里的动态地图需要 `GOOGLE_MAPS_API_KEY`；没有它，网格显示为静态图。

## 相关页面

- [SEO Report](/docs/skills/seo-report)：你的 agent 怎么写并保存报告。
- [MCP tools](/docs/mcp-tools)：你的 agent 可以调用的报告和模板工具。
