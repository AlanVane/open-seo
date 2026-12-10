export const en = {
  "research.input.required": "Enter a domain or URL",
  "research.input.invalidDomain": "Enter a valid domain like example.com",
  "research.input.credentials":
    "URLs with embedded credentials are not supported",
  "research.input.subfolderPath":
    "Add a path to use Subfolder (e.g. example.com/blog)",
  "research.input.exactPageQuery":
    "Remove the query string or fragment (? or #) to look up an exact page",
} as const;

export const zhCN: Record<keyof typeof en, string> = {
  "research.input.required": "请输入域名或 URL",
  "research.input.invalidDomain": "请输入有效域名，例如 example.com",
  "research.input.credentials": "不支持包含凭据的 URL",
  "research.input.subfolderPath":
    "请添加路径以使用子目录（例如 example.com/blog）",
  "research.input.exactPageQuery":
    "请移除查询字符串或片段（? 或 #）再查询精确页面",
};
