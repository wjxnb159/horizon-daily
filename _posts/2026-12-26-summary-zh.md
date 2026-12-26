---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

{% raw %}
> 从 42 条内容中筛选出 6 条重要资讯。

---

**科技新闻**
1. [阿里开源 open-code-review：规则管线与 LLM 混合的 Go 代码审查工具](#item-tech-news-1) ⭐️ 7.0/10
2. [Future AGI 开源 LLM 评估与可观测平台登上 GitHub 趋势榜](#item-tech-news-2) ⭐️ 7.0/10
3. [MinerU 登 GitHub 每日趋势榜](#item-tech-news-3) ⭐️ 7.0/10
4. [Freenet 1.0：去中心化匿名网络的 Rust 重写版发布](#item-tech-news-4) ⭐️ 7.0/10
5. [朝鲜黑客利用美国 AI 工具窃取逾 1,400 人文件](#item-tech-news-5) ⭐️ 7.0/10
6. [GitHub 出现纯 Rust 重写的微信客户端 agent-wechat](#item-tech-news-6) ⭐️ 7.0/10

---

## 科技新闻

<a id="item-tech-news-1"></a>
### [阿里开源 open-code-review：规则管线与 LLM 混合的 Go 代码审查工具](https://github.com/alibaba/open-code-review) ⭐️ 7.0/10

GitHub 每日趋势榜收录了阿里巴巴的 open-code-review 仓库。该仓库是一个用 Go 编写的代码审查工具，其描述称采用“确定性管线 + LLM Agent”的混合架构，可给出精确到行级的评论，内置覆盖空指针（NPE）、线程安全、XSS 与 SQL 注入的多语言规则集，并兼容 OpenAI 与 Anthropic。趋势榜显示该仓库共有 61,608 个 star，当日新增 437 个。以上均为仓库自述与榜单元数据，条目未提供版本号、发布时间、文档、基准测试或独立评测，因此这些功能与“已在阿里规模上久经考验”的说法尚未得到验证。

github · alibaba · 12月26日 14:35

**「背景」** 所谓混合式代码审查，通常是指先用确定性静态分析规则捕获可判定的缺陷模式（如空指针、注入类问题和并发隐患），再把规则难以覆盖的上下文相关问题交给大模型代理处理，从而在可复现性与语义理解之间取折中。该仓库把这两种手段放在同一工具中，并以兼容 OpenAI 与 Anthropic 接口的方式接入模型。

**「影响」** 对打算试用的团队来说，由于当前只有仓库元数据可用，评估时应先确认许可证、规则集的维护方式与具体支持的语言范围，并明确代码是否会被发送到外部 LLM 服务端点——这直接关系到代码审查流程的数据合规与模型接入配置。

**标签**: `#code-review`, `#LLM-agents`, `#static-analysis`, `#Go`, `#open-source`

---

<a id="item-tech-news-2"></a>
### [Future AGI 开源 LLM 评估与可观测平台登上 GitHub 趋势榜](https://github.com/future-agi/future-agi) ⭐️ 7.0/10

Future AGI 的开源仓库 future-agi/future-agi 登上 GitHub 每日趋势榜，单日新增 1,180 个星标，总计 6,215 个。该项目是 Python 编写的 Apache 2.0 平台，支持自托管，面向 LLM 与 AI 智能体应用的评估、观测和改进，涵盖追踪、评估、模拟、数据集、网关和防护栏等模块。榜单条目未提供版本号、部署要求、性能基准或与现有工具的兼容性信息，因此当前只能确认其功能范围和许可方式，尚不能据此判断成熟度。

github · future-agi · 12月26日 14:35

**「背景」** LLM 和智能体应用的输出具有不确定性，团队通常需要记录运行轨迹并进行评估，才能定位失败并比较改动，这也是追踪与评估工具常见的切入点。Future AGI 官网称，团队可以使用其开源 Omega 框架或自有框架构建智能体，再对智能体进行运行、评估、观测和改进。

**「影响」** 对于有自托管需求、希望把追踪、评估、模拟和防护纳入同一套环境的 AI 工程团队，该项目可作为候选方案按 Apache 2.0 许可部署验证；但在选型前仍需补查其部署架构、集成方式和性能数据。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://futureagi.com/">Future AGI | Infrastructure to own your intelligence.</a></li>

</ul>
</details>

**标签**: `#LLM evaluation`, `#AI observability`, `#LLM agents`, `#open source`, `#MLOps`

---

<a id="item-tech-news-3"></a>
### [MinerU 登 GitHub 每日趋势榜](https://github.com/opendatalab/MinerU) ⭐️ 7.0/10

2026 年 12 月 26 日，开源 Python 项目 opendatalab/MinerU 出现在 GitHub 每日趋势榜。榜单显示，该项目总星标数为 85,932，当日新增 51 个星标。项目简介称，它可将 PDF、Office 等复杂文档转换为面向 LLM 的 Markdown/JSON，供智能体（Agentic）和 RAG 工作流使用。此次条目仅为趋势榜展示，未包含版本发布、技术变更或性能数据。

github · opendatalab · 12月26日 14:35

**「项目背景」** 据项目文档，MinerU 从 InternLM 与 OpenDataLab 发展而来，是一个开源文档解析引擎，可对扫描件和文档图片运行 OCR，并抽取文本、表格、公式和图像，输出 Markdown 或结构化 JSON，还支持按段读取长文档并引用原始页面或文本块。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/opendatalab/MinerU">GitHub - opendatalab / MinerU : Transforms complex documents like...</a></li>
<li><a href="https://opendatalab.github.io/MinerU/">MinerU - MinerU</a></li>

</ul>
</details>

**标签**: `#document parsing`, `#LLM`, `#open source`, `#Python`, `#RAG`

---

<a id="item-tech-news-4"></a>
### [Freenet 1.0：去中心化匿名网络的 Rust 重写版发布](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10

Freenet 1.0 已发布，标志着这个长期运行的分布式匿名网络完成 Rust 重写并进入 1.0 阶段。对现有用户和开发者而言，最直接的变化是核心实现转向 Rust；不过目前公开信息未列出具体功能变更、支持平台或从旧版本升级的兼容性条件，实际采用情况与网络影响仍不确定。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** 公开资料显示，旧版 Freenet（现名 Hyphanet）自 2000 年起持续开发，2008 年的 Freenet 0.7 是一次重大重写并加入 darknet 运行模式。Hyphanet 官网同时列出 Locutus 与 Freenet/Hyphanet 的关联；社区讨论称，当前 Freenet 1.0 是同一项目的 Rust 重写，而旧版长期使用 Java。

**「影响」** Freenet 项目方在发布公告中表示，网络已运行一年，这一年主要用于发现和修复缺陷、改进性能，并研究真实条件下的路由与同步行为，同时明确称 Freenet 在很多方面仍属实验性。潜在运营者若据此部署节点，应把 1.0 视为仍在演进的实验性网络，并预留处理故障和升级的时间。

**「社区讨论」** 评论中对匿名性的必要性存在分歧：有人质疑若不能提供强匿名，Freenet 相对现有互联网就缺乏独特价值；也有人强调 CGNAT 和 NAT 使公共中继成为必要，并指出内容消费者与创作者对匿名、隐私和持久假名身份的需求并不相同。一位用户报告运行 \`freenet service uninstall\` 后服务仍在运行，关闭 Mac 应用后也未停止，最终需要手动清理 root 所属文件。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://en.wikipedia.org/wiki/Hyphanet">Hyphanet - Wikipedia</a></li>
<li><a href="https://www.hyphanet.org/">Hyphanet</a></li>
<li><a href="https://freenet.org/about/news/freenet-1-0/">Freenet 1 . 0 | Freenet</a></li>

</ul>
</details>

**标签**: `#Freenet`, `#decentralized networks`, `#anonymity and privacy`, `#Rust`, `#open source`

---

<a id="item-tech-news-5"></a>
### [朝鲜黑客利用美国 AI 工具窃取逾 1,400 人文件](https://www.wsj.com/tech/cybersecurity/north-koreas-hackers-used-american-ai-to-steal-faces-files-and-crypto-64824c5b?st=6SzTEH) ⭐️ 7.0/10

据《华尔街日报》调查（经 Telegram 频道摘要转述），朝鲜黑客利用美国 AI 工具开发恶意软件，相关服务器存有从逾 1,400 名受害者处窃取的文件。该摘要称，在 10 月币安 60 亿美元失窃案之前，该团伙已入侵至少 5 名币安员工的电脑，其中包括 2 名高管，但帖文未提供独立证据，损失数字应谨慎看待。黑客的 Claude 聊天标题显示，他们试图窃取密码和键盘输入。常见手法是用虚假视频通话偷录受害者，诱导其“更新”应用以植入恶意软件、盗取加密货币，再用录像诱骗下一人。

telegram · zaihuapd · 12月26日 05:56

**「背景」** 此前，TechCrunch 在 12 月 16 日援引区块链分析公司 TRM Labs 的数据称，朝鲜黑客今年盗取约 74 亿美元加密货币，占所有加密盗窃案的 83% 以上，高于 2025 年的 63%。这为理解此次调查中朝鲜团伙的加密盗窃活动提供了规模背景。

**「影响」** 对加密交易所和托管机构而言，攻击链同时涉及员工终端入侵、虚假视频通话和应用更新诱导，防御不能只依赖封堵链上地址；FBI 在 10 月币安失窃案后已公布 628 个地址供业界封锁，但内部人员与终端安全仍是前置环节。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://techcrunch.com/2026/12/16/north-korean-hackers-stole-a-record-7-4-billion-in-cryptocurrency-in-2026/">North Korean hackers stole a record $7.4B in cryptocurrency in 2026</a></li>
<li><a href="https://www.pk-sharma.com/briefing/fbi-attributes-binance-6-billion-theft-to-north-korea-tradertraitor-laundering-addresses-published">FBI: North Korea stole $ 6 bn+ from Binance ; 628 addresses to block</a></li>

</ul>
</details>

**标签**: `#cybersecurity`, `#AI misuse`, `#North Korea`, `#cryptocurrency`, `#malware`

---

<a id="item-tech-news-6"></a>
### [GitHub 出现纯 Rust 重写的微信客户端 agent-wechat](https://github.com/thisnick/agent-wechat) ⭐️ 7.0/10

据 Telegram 频道投稿，GitHub 上出现了名为 thisnick/agent-wechat 的开源项目，宣称以纯 Rust 从零复刻微信原生协议栈，并能直接原地读写官方 Linux 版加密数据库，不依赖官方客户端、DLL Hook 或 RPA。投稿称其功能覆盖 1:1 与群组音视频通话、SILK 语音、视频号、朋友圈、收藏笔记、转账红包、公众号和小程序，且不依赖 OpenSSL、可编译到 WASM 供第三方复用，并以同一套 Rust 实现提供桌面端、CLI、HTTP/SSE/WebSocket API 和 AI Agent 插件。帖子还称作者在不到 11 个月内以几乎单人配合 AI 的方式完成了约 75 万行代码。上述功能范围、代码规模与可用性目前仅见于该投稿，未经独立验证。

telegram · zaihuapd · 12月26日 14:33

**「背景」** agent-wechat 的公开页面将其定位为让微信账号运行在服务器上的客户端与自动化平台：用户可通过桌面 UI、CLI/HTTP API 或 OpenClaw 操作，三者共享同一 Rust 后端与协议库（tool-1-2、tool-1-3）。其文档还列出 wechat-profile、wechat-calls、wechat-media、wechat-platform 等命令行工具，以及可将完整后端嵌入自有 Rust 二进制的 wechat-hub（tool-1-1）。

**「影响」** 对希望在服务端集成微信的开发者而言，该项目的卖点是不运行官方客户端即可接入账号，并可用同一后端构建桌面端或 API；但在独立审计确认协议实现、加密数据库写入的安全性和账号合规风险之前，它更适合作为研究或实验项目，而非生产环境依赖。

<details><summary>参考链接</summary>
<ul>
<li><a href="https://github.com/thisnick/agent-wechat">GitHub - thisnick / agent - wechat : Open source WeChat client ...</a></li>
<li><a href="https://thisnick.github.io/agent-wechat/">agent - wechat | agent - wechat</a></li>
<li><a href="https://gitdiagram.com/thisnick/agent-wechat">Agent - wechat architecture diagram ( thisnick / agent - wechat )</a></li>

</ul>
</details>

**标签**: `#Rust`, `#reverse engineering`, `#WeChat`, `#open source`, `#AI-assisted development`

---
{% endraw %}
