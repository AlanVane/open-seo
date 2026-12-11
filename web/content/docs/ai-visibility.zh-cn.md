---
title: "AI 可见度"
description: "研究提示词，对比 AI 回答，跟踪品牌提及和引用。"
---

AI Visibility 帮你挑选要跟踪的问题，查看 AI 回答里有没有提到你的品牌、引用你的网站，或出现竞争对手。

## 设置项目

添加你的网站，然后完成 AI 可见度页面上显示的设置。研究会补全缺失的项目上下文并生成关键词；已有的上下文和竞争对手保留。生成关键词不会自动对每个关键词运行付费的提示词研究。

## 研究、探索与跟踪

- **Prompt Research：**分析一个关键词，找到人们围绕它问的问题，附 ChatGPT 的回答和引用来源。研究目前只覆盖美式英语。这些问题来自 DataForSEO 的数据集，主要取自 Google 的 "People also ask" 问题；它们不是记录下来的 ChatGPT 提示词，OpenSEO 也不估计它们在 AI 里被问到的频率。Relevant keywords 列表由你修改：点 **Edit** 添加、改写或删除关键词。你跟踪的话题会留在列表里。
- **Prompt Explorer：**在 ChatGPT 里试一条提示词，或加上 Claude、Gemini 和 Perplexity 对比回答和可用引用。这些是 API 模型回答，可能与跟踪收集的消费者版网站回答不同。
- **Prompt Tracking：**把确切的问题存进话题，选引擎和市场，然后运行一次检查，或开启每日、每周、每月跟踪。修改问题的措辞会生成一个新问题，早期回答保留它们被收集时的措辞。默认选中 ChatGPT 和 Gemini；Google AI Overviews、Google AI Mode、Claude 和 Perplexity 也支持。开启跟踪会先跑一次初始检查。
- **Competitors and Citations：**在 Prompt Tracking 里打开这两个标签，查看已保存的品牌提及、竞争对手出现和被引用的页面。竞争对手来自共享的项目上下文。回答里出现你的品牌名或域名算提及，回答链接到你的网站算引用。Google AI Mode 的回答连同它的商品卡片一起保存，卡片上的商品名和商店也算提及，回答正文里链接到的站点也算引用。品牌名来自项目上下文里的 **Brand name**，留空时用项目名，所以项目可以随便取名。还叫 "Default" 的项目按域名匹配，`acme.com` 和 "Acme" 都算。新品牌名从下一次检查开始生效。检查失败不代表你的品牌没出现。

趋势图包含手动和计划检查，每天取最近一次完成的运行。查看和导出已保存的结果不消耗额度。

## 额度和费用

提示词研究每个关键词约花费 $0.25 额度。Explorer 对没有缓存的回答按实际用量收费。跟踪在开始检查或计划前显示费用预估，并在每次检查收集回答时计费。Run now 收集实时回答，通常一分钟内返回，每个回答的费用比计划检查高。额度用完时检查会停止。

跟踪从 ChatGPT 和 Gemini 的消费者版网站收集回答。Claude 和 Perplexity 没有消费者网站可收集，所以每次检查——无论计划还是 Run now——都按实时 API 价格调用它们的模型 API，每个回答的费用更高。

托管版 OpenSEO 上，Prompt Research 和 Prompt Explorer 需要付费套餐；提示词跟踪只需要额度。设置研究用现有额度，完成后计费。

自托管用户直接向服务商付费：研究和回答收集设 `DATAFORSEO_API_KEY`，设置研究、Prompt Research 和生成的提示词建议设 `OPENROUTER_API_KEY`。见[自托管指南](/docs/self-hosting)。

## 用你的助手

连接 [OpenSEO MCP](/docs/mcp) 后，可以让助手研究提示词、配置跟踪、读取已保存的结果。临时试一条回答，让助手用 `explore_prompt`，它默认用 ChatGPT。

跟踪前先用 [AI Prompt Research](/docs/skills/ai-prompt-research) 找问题，或用 [AI Visibility Audit](/docs/skills/ai-visibility-audit) 结合回答和被引用的页面研究改进点。
