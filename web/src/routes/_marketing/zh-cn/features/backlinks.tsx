import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_marketing/zh-cn/features/backlinks")({
  beforeLoad: () => {
    throw redirect({ to: "/zh-cn/features/backlink-checker", statusCode: 301 });
  },
});
