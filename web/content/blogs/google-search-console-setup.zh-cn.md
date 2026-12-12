---
title: "如何设置 Google Search Console"
description: "Google Search Console 是什么、为什么对 SEO 重要，以及如何设置并把数据接入 OpenSEO。"
author: "OpenSEO Team"
date: "2026-10-11"
---

Google Search Console 是 Google 的免费工具，展示你的网站在 Google 搜索中的表现。本指南先解释它能告诉你什么，再带你完成设置并接入 OpenSEO。

## Search Console 能告诉你什么

Search Console 显示 Google 自己记录的网站数据：

- **查询：**人们搜什么之后你的网站出现了。
- **曝光：**你的页面在结果中出现了多少次。
- **点击：**人们点进你网站的次数。
- **平均排名：**每个查询下你的大致位置。
- **收录：**Google 是否已把某个页面加入搜索结果。

SEO 工具从站外估算流量。Search Console 报告实际发生的事。[Google 的概览](https://support.google.com/webmasters/answer/9128668)覆盖每份报告。

## 为什么接入 OpenSEO

关键词研究告诉你该追什么。Search Console 告诉你有没有追到。接入后，你的 OpenSEO 控制台会显示：

- **新关键词**——你的网站刚开始出现的那些。
- **头部关键词**——给你带来最多点击的那些。
- **临界词：**你排在 5–20 位的查询，离靠前只差一个更好的页面。

你的 AI 代理可以通过 OpenSEO 读同一份数据，直接问它什么有效、下一步修什么。

接入是可选的。关键词研究和竞对研究不接入也能用。

## 第 1 步：检查你的网站是否已经设置

1. 打开 [Search Console](https://search.google.com/search-console) 并登录。
2. 打开左上角的网站菜单。Google 把每个网站叫作一个 **property**（资源）。
3. 如果你的网站已在列表里，记住登录用的是哪个 Google 账号，然后跳到第 3 步。

如果同事、代理机构或客户已经在 Search Console 里管理你的网站，请他们把你加进来：

1. 在 Search Console 里选中该网站。
2. 进入 **Settings → Users and permissions → Add user**（设置 → 用户和权限 → 添加用户）。
3. 填入你的 Google 邮箱，选择 **Full**（完全）权限。

详见 [Google 的用户与权限指南](https://support.google.com/webmasters/answer/7687615)。

## 第 2 步：添加你的网站

如果 Search Console 里还没有你的网站：

1. 打开网站菜单，点击 **Add property**（添加资源）。
2. 选择资源类型：
   - **Domain**（网域，`example.com`）覆盖整个网站，包括 `www` 和其他子域名。需要能访问域名的 DNS 设置。能用就用它。
   - **URL prefix**（网址前缀，`https://www.example.com/`）只覆盖这个地址。如果你的建站工具有 Search Console 设置项，这种往往更简单。
3. 证明你拥有这个网站：
   - **Domain：**Google 给你一条 TXT 记录。在你买域名的 DNS 设置里加上，然后点 **Verify**（验证）。DNS 变更可能需要一段时间，失败了就等一等再试。
   - **URL prefix：**从 Google 的几种方法里选一种，比如把 HTML 标签粘进你的建站工具。
4. 验证记录之后留着别删。Google 会持续检查它。

Google 的指南：[添加资源](https://support.google.com/webmasters/answer/34592)和[验证所有权](https://support.google.com/webmasters/answer/9008080)。

## 第 3 步：接入 OpenSEO

1. 在 OpenSEO 里启动接入。注册过程中、控制台的 Search Console 卡片上，或 **Project settings → Integrations** 里都能找到。
2. 用有权访问该网站的 Google 账号登录。
3. 从列表中选你的网站并保存。

## 如果你的网站没有出现

- **We couldn't find your website（找不到你的网站）：**你接入的 Google 账号没有权限。核对页面上显示的邮箱。点 **Use a different Google account**（换个 Google 账号），或先取得权限（第 1 步）再点 **Refresh**（刷新）。
- **Connection expired（连接过期）：**重新连接你的 Google 账号。
- **Couldn't load properties（无法加载资源）：**临时错误。再试一次。

## 什么时候能看到数据

新添加的网站可能要过几天才在 Search Console 里显示数据。等待期间你可以继续用 OpenSEO。
