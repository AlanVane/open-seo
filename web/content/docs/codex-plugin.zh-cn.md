---
title: "在 Codex 中使用 OpenSEO"
description: "在 ChatGPT 桌面应用或 Codex CLI 里给 Codex 添加 OpenSEO MCP 和 Agent Skills。"
---

OpenSEO 插件把 OpenSEO MCP 和全部十二个 SEO Agent Skills 打成一次安装。这是在 Codex（ChatGPT 桌面应用或 CLI）里设置 OpenSEO 的推荐方式。

## 桌面应用

在 ChatGPT 桌面应用里打开 **Codex**，新建对话，粘贴 [agent 设置提示词](/docs/agent-setup#set-up-your-agent)，让 Codex 配置 OpenSEO 并引导你完成登录。

如果 OpenSEO 出现在你的 **Plugins** 目录里，安装它，批准 OpenSEO 登录，然后开一个新的 Codex 对话。列表里没有的话，用设置提示词或下面的 CLI 步骤。

问它："Use OpenSEO to check my connection and list my projects."。这项检查不消耗 OpenSEO 额度。它调用工具后返回你的项目列表（列表为空也算），就说明这个对话已经连上。

Codex 客户端的访问权限见 [OpenAI 的套餐支持说明](https://learn.chatgpt.com/docs/pricing)。在 Codex 里安装不会连上 chatgpt.com 的普通对话；要连那个，用 [ChatGPT 指南](/docs/chatgpt)。

### 桌面应用里只装 MCP

插件包含 MCP 和 SEO 技能。只要 MCP 的话：

1. 打开 **Codex**，进入 **Settings → MCP servers → Add server**。
2. 命名为 `openseo`，选 **Streamable HTTP**，填入 `https://seo.alanpally.com/mcp`。
3. 保存，提示时选 **Restart**。
4. 选 OpenSEO 的 **Authenticate**，提示时批准登录。本地服务器没配认证就跳过这步。
5. 开一个新的 Codex 对话，问："Use OpenSEO to check my connection and list my projects."

这个本地连接与 ChatGPT 网页版相互独立。见 [OpenAI 的 MCP 文档](https://learn.chatgpt.com/docs/extend/mcp)。

## 在 CLI 中安装

在终端运行：

```bash
codex plugin marketplace add every-app/open-seo
codex plugin add openseo@openseo
codex mcp login openseo
```

`codex mcp login` 会打开浏览器让你批准 OpenSEO 连接。它报 `openseo` 未找到，就先重启 Codex——内置的 MCP 服务器要重启后才注册，不是装完马上就有——再运行一次 `codex mcp login openseo`。

Codex 会在 `https://seo.alanpally.com/mcp` 连接 OpenSEO MCP，并启用十二个技能：

- SEO Project Setup
- SEO Coach
- SEO Audit
- AI Visibility Audit
- AI Prompt Research
- Keyword Research
- Keyword Clustering
- Competitive Landscape
- Competitor Analysis
- Local SEO
- Link Prospecting
- SEO Report

### CLI 里只装 MCP

只要 OpenSEO 的工具、不要技能时用这个。在终端运行：

```bash
codex mcp add openseo --url https://seo.alanpally.com/mcp
```

提示时批准登录。想用 API 密钥代替登录，见[使用 API 密钥连接](/docs/mcp#connect-with-an-api-key)。

## 运行技能

在 Codex 里输入 `$` 查看可用技能，或直接按名字让 Codex 运行，例如 "run seo-project-setup" 或 "run seo-audit on example.com"。

## 更新

```bash
codex plugin marketplace upgrade openseo
```

更新后的技能没出现就重载或重启 Codex。命令被拒就查 `codex plugin --help`，看你这个版本支持哪些命令。见 [OpenAI 的市场文档](https://developers.openai.com/plugins/build/plugins)。通过桌面目录安装的插件，用那个目录自己的管理入口。

其他安装方式见 [Agent 设置与技能更新](/docs/agent-setup#update-your-skills)。

## 卸载

```bash
codex plugin remove openseo@openseo
```

## 故障排查

重启后 OpenSEO MCP 服务器没出现，在 Codex TUI 里运行 `/mcp` 检查状态，再运行一次 `codex mcp login openseo`。

还是无法认证，先登出再重试：

```bash
codex mcp logout openseo
codex mcp login openseo
```

`codex plugin` 命令报 "unrecognized subcommand"，运行 `codex plugin --help` 看你装的版本实际支持哪些子命令——这些子命令在版本间变过（例如是 `add`/`remove`，不是 `install`/`uninstall`）。

Codex 报 `Authorization server response missing required issuer: expected https://seo.alanpally.com`，把 Codex CLI 或 Codex 桌面应用升级到 0.147.0 或更高。Codex 0.143 到 0.146 会在 OAuth 回调里丢掉 issuer。也可以改用 [API 密钥连接](/docs/mcp#connect-with-an-api-key)代替 OAuth。

## 其他客户端

ChatGPT 网页版用 [ChatGPT 设置指南](/docs/chatgpt)。Claude 见[在 Claude 中使用 OpenSEO](/docs/claude-code-plugin)。Cursor 或 API 密钥设置见[设置 OpenSEO MCP](/docs/mcp) 和[设置 OpenSEO Agent Skills](/docs/skills/setup)。
