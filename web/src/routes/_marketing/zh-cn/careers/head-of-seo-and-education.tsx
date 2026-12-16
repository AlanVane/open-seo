import { createFileRoute, Link } from "@tanstack/react-router";
import { headOfSeoAndEducationZhCn as role } from "@/lib/careers.zh-cn";
import { buildPageSeo, pageAlternates } from "@/lib/seo";

const applicationEmail = "apply@openseo.so";
const applyHref = `mailto:${applicationEmail}?subject=${encodeURIComponent(role.title)}`;

const responsibilities = [
  {
    title: "负责 OpenSEO 的 SEO 与 AEO",
    description:
      "主导我们的自然搜索和 AI 可见度，从决定做什么，到上线改动并衡量结果。",
  },
  {
    title: "为客户执行 SEO 项目",
    description:
      "直接与几位 OpenSEO 客户合作，替他们跑项目，并在获得许可后把结果做成公开案例。",
  },
  {
    title: "主导客户教育",
    description:
      "通过教程、YouTube 和短视频、线上工作坊、文档、演讲和社区，教大家如何用 AI 做 SEO。",
  },
  {
    title: "参与塑造产品",
    description:
      "在日常工作中使用 OpenSEO。把拖慢你的地方和缺少的功能直接带到工程团队。",
  },
];

export const Route = createFileRoute(
  "/_marketing/zh-cn/careers/head-of-seo-and-education",
)({
  head: () =>
    buildPageSeo({
      title: role.title,
      description: role.summary,
      path: role.path,
      titleSuffix: "OpenSEO",
      alternates: pageAlternates("/careers/head-of-seo-and-education"),
    }),
  component: HeadOfSeoAndEducationPage,
});

function HeadOfSeoAndEducationPage() {
  return (
    <article className="mx-auto max-w-3xl">
      <Link
        to="/zh-cn/careers"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-neutral-700 hover:underline"
      >
        <span aria-hidden="true">&larr;</span> 全部开放职位
      </Link>

      <header className="mt-5 border-b border-[var(--color-border-subtle)] pb-8">
        <p className="flex flex-wrap items-center gap-x-2 text-sm font-medium text-[var(--color-brand-muted)]">
          <span>{role.department}</span>
          <span aria-hidden="true">·</span>
          <span>{role.location}</span>
        </p>
        <h1 className="mt-2 text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl">
          {role.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-[var(--color-brand-muted)]">
          我们正在寻找第一位 SEO 与教育负责人。你会亲手做 SEO
          和答案引擎优化（AEO），把学到的东西教给别人，并随着团队成长一起塑造这个角色。
        </p>
        <a
          href="#apply"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          如何申请
        </a>
      </header>

      <section className="mt-9">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          关于 OpenSEO
        </h2>
        <p className="mt-3 leading-7 text-neutral-700">
          OpenSEO 是 Semrush 和 Ahrefs
          的开源、按量付费替代方案。覆盖关键词研究、排名追踪、外链、站点审计和
          AI 可见度。AI 智能体可以通过 MCP 使用全部功能。
        </p>
      </section>

      <section className="mt-9">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          你会做什么
        </h2>
        <ul className="mt-3 list-disc space-y-4 pl-5 leading-7 text-neutral-700 marker:text-neutral-400">
          {responsibilities.map(({ title, description }) => (
            <li key={title} className="pl-1">
              <strong className="font-semibold text-neutral-950">
                {title}。
              </strong>{" "}
              {description}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-9">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          我们希望你具备
        </h2>
        <p className="mt-3 leading-7 text-neutral-700">
          你亲自跑过 SEO 项目，也喜欢教别人怎么做这件事。有搭建和教授 AI 驱动的
          SEO 与内容工作流的经验尤其加分。
        </p>
      </section>

      <section
        id="apply"
        className="mt-10 scroll-mt-24 rounded-xl border border-[var(--color-border-subtle)] bg-white p-5 sm:p-6"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-950">
          如何申请
        </h2>
        <p className="mt-3 leading-7 text-neutral-700">
          发一段简短的自我介绍、你的简历或个人资料链接，再加一两个你跑过的项目或你创作的
          SEO 教育内容示例。告诉我们你做了什么、结果如何。也欢迎推荐介绍。
        </p>
        <a
          href={applyHref}
          className="mt-4 inline-flex min-h-11 items-center font-medium text-neutral-950 underline decoration-[var(--color-brand-accent)] underline-offset-4 hover:text-neutral-700"
        >
          {applicationEmail}
        </a>
        <p className="text-sm leading-6 text-[var(--color-brand-muted)]">
          我们会用你的申请材料来评估你与这个职位的匹配度，并就申请事宜联系你。
        </p>
      </section>
    </article>
  );
}
