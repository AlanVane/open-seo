---
title: "安装 OpenSEO 技能"
description: "哪些添加 OpenSEO 的方式自带 SEO 技能，怎么查看你的 agent 已有哪些，以及技能缺失时怎么补上。"
---

**OpenSEO 插件自带技能。连接器（Connectors）和 MCP 连接不带。**

技能是指导文件，带你的 agent 走完一个完整的 SEO 工作流（比如审计或关键词研究），并把结果保存成项目里的报告。每种添加 OpenSEO 的方式都会给 agent 工具。没有技能时它仍能用自然语言做你要求的研究，但不会遵循 OpenSEO 的工作流。

| 你添加 OpenSEO 的方式                                                                                                                  | 是否带技能 |
| -------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| [Claude](/docs/claude-code-plugin)、[ChatGPT](/docs/chatgpt#install-the-openseo-plugin) 或 [Codex](/docs/codex-plugin) 的 OpenSEO 插件 | 带         |
| Claude 目录里的 [Claude connector](https://claude.ai/directory/connectors/openseo)                                                     | 不带       |
| 自定义 connector、自定义连接，或手动添加的 MCP 服务器                                                                                  | 不带       |

Claude connector 在每个 Claude 应用里都只有工具，包括 Claude Code 和 Cowork。

## 查看你的 agent 已有什么

| Agent      | 怎么查                                                                   |
| ---------- | ------------------------------------------------------------------------ |
| Claude     | 输入 `/`，找 `seo-coach` 或 `openseo:seo-coach` 这类 OpenSEO 技能。      |
| ChatGPT    | 用 `@` 选中 OpenSEO，再问它能用哪些 OpenSEO 技能。`@` 菜单里不列出它们。 |
| Codex      | 输入 `$`，找 `seo-coach` 这类 OpenSEO 技能。                             |
| 其他 agent | 在 agent 的技能列表或技能文件夹里找 `seo-coach`。                        |

agent 能列出你的 OpenSEO 项目却没有 OpenSEO 技能，说明它只有工具。按下面添加技能。

## 添加技能

### Claude

付费 Claude 套餐上，安装 OpenSEO 插件。它包含与 connector 相同的工具。

- 在 Claude 应用、claude.ai 或 Cowork：按 [Customize → Plugins 步骤](/docs/claude-code-plugin#install-in-claude-cowork)操作。
- 在 Claude Code：运行那[两条插件命令](/docs/claude-code-plugin#install-in-claude-code)。

Free 套餐或自托管实例则改为上传技能。插件需要付费套餐，且只连托管版 OpenSEO。保留 connector，自托管实例用[自定义 connector](/docs/claude-code-plugin#custom-connector)，然后：

1. 把 [OpenSEO 仓库](https://github.com/every-app/open-seo)下载成 ZIP（**Code → Download ZIP**）并解压。
2. 打开 `plugins/openseo/skills`，把你要的每个技能文件夹各自压缩成一个 ZIP。压缩文件夹本身，不是里面的文件。
3. 在 **Customize → Skills** 下上传每个 ZIP，然后打开该技能。

Claude 对话和 Cowork 里的技能需要 **Settings → Capabilities** 下的 **Code execution and file creation** 处于打开状态。Team 和 Enterprise 套餐由 Owner 控制这个设置。

### ChatGPT

安装 [OpenSEO plugin for ChatGPT](/docs/chatgpt#install-the-openseo-plugin)。自定义连接（包括连自托管实例的）只有工具。

### Codex

在桌面应用或 CLI 安装 [OpenSEO plugin for Codex](/docs/codex-plugin)。

### Cursor、Hermes、Grok Bot 和其他 agent

连接 [OpenSEO MCP](/docs/mcp)，然后用 skills CLI 安装技能：

```bash
npx skills add https://github.com/every-app/open-seo/tree/main/plugins/openseo/skills
```

它会问装哪些技能、装给哪个 agent。想跳过提问，加 `--skill '*'` 选全部技能，加 `--agent` 带你的 agent 名，比如 `--agent cursor`。

Hermes 改用它的技能中心逐个安装，这样 Hermes 能检查更新：

```bash
hermes skills install every-app/open-seo/plugins/openseo/skills/seo-coach
```

Grok Bot 把[设置提示词](/docs/agent-setup#grok-bot)粘贴到你的 Bot。

想自己复制文件，clone [OpenSEO 仓库](https://github.com/every-app/open-seo)，把 `plugins/openseo/skills` 里的文件夹复制到 agent 的技能文件夹，比如 `~/.claude/skills` 或 `~/.codex/skills`。

## 保持技能最新

OpenSEO 在自己的服务器上更新工具。技能是你 agent 里的文件，所以通过安装它们的渠道更新：

- ChatGPT 插件：什么都不用做。OpenSEO 发布新版插件时技能随之更新。
- Customize 下添加的 Claude 插件：在 **Customize → Plugins** 里选 **Check for updates**，或为 OpenSEO 市场打开 **Sync automatically**。
- 其他方式：用 Agent 设置页的[更新提示词或命令](/docs/agent-setup#update-your-skills)。

## 下一步

新的 SEO 项目从 [SEO Project Setup](/docs/skills/seo-project-setup) 开始；拿不准先跑哪个工作流，就用 [SEO Coach](/docs/skills/seo-coach)。
