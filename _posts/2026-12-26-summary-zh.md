---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

> 从 42 条内容中筛选出 6 条重要资讯。

---

**科技新闻**
1. [Anthropic 的 Claude Code Action 仓库登上 GitHub 趋势榜](#item-tech-news-1) ⭐️ 7.0/10
2. [谷歌 Gemini DemoLab 仓库提供演示构建技能](#item-tech-news-2) ⭐️ 7.0/10
3. [Freenet 1.0 发布：Rust 重写版](#item-tech-news-3) ⭐️ 7.0/10
4. [蚂蚁百灵开源 Ling-3.3-flash，支持 1M 上下文](#item-tech-news-4) ⭐️ 7.0/10
5. [中国芯片设备进口额前 11 个月达 315 亿美元创纪录](#item-tech-news-5) ⭐️ 7.0/10
6. [agent-wechat：宣称纯 Rust 复刻微信协议的开源客户端](#item-tech-news-6) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [Anthropic 的 Claude Code Action 仓库登上 GitHub 趋势榜](https://github.com/anthropics/claude-code-action) ⭐️ 7.0/10

Anthropic 的 claude-code-action 仓库登上 GitHub 每日趋势榜，该项目以 TypeScript 编写，当日新增 251 颗星，总星数达到 10,893。对希望在仓库工作流中引入 AI 编程代理的开发者而言，这一热度体现了外界对该官方集成的关注，但现有元数据未提供版本更新、功能变化或可用性细节。

github · anthropics · 12月26日 14:50

**「背景」** Claude Code Action 是面向 GitHub PR 和 issue 的通用 Action，可根据工作流上下文判断何时激活，例如响应 @claude 提及、issue 指派，或执行带有显式提示词的自动化任务。Claude GitHub App 由 Claude 的多个 GitHub 集成功能共用，包括 Claude Code GitHub Action、代码审查以及云会话中的 PR 自动修复。

**参考链接**

- [GitHub - anthropics/claude-code-action](https://github.com/anthropics/claude-code-action)
- [Claude Code GitHub Actions - Claude Code Docs](https://code.claude.com/docs/en/github-actions)

**标签**: `#AI coding agents`, `#GitHub Actions`, `#Claude Code`, `#Developer tooling`, `#TypeScript`

---

<a id="item-tech-news-2"></a>
### [谷歌 Gemini DemoLab 仓库提供演示构建技能](https://github.com/google-gemini/demolab) ⭐️ 7.0/10

谷歌 Gemini 的 google-gemini/demolab 仓库提供用于构建和复现 Gemini 模型演示的技能、提示词与脚本，主要使用 JavaScript。该仓库在 GitHub 每日趋势榜上获得 736 颗新增星标，累计 10,589 颗星标；这些数字反映的是关注度，而非已发布新模型或独立验证的性能结果。

github · google-gemini · 12月26日 14:50

**「背景」** 根据仓库介绍，“技能”（skills）是一种轻量、开放的技术，让编码代理在需要时获得可复用的工艺、设计方向和工作流指导，而不必把相关内容塞进每次提示词。该仓库汇集 Gemini 团队为设计和构建应用、网页界面及交互式演示而测试的技能。

**「影响」** 希望复用这些演示构建方法的开发者可按仓库说明通过 \`npx ctx7 skills install /google-gemini/demolab\` 交互浏览并安装技能，或使用 Antigravity 的 AGY CLI 安装；这涉及的是一条面向编码代理的集成路径，而不是 Gemini 模型本身的升级。

**参考链接**

- [GitHub - google-gemini/demolab: Skills, prompts, and scripts ...](https://t.co/w7WKVt0c5W)
- [GitHub - google - gemini / demolab : Skills, prompts, and scripts used to...](https://github.com/google-gemini/demolab)

**标签**: `#Gemini`, `#Google`, `#AI developer tooling`, `#prompts`, `#open source`

---

<a id="item-tech-news-3"></a>
### [Freenet 1.0 发布：Rust 重写版](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 项目发布了 1.0 版本，标志着这一去中心化网络项目进入正式 1.0 阶段。目前提供的源内容没有具体功能、兼容性或升级说明，因此只能确认发布这一事实。社区讨论则将新版描述为一次 Rust 重写，而非早期 Java 实现的直接延续。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** Freenet 最初由 Ian Clarke 于 1999 年发起，是早期去中心化网络实验之一。根据外部报道，原项目在 2023 年更名为 Hyphanet，而此次达到 1.0 的 Freenet 曾以 Locutus 为工作名，是用 Rust 从零重写、面向运行实时交互式 Web 应用的设计。

**「影响」** 对计划试用或需要清理安装的用户，当前系统集成方式值得留意：有评论者报告，运行 \`freenet service uninstall\` 并退出 Mac 应用后服务仍在运行，且留下了需手动删除的 root 所有符号链接。

**「社区讨论」** 评论者对匿名性的定位意见不一：有人认为若 Freenet 不提供强匿名性，它相对现有互联网就缺乏独特价值；也有人强调应区分内容消费者匿名、创作者匿名、隐私与带声誉的持久化假名身份。还有评论者指出，匿名性既可能滋生非法内容，也是真正言论自由的必要条件，两者难以分割。

**参考链接**

- [Freenet 1.0 Isn't the Freenet You Remember — And That's the ...](https://dev.to/korayyalcin/freenet-10-isnt-the-freenet-you-remember-and-thats-the-interesting-part-2nle)
- [Freenet 1.0 Released: A New Take on Decentralized Networks](https://daily.steinslab.io/en/events/2026-12-26-freenet-1-0-decentralized-network/)

**标签**: `#Freenet`, `#decentralized networks`, `#anonymity`, `#privacy`, `#open source`

---

<a id="item-tech-news-4"></a>
### [蚂蚁百灵开源 Ling-3.3-flash，支持 1M 上下文](https://www.bjnews.com.cn/detail/1798260168129048.html) ⭐️ 7.0/10

蚂蚁百灵于 12 月 26 日发布并开源 Ling-3.3-flash，该模型支持 1M Token 上下文。其每百万 Token 输入价格为 2.2 元、输出为 8.8 元，缓存命中为 0.22 元。据 Artificial Analysis 智能指数，该模型得分由上一代的 30 分升至 41 分，在全球开源模型中排第二，在开源 Flash 模型中居首。

telegram · zaihuapd · 12月26日 07:55

**「背景」** 据蚂蚁百灵公众号介绍，Ling-3.3-flash 定位为面向复杂智能体任务的多模态语言模型。Hugging Face 页面显示，它与上一代 Ling-3.2-flash 参数规模相同，支持文本、图像和视频输入，Artificial Analysis 智能指数 v5.1.1 得分由 30 升至 41。

**「影响」** 对需要长上下文处理的开发者，该模型提供了 1M Token 上下文和明确的分级价格，缓存命中价格显著低于常规输入。不过其排名依据 Artificial Analysis 智能指数，实际应用效果仍需结合具体任务验证。

**参考链接**

- [蚂 蚁 百 灵 Ling - 3 . 3 - flash 发布 并同步适配平头哥芯片](https://www.zhitongcaijing.com/content/detail/1542921.html)
- [inclusionAI/ Ling - 3 . 3 - flash · Hugging Face](https://huggingface.co/inclusionAI/Ling-3.3-flash)

**标签**: `#open-source AI`, `#LLM release`, `#model benchmarking`, `#long context`, `#AI pricing`

---

<a id="item-tech-news-5"></a>
### [中国芯片设备进口额前 11 个月达 315 亿美元创纪录](https://www.tomshardware.com/tech-industry/semiconductors/chinas-chipmaking-equipment-imports-hit-a-record-usd31-5-billion-us-suppliers-pivot-to-southeast-asia-as-tight-asml-supply-limits-lithography-buys) ⭐️ 7.0/10

据 SemiAnalysis 数据，中国 2026 年前 11 个月的半导体生产设备进口额达到创纪录的 315 亿美元。市场此前预期，中国芯片厂商会在 MATCH 法案于 2026 年底生效前加速采购光刻设备，但实际采购转向了刻蚀与沉积设备，光刻系统购买有所放缓。与此同时，随着美国供应商扩大在东南亚的生产，新加坡和马来西亚已成为中国晶圆厂设备的重要来源地。

telegram · zaihuapd · 12月26日 12:13

**「背景」** 光刻、刻蚀和沉积是晶圆制造设备的主要工艺类别：光刻负责将电路图形转移到晶圆上，刻蚀和沉积则用于后续薄膜的去除与形成。

**「影响」** 海关数据经 SemiAnalysis 汇总显示，前 11 个月晶圆厂设备进口额较 2025 年同期的 305 亿美元增长 3.3%；采购重心转向刻蚀与沉积、光刻采购放缓，意味着中国晶圆厂的扩产节奏将更多受光刻设备交付情况制约。

**参考链接**

- [China 's chipmaking equipment imports hit a record $ 31 . 5 billion ...](https://www.tomshardware.com/tech-industry/semiconductors/chinas-chipmaking-equipment-imports-hit-a-record-usd31-5-billion-us-suppliers-pivot-to-southeast-asia-as-tight-asml-supply-limits-lithography-buys)

**标签**: `#semiconductors`, `#chip manufacturing equipment`, `#supply chains`, `#China`, `#lithography`

---

<a id="item-tech-news-6"></a>
### [agent-wechat：宣称纯 Rust 复刻微信协议的开源客户端](https://github.com/thisnick/agent-wechat) ⭐️ 7.0/10

GitHub 上出现名为 agent-wechat 的开源项目，Telegram 频道 zaihuapd 称其用纯 Rust 从零复刻微信原生协议栈，且无需官方客户端、DLL Hook 或 RPA。据该帖，它支持原地读写官方 Linux 加密数据库、1:1 与群组音视频通话、SILK 语音、视频号、朋友圈、收藏笔记、转账红包、公众号和小程序，并以同一 Rust 核心提供跨平台桌面端、CLI、HTTP/SSE/WebSocket API 与 AI Agent 插件。帖子还称作者以几乎单人加 AI 的方式在不到 11 个月内写出约 75 万行代码，但上述范围与代码量均未获独立验证，该帖也未提供基准测试或安全审计结果。

telegram · zaihuapd · 12月26日 14:33

**「项目定位」** 项目文档把 Agent WeChat 描述为一个微信客户端与自动化平台：桌面端、CLI/HTTP API 和 OpenClaw 共享同一套 Rust 后端与协议库，用户可通过这些入口操作微信账号（tool-1-3）。

**「平台侧风险」** 对考虑部署或二次开发的团队，平台侧合规风险需要纳入评估：腾讯曾以数据隐私风险为由要求 GitHub 下架开源微信导出工具，并在一起案件中主张第三方项目绕过技术保护措施违反 17 U.S.C. §1201（tool-3-2、tool-3-3）。这些先例并非针对 agent-wechat，但显示此类第三方微信客户端可能面临下架或法律主张。

**参考链接**

- [Agent - wechat architecture diagram ( thisnick / agent - wechat )](https://gitdiagram.com/thisnick/agent-wechat)
- [Tencent crackdown on third-party WeChat backup tools sparks ...](https://www.scmp.com/tech/tech-trends/article/3341003/tencent-crackdown-third-party-wechat-backup-tools-sparks-privacy-debate)
- [Tencent's Legal Accusations | ellermister/wechat-clean | DeepWiki](https://deepwiki.com/ellermister/wechat-clean/3.1-tencent&#x27;s-legal-accusations)

**标签**: `#Rust`, `#reverse engineering`, `#open source`, `#messaging protocol`, `#WeChat`

---
