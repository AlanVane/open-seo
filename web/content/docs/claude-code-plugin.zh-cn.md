---
title: "在 Claude 中使用 OpenSEO"
description: "给 Claude 添加 OpenSEO connector，或安装插件以在 Claude Code 和 Claude Cowork 里获得 OpenSEO MCP 与 Agent Skills。"
---

**最快的方式：**从 Claude 的目录添加 [OpenSEO connector](https://claude.ai/directory/connectors/openseo)。它让 Claude 在网页、桌面和移动端使用 OpenSEO 的工具；登录同一个 Claude 账户后，Cowork 和 Claude Code 里也能用。Claude 询问时用你的 OpenSEO 账户登录。链接打不开列表，就在 Claude 里打开 **Customize → Connectors**，搜 OpenSEO，选 **Connect to Claude**。

connector 不带 SEO 技能。要技能就改装下面的 OpenSEO 插件。它包含同样的工具，两者不必都装。插件在 **Customize → Plugins** 下添加，在 Claude 对话、Cowork 和 Claude Code 里都可用。Free 套餐保留 connector，[上传技能](/docs/skills/setup#claude)。

## 选择设置路径

| 你想在哪里用                  | 怎么连接                                                                 |
| ----------------------------- | ------------------------------------------------------------------------ |
| 网页版、桌面版或移动端 Claude | 添加 [OpenSEO connector](https://claude.ai/directory/connectors/openseo) |
| Claude Code                   | [安装插件](#install-in-claude-code)                                      |
| Claude Cowork                 | [安装插件](#install-in-claude-cowork)                                    |
| 自托管，或 connector 不可用   | [添加自定义 connector](#custom-connector)                                |

OpenSEO 插件把 OpenSEO MCP 和全部十二个 SEO Agent Skills 打成一次安装。这是在 Claude Code 和 Claude Cowork 里设置 OpenSEO 的推荐方式。

## 在 Claude Code 中安装

在 Claude Code 里运行这两条命令：

```bash
/plugin marketplace add every-app/open-seo
/plugin install openseo@openseo
```

安装摘要出现 `Run /reload-plugins to activate.` 就运行那条命令。

Claude Code 会在 `https://app.seodeck.dev/mcp` 连接 OpenSEO MCP，并启用十二个技能：

- [SEO Project Setup](/docs/skills/seo-project-setup)
- [SEO Coach](/docs/skills/seo-coach)
- [SEO Audit](/docs/skills/seo-audit)
- [AI Visibility Audit](/docs/skills/ai-visibility-audit)
- [AI Prompt Research](/docs/skills/ai-prompt-research)
- [Keyword Research](/docs/skills/keyword-research)
- [Keyword Clustering](/docs/skills/keyword-clustering)
- [Competitive Landscape](/docs/skills/competitive-landscape)
- [Competitor Analysis](/docs/skills/competitor-analysis)
- [Local SEO](/docs/skills/local-seo)
- [Link Prospecting](/docs/skills/link-prospecting)
- [SEO Report](/docs/skills/seo-report)

### Claude Code 里只装 MCP

只要 OpenSEO 的工具、不要技能时用这个。user 作用域让 OpenSEO 在所有项目可用；local 作用域只对当前仓库。

```bash
claude mcp add --transport http --scope user openseo https://app.seodeck.dev/mcp
```

添加后提示时批准 OpenSEO 登录。想用 API 密钥代替登录，见[使用 API 密钥连接](/docs/mcp#connect-with-an-api-key)。

## 完成登录

安装完成后 Claude Code 应该马上提示你登录 OpenSEO。没提示就运行 `/mcp`，从那里批准 OpenSEO 连接。

## 运行技能

Claude Code 里插件技能以插件名做命名空间：

```
/openseo:seo-project-setup
/openseo:seo-coach
/openseo:seo-audit
/openseo:ai-visibility-audit
/openseo:ai-prompt-research
/openseo:keyword-research
/openseo:keyword-clustering
/openseo:competitive-landscape
/openseo:competitor-analysis
/openseo:local-seo
/openseo:link-prospecting
/openseo:seo-report
```

## 在 Claude Cowork 中安装

Claude Cowork 和 Claude 桌面应用通过 Customize 菜单安装插件，不是斜杠命令。这些步骤 agent 替你点不了。

1. 在左侧边栏打开 **Customize**。Cowork 里先打开 **Cowork** 标签。
2. 打开 **Plugins**，点 **+** 或 **Add**，选 **Add marketplace**。
3. 选 **Add from a repository**，填入 `https://github.com/every-app/open-seo`。
4. 在新市场里找到 **OpenSEO**，点 **Install** 或 **Add**。
5. Claude 询问时登录 OpenSEO 并批准连接。
6. 开一个新任务，输入 `/`，确认 OpenSEO 技能出现。然后试试“Use OpenSEO to check my connection and list my projects.”。这项检查不消耗 OpenSEO 额度。

Claude 能列出你的项目，但 `/` 下没有 OpenSEO 技能，说明你装的是 connector 不是插件。装上插件，然后在 **Customize → Connectors** 下移除 OpenSEO connector，只保留一个连接。

插件需要付费 Claude 套餐（Pro、Max、Team 或 Enterprise）。你的组织可以限制能添加哪些市场。Free 套餐添加 [OpenSEO connector](https://claude.ai/directory/connectors/openseo)，并在 **Customize → Skills** 下[上传技能](/docs/skills/setup#claude)。自托管实例改为[添加自定义 connector](#custom-connector)。插件只连托管版 OpenSEO。见 [Anthropic 的插件指南](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)。

## 自定义 connector

连接自托管实例，或者 OpenSEO connector 对你不可用时，用自定义 connector。它给 Claude OpenSEO 的工具，但没有 SEO 技能。Claude 把自定义 connector 标为 **Custom**，对话里不会主动推荐，所以不自托管就用 OpenSEO connector。

1. 打开 Customize -> Connectors。
2. 点 Add（或 +），选 Add custom connector。
3. 粘贴 `https://app.seodeck.dev/mcp`。自托管实例用你实例地址加 `/mcp`。
4. 提示时批准 OpenSEO 登录。

Claude Desktop 自定义 connector 在 Free、Pro、Max、Team、Enterprise 套餐都可用。Free 套餐支持一个自定义 connector。不装插件就要技能，在 **Customize → Skills** 下[上传](/docs/skills/setup#claude)。

## 更新

在 Claude Code 里运行：

```text
/plugin marketplace update openseo
/plugin update openseo@openseo
/reload-plugins
```

更新马上进缓存，但运行中的会话仍用旧版本，直到你运行 `/reload-plugins` 或重启 Claude Code。

可以在 `/plugin` → **Marketplaces** → **openseo** → **Enable auto-update** 开启自动更新。第三方市场默认关闭。Claude 提示激活更新时重载即可。见 [Claude 的插件更新文档](https://code.claude.com/docs/en/discover-plugins#configure-auto-updates)。

其他安装方式见 [Agent 设置与技能更新](/docs/agent-setup#update-your-skills)。

## 卸载

```text
/plugin uninstall openseo@openseo
```

## 故障排查

查看实际装了什么，运行 `/plugin list` 而不是裸的 `/plugin` —— 单独的 `/plugin` 打开的是交互面板，不显示纯文本。

`/reload-plugins` 报 `0 skills` 是正常的，不是故障 —— 它的摘要只统计插件的 `commands/` 目录，不算 `skills/`。直接运行一个技能确认已加载，比如 `/openseo:seo-audit`。

`/plugin uninstall openseo@openseo` 报 "not installed in this project"，多半是你安装的作用域和当前检查的作用域不同（User、Project 或 Local）。运行 `/plugin list` 看实际作用域，或者用 shell 形式绕开选择器：`claude plugin uninstall openseo@openseo --scope user`。

插件技能不出现，用 `rm -rf ~/.claude/plugins/cache` 清插件缓存 —— 这会清掉所有已装插件的缓存，不只是 OpenSEO 的，之后把其他插件也重装一遍 —— 然后重启 Claude Code 再装插件。

OpenSEO 连接显示未认证，运行 `/mcp`，选 OpenSEO，完成登录。

## 其他客户端

本页针对 Claude。CLI 或 ChatGPT 桌面应用里的 Codex 见[在 Codex 中使用 OpenSEO](/docs/codex-plugin)。ChatGPT 见 [ChatGPT 指南](/docs/chatgpt)。Cursor 或 API 密钥设置见[设置 OpenSEO MCP](/docs/mcp) 和[设置 OpenSEO Agent Skills](/docs/skills/setup)。
