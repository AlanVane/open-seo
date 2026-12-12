---
title: "在 ChatGPT 中使用 OpenSEO"
description: "在 ChatGPT 里安装 OpenSEO 插件，或添加自定义连接，并确认它正常工作。"
---

安装 [OpenSEO plugin for ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3)，即可在 chatgpt.com 和 ChatGPT 桌面应用里使用 OpenSEO。它会加上 OpenSEO 的工具和 SEO 技能，你用 OpenSEO 账户登录。

把设置提示词粘贴进普通 ChatGPT 对话，它会让你去装插件。ChatGPT 不能自己安装它。

## 选择设置路径

| 你想在哪里用               | 怎么连接                                                      |
| -------------------------- | ------------------------------------------------------------- |
| 网页版或桌面版 ChatGPT     | [安装 OpenSEO 插件](#install-the-openseo-plugin)              |
| 插件不可用，或自托管       | [添加自定义连接](#custom-connection)                          |
| ChatGPT 桌面应用里的 Codex | [在 Codex 里粘贴 agent 设置提示词](#codex-in-the-desktop-app) |

OpenSEO 的计费与你的 ChatGPT 订阅相互独立。Codex 访问权限见 [OpenAI 的套餐支持说明](https://learn.chatgpt.com/docs/pricing)。

## 安装 OpenSEO 插件

1. 打开 [ChatGPT 里的 OpenSEO 插件](https://chatgpt.com/plugins/plugin_asdk_app_6abddd2c7e4c819191f1398c4bd8e9b3)。
2. 选择 **Install plugin**，在弹出的窗口里登录 OpenSEO 并批准连接。还没有账户？在那个登录页直接创建。
3. 开一个**新对话**。输入 `@` 并选 OpenSEO，或者打开 **+** 菜单选 OpenSEO。
4. 发送下面的[连接检查](#check-that-openseo-is-connected)。

不需要 OpenSEO API 密钥。插件连接的是托管版 OpenSEO。

## 自定义连接

插件对你的账户不可用，或者要连自托管实例时，用自定义连接。Free 和付费套餐都能用。它给 ChatGPT OpenSEO 的工具，但没有 SEO 技能。想在 ChatGPT 桌面应用里用，先在 chatgpt.com 上添加。

1. 登录 [chatgpt.com](https://chatgpt.com)。
2. 如果你的版本有这个入口，打开 **Settings → Security and login**，启用 **Developer mode**。有些版本直接在 Plugins 里提供自定义连接流程。
3. 打开 **Plugins**，选 **+**，再选 **Create MCP App**。旧界面的版本找 **Settings → Apps → Advanced settings → Developer mode**，然后 **Create** 或 **Add custom app**。
4. 填入以下信息：

   | 字段           | 值                              |
   | -------------- | ------------------------------- |
   | Name           | `OpenSEO`                       |
   | Server URL     | `https://seo.alanpally.com/mcp` |
   | Authentication | `OAuth`                         |

   URL 要完整输入，包括 `https://`。这些设置针对托管版 OpenSEO。自托管实例请用可公网访问、支持 ChatGPT 所需认证方式的 HTTPS 端点；ChatGPT 网页版无法访问 localhost 地址。按[自托管指南](/docs/self-hosting)操作，或者改用本地 Codex 连接。

5. 确认自定义连接提示并创建连接。在弹出的窗口里登录 OpenSEO 并批准连接，然后回到 ChatGPT。如果新插件还需要安装，在 **Personal** 下打开它，选 **Install** 或 **+**。
6. 开一个**新对话**。打开 **+ / tools** 菜单选 OpenSEO。菜单里显示 **Developer mode** 的版本，选它并在里面启用 OpenSEO。如果输入框支持插件提及，也可以输入 `@` 选 OpenSEO。
7. 发送下面的连接检查请求。

这个流程用 OAuth。不需要创建 OpenSEO API 密钥，也不需要往 ChatGPT 里粘贴密钥。没有技能，你也可以用自然语言让 ChatGPT 做关键词研究、审计或竞品研究。

OpenAI 当前的界面见[它的连接指南](https://developers.openai.com/plugins/deploy/connect-chatgpt)。

## 桌面应用里的 Codex

已经在桌面应用里用 Codex 的话，开一个新的 **Codex** 对话，把 [agent 设置提示词](/docs/agent-setup#set-up-your-agent)粘贴进去。Codex 能配置自己的连接并引导你登录。提示时批准 OpenSEO 登录。

想手动设置，按 [Codex 插件指南](/docs/codex-plugin#desktop-app)操作，或只添加 [MCP 连接](/docs/codex-plugin#mcp-only-in-the-desktop-app)。安装后必要时开一个新 Codex 对话，然后运行下面的连接检查。

Codex 和 ChatGPT 对话用的是各自的连接。连接检查要在你想用 OpenSEO 的那个对话里跑。当前模式的管理入口见 [OpenAI 的桌面版指南](https://learn.chatgpt.com/docs/app)。

## 确认 OpenSEO 已连接

在选中 OpenSEO 的新对话里发送：

```text
Use OpenSEO to check my connection and list my projects. Do not run SEO research or create anything.
```

ChatGPT 应该调用 OpenSEO 并返回你的连接状态和项目列表。项目列表为空也算连接检查成功。这些读取操作不消耗 OpenSEO 额度。

如果它说无法访问 OpenSEO，或者只在讲解怎么连接，说明设置还没完成。检查 OpenSEO 是否已安装、已登录，并在当前对话中被选中。改动连接后要开新对话。

检查通过后，试试：

```text
Use OpenSEO to help me choose one SEO task for my website. Ask about my goal before starting paid research.
```

OpenSEO 插件还包含 SEO 技能，比如 SEO Audit。`@` 菜单显示的是 OpenSEO 本身，不是它的技能。选中 OpenSEO，按名字要求工作流，例如：“Use the OpenSEO SEO Audit skill on example.com.”。

## 故障排查

| 现象                                             | 处理办法                                                                                                                                   |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| OpenSEO 插件不可用                               | 取决于你的 ChatGPT 套餐、工作区和地区。工作区套餐让管理员放行。否则添加[自定义连接](#custom-connection)。                                  |
| 没有 Developer mode 或 Create MCP App 选项       | 检查 **Settings → Security and login** 和 **Settings → Plugins → Developer mode**。工作区套餐询问管理员是否允许自定义连接。                |
| "Error fetching OAuth configuration: Unsafe URL" | 服务器 URL 完整输入 `https://seo.alanpally.com/mcp`，不要带空格。缺 `https://` 的 URL 会被拒。                                             |
| ChatGPT 要求 client ID 或 secret                 | 保持 OAuth，等它自动发现。有 Advanced OAuth settings 就打开，提供 DCR（动态客户端注册）就用。托管版 OpenSEO 不需要你提供自己的客户端凭据。 |
| 登录窗口一直不出现                               | 允许登录窗口弹出，然后从 OpenSEO 连接的详情里重新认证。                                                                                    |
| 登录成功但工具不可用                             | 按提示完成插件安装，开新对话，从工具菜单选 OpenSEO。                                                                                       |
| ChatGPT 给泛泛建议而不调用 OpenSEO               | 选中 OpenSEO，重发连接检查请求，确认 ChatGPT 调用了 OpenSEO 工具。                                                                         |
| Codex 能用，chatgpt.com 找不到 OpenSEO           | 单独连接 ChatGPT 网页版。它不读你桌面 Codex 的配置。                                                                                       |
| 你没有项目                                       | 项目列表为空同样能确认连接。准备好做研究时再到 OpenSEO 创建项目。                                                                          |

设置仍然失败，联系 [support@openseo.so](mailto:support@openseo.so)，附上你的 ChatGPT 套餐、网页或桌面版本号、失败的步骤和报错信息。不要包含密码、API 密钥或登录验证码。

## 更新 OpenSEO

OpenSEO 插件开一个新对话即可加载最新工具。插件自带的技能在 OpenSEO 发布新版本时更新。ChatGPT 提示登录需要处理时，重新连接。本地 Codex 的更新命令不会影响 ChatGPT 网页版。

自定义 MCP 连接：在 **Plugins** 下打开它的详情，选 **Refresh** 重载工具，然后开新对话。Refresh 更新工具定义，不会添加仓库里的技能。登录过期就重新认证。

Codex 在你的 Codex 环境里用 [agent 更新提示词或插件命令](/docs/agent-setup#update-your-skills)。
