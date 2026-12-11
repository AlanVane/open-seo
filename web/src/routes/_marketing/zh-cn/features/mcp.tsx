import { createFileRoute } from "@tanstack/react-router";
import { AddToAgentLinks } from "@/components/add-to-agent-links";
import { aiAgentSeoStrategies } from "@/lib/strategy-libraries";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const mcpDescription =
  "为 Claude、Cursor 或任何 MCP 客户端提供 80 多个 SEO 工具：关键词研究、实时 SERP、外链、排名跟踪和 Search Console 数据。";

const toolCategories = [
  {
    label: "关键词",
    tools: [
      {
        title: "研究关键词",
        description: "获取带搜索量、难度和 CPC 的关键词点子。",
      },
      {
        title: "获取 SERP 结果",
        description: "查看某个关键词的 Google 实时自然搜索结果。",
      },
      {
        title: "保存关键词",
        description: "把有用的点子整理到你的 OpenSEO 项目里。",
      },
      {
        title: "获取排名跟踪数据",
        description:
          "读取项目排名跟踪器中被跟踪关键词的排名和最新结果。",
      },
    ],
  },
  {
    label: "竞品研究",
    tools: [
      {
        title: "获取域名概览",
        description: "总结一个域名的自然搜索足迹。",
      },
      {
        title: "获取域名关键词",
        description: "找出一个域名已有排名的关键词。",
      },
      {
        title: "获取外链概览",
        description: "查看外链和引用域名统计。",
      },
    ],
  },
  {
    label: "Search Console",
    tools: [
      {
        title: "获取 GSC 表现数据",
        description: "读取已连接媒体资源的点击、展示、CTR 和排名。",
      },
      {
        title: "检查网址",
        description:
          "查看索引覆盖、抓取、规范网址、移动端和富结果信号。",
      },
    ],
  },
] as const;

const workflows = [
  {
    title: "第一轮关键词研究",
    description:
      "让 agent 把种子话题扩展成带搜索量、难度和 CPC 的关键词点子，再把有潜力的保存回你的 OpenSEO 项目，供人工复核。",
  },
  {
    title: "竞品拆解",
    description:
      "让 agent 分析竞品域名，拉取域名概览、已有排名的关键词和外链统计，再总结你实际有机会竞争的领域。",
  },
  {
    title: "用 Search Console 排查临门一脚的关键词",
    description:
      "让 agent 读取你的 GSC 查询，找出值得从第二页推进到第一页的关键词，并在提出修改建议前逐一核对实时 SERP。",
  },
  {
    title: "关键词聚类与打标签",
    description:
      "让 agent 按意图给已保存的关键词分组，按页面或主题簇打标签，并交回一份可以在 OpenSEO 界面里执行的内容计划。",
  },
];

export const Route = createFileRoute("/_marketing/zh-cn/features/mcp")({
  head: () =>
    buildPageSeo({
      title: "SEO MCP 服务器：关键词、SERP 与外链工具",
      description: mcpDescription,
      path: "/zh-cn/features/mcp",
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/features/mcp"),
    }),
  component: McpPage,
});

function McpPage() {
  return (
    <>
      <p className="text-sm font-medium text-neutral-500">OpenSEO MCP</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight leading-tight">
        面向 AI agent 的 SEO MCP 服务器
      </h1>
      <p className="mt-4 text-neutral-700 leading-relaxed">
        OpenSEO 是一个 SEO MCP
        服务器，把 Claude、Cursor、Codex 或任何 MCP
        客户端接到真实数据上。你的 agent 可以用它研究关键词、查看实时
        SERP、对比竞品域名、总结外链背景、保存关键词机会、查看排名跟踪数据，并读取自己站点的
        Search Console 信号。
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href="/zh-cn/docs/mcp"
          className="inline-flex h-10 items-center justify-center rounded-md bg-neutral-900 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          配置 OpenSEO MCP
        </a>
        <AddToAgentLinks className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-neutral-300 px-5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900" />
        <a
          href="/zh-cn/docs/skills"
          className="inline-flex h-10 items-center justify-center rounded-md border border-neutral-300 px-5 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
        >
          查看 OpenSEO 技能
        </a>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">什么是 SEO MCP 服务器？</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          MCP（Model Context
          Protocol）是 AI 客户端调用外部工具的标准协议。SEO MCP
          服务器把 SEO 数据（关键词指标、SERP 结果、域名和外链统计）暴露成
          agent 可以在对话中途调用的工具。你的 agent
          不用猜测搜索量或排名，而是直接查询 OpenSEO
          项目里的真实数据，还可以把发现保存回去，方便你在界面里复核。把它与
          <a
            href="/zh-cn/features/keyword-research"
            className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-700"
          >
            关键词研究
          </a>
          搭配，让 agent 对任何话题先跑一遍初筛。
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">实用的 agent 工作流</h2>
        <ol className="mt-6 space-y-6">
          {workflows.map((workflow, index) => (
            <li
              key={workflow.title}
              className="grid grid-cols-[2.25rem_1fr] gap-x-4"
            >
              <span className="pt-[2px] font-mono text-sm tabular-nums text-neutral-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-neutral-900">
                  {workflow.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {workflow.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">可用工具分组</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          OpenSEO MCP 有 80
          多个工具，这九个是大多数人最先用到的。其余工具涵盖排名跟踪配置、站点审计、本地
          SEO、AI 可见度、Google Analytics 和报告，详见
          <a
            href="/zh-cn/docs/mcp-tools"
            className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-700"
          >
            MCP 工具文档
          </a>
          。
        </p>
        <div className="mt-5 grid gap-x-8 gap-y-8 md:grid-cols-3">
          {toolCategories.map((category) => (
            <div key={category.label}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                {category.label}
              </h3>
              <ul className="mt-3 space-y-3">
                {category.tools.map((tool) => (
                  <li key={tool.title} className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-neutral-900">
                      {tool.title}
                    </span>
                    <p className="text-xs leading-relaxed text-neutral-600">
                      {tool.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">AI agent SEO 策略库</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          从业者用 agent 做 SEO
          的策略：接什么、自动化什么、人留在哪个环节，以及怎么把一次成功的运行变成可重复的流程。每篇都附可复制的
          MCP 提示词。
        </p>
        <ul className="mt-5 space-y-3">
          {aiAgentSeoStrategies.map((strategy) => (
            <li key={strategy.href}>
              <a
                href={strategy.href}
                className="text-sm font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-700"
              >
                {strategy.title}
              </a>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                {strategy.description}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <a
            href="/library/ai-agent-seo"
            className="inline-flex h-9 items-center justify-center rounded-md border border-neutral-300 px-4 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            浏览全部 AI agent SEO 策略
          </a>
        </div>
      </section>

      <section className="mt-12 rounded-lg border border-neutral-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-neutral-900">
          面向 Claude 和 ChatGPT 的 Google Search Console MCP
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          OpenSEO MCP
          可以从已连接的托管项目读取 Search Console
          表现和网址检查数据。不需要 Google Cloud 项目，也不需要 OAuth
          凭据。这些工具是只读的，不消耗 OpenSEO 积分。
        </p>
        <div className="mt-4">
          <a
            href="/zh-cn/google-search-console-mcp"
            className="inline-flex h-9 items-center justify-center rounded-md border border-neutral-300 px-4 text-sm font-medium text-neutral-900 transition-colors hover:border-neutral-900"
          >
            了解 GSC MCP
          </a>
        </div>
      </section>

      <section className="mt-12 rounded-lg border border-neutral-200 bg-neutral-50 p-5">
        <h2 className="text-lg font-semibold text-neutral-900">
          配置说明在文档里
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          MCP 服务器 URL、Claude 配置、Codex 配置和故障排查步骤都在文档里维护，这个功能页只讲
          OpenSEO MCP 能做什么。
        </p>
        <div className="mt-4">
          <a
            href="/zh-cn/docs/mcp"
            className="inline-flex h-9 items-center justify-center rounded-md bg-neutral-900 px-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            打开 MCP 文档
          </a>
        </div>
      </section>
    </>
  );
}
