import type { SiteLocale } from "@/lib/site-i18n";

const en = {
  seo: {
    title: "Support",
    description:
      "Get help with OpenSEO, share feedback, or report an issue by email, Discord, or GitHub.",
  },
  eyebrow: "Help & Community",
  title: "We want to hear from you",
  subtitle:
    "We want to talk to you! We're super open to feedback and want to learn how you work so we can make OpenSEO better.",
  emailCard: {
    title: "Email",
    description: "Send ideas, problems, questions, or feedback directly.",
    copiedLabel: "Copied",
    copyLabel: "Copy email",
  },
  discordCard: {
    title: "Discord",
    description: "Ask for help, share ideas and learn from the community.",
    linkText: "Join the Discord",
  },
  githubCard: {
    title: "GitHub Issues",
    description: "Report bugs or request features on GitHub.",
    linkText: "Open an issue",
  },
  privacy: {
    title: "Privacy and account deletion",
    bodyBefore: "To delete your account, or for any privacy request, email ",
    bodyAfter: " from the email address on your account.",
  },
  follow: {
    title: "Follow OpenSEO",
    description: "Keep up with OpenSEO on social media.",
  },
};

const zhCn: typeof en = {
  seo: {
    title: "支持",
    description:
      "通过邮件、Discord 或 GitHub 获取 OpenSEO 的帮助、分享反馈或报告问题。",
  },
  eyebrow: "帮助与社区",
  title: "我们想听你说",
  subtitle:
    "我们想和你聊聊！我们非常欢迎反馈，想了解你的工作方式，好把 OpenSEO 做得更好。",
  emailCard: {
    title: "邮件",
    description: "直接发送想法、问题、疑问或反馈。",
    copiedLabel: "已复制",
    copyLabel: "复制邮箱地址",
  },
  discordCard: {
    title: "Discord",
    description: "向社区寻求帮助、分享想法、互相学习。",
    linkText: "加入 Discord",
  },
  githubCard: {
    title: "GitHub Issues",
    description: "在 GitHub 上报告 bug 或提出功能请求。",
    linkText: "提交 issue",
  },
  privacy: {
    title: "隐私与账号删除",
    bodyBefore: "如需删除账号或提出任何隐私请求，请用账号邮箱发邮件至 ",
    bodyAfter: "。",
  },
  follow: {
    title: "关注 OpenSEO",
    description: "在社交媒体上了解 OpenSEO 的最新动态。",
  },
};

export const supportCopy: Record<SiteLocale, typeof en> = { en, "zh-cn": zhCn };
