---
title: "Docker 自托管"
description: "用 Docker Compose 和预构建镜像，在你自己的服务器或电脑上运行 OpenSEO。"
---

用 Docker Compose 在你自己的服务器或电脑上运行 OpenSEO。镜像是预构建的，OpenSEO 启动几秒后就能用。登录用邮箱加密码的账户：第一个访问者创建管理员账户，队友从邀请链接加入。

## 准备

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)（或 Docker Engine 加 Docker Compose），给 Docker 至少 4 GiB 内存
- 一个 [DataForSEO API 密钥](/docs/self-hosting#dataforseo-api-key-setup)

## 快速开始

```bash
git clone https://github.com/every-app/open-seo.git
cd open-seo
export COMPOSE_FILE=deploy/standalone/compose.yaml
cp deploy/standalone/.env.example deploy/standalone/.env
```

在 `deploy/standalone/.env` 里，把 `STORAGE_SECRET_KEY` 设成一个随机值（比如 `openssl rand -hex 32` 的输出），把 `DATAFORSEO_API_KEY` 设成你的密钥。然后启动 OpenSEO：

```bash
docker compose pull
docker compose up -d
docker compose logs -f init
```

等到出现 `OpenSEO initialized and ready.`，打开 `http://localhost:3001` 创建管理员账户。这个账户建好后注册就关闭，所以把安装放上互联网之前先建好它。

要加队友，在 Team settings 里邀请。应用会复制一个邀请链接；没有邮件发送，链接要你自己发。

## Coolify、Portainer 和 Dokploy

`deploy/standalone/compose.yaml` 不读仓库里的其他文件，所以可以直接粘贴进任何能跑 Compose 文件的平台，配上 `deploy/standalone/.env.example` 里的变量。把平台的域名指向 80 端口的 `web` 服务，并把 `BETTER_AUTH_URL` 设成那个 `https://` 地址。

## 公网 HTTPS、更新和备份

把 `BETTER_AUTH_URL` 设成你的公网 `https://` 地址，在 `127.0.0.1:3001` 前面放一个 HTTPS 反向代理。更新就是拉新镜像再重启。完整指南覆盖这两件事，还有备份、密码重置和可选功能：[GitHub 上的 Docker 自托管指南](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER.md)。

AI Visibility 用你的 `DATAFORSEO_API_KEY`，把跟踪的问题发给 DataForSEO。setup research、Prompt Research 和生成的提示词建议需要设 `OPENROUTER_API_KEY`。供应商费用直接付给供应商；应用在检查或定时开始前显示采集成本。容器在运行时，后台回答和每天、每周、每月的跟踪会自己跑。见 [AI Visibility 指南](/docs/ai-visibility)。

## 免登录运行（高级）

`AUTH_MODE=local_noauth` 让 OpenSEO 不登录就运行，只有一个管理员用户。只在网络已经控制了谁能访问应用的地方用，比如 Tailscale、内网或你自己的带认证代理。见 GitHub 上的[免登录运行](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER.md#without-sign-in-advanced)。

## 还在跑旧镜像？

旧的单容器镜像（`ghcr.io/every-app/open-seo`）继续更新，不会坏。准备好后[迁到这套部署](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER.md#move-from-the-old-docker-image)；你的项目、关键词、排名历史、审计和报告都跟着过来。旧镜像自己的说明，包括遥测设置，在[旧镜像指南](https://github.com/every-app/open-seo/blob/main/docs/SELF_HOSTING_DOCKER_LEGACY.md)里。
