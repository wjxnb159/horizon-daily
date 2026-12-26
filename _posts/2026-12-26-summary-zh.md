---
layout: default
title: "Horizon Summary: 2026-12-26 (ZH)"
date: 2026-12-26
lang: zh
---

> 从 43 条内容中筛选出 4 条重要资讯。

---

**科技新闻**
1. [朝鲜黑客借美国 AI 开发恶意软件，逾 1,400 人文件被盗](#item-tech-news-1) ⭐️ 8.0/10
2. [50 余家支付机构银企直连账户遭 AI 攻击](#item-tech-news-2) ⭐️ 8.0/10
3. [Freenet 1.0 发布：Rust 重写的去中心化匿名网络](#item-tech-news-3) ⭐️ 7.0/10
4. [GitHub 项目 agent-wechat 称用 Rust 复刻微信原生协议](#item-tech-news-4) ⭐️ 7.0/10

---

## 科技新闻

### [朝鲜黑客借美国 AI 开发恶意软件，逾 1,400 人文件被盗](https://www.wsj.com/tech/cybersecurity/north-koreas-hackers-used-american-ai-to-steal-faces-files-and-crypto-64824c5b?st=6SzTEH) ⭐️ 8.0/10
{: #item-tech-news-1}

《华尔街日报》调查称，朝鲜黑客利用美国 AI 工具开发恶意软件，相关服务器存有从 1,400 多名受害者处窃取的文件；该团伙还入侵了至少 5 名币安员工的电脑，其中 2 名是高管。报道还称，这起活动发生在今年 10 月币安 60 亿美元失窃案之前，黑客的 Claude 聊天标题显示他们试图窃取密码和键盘输入。常见手法是冒充联系人发起虚假视频通话，偷录受害者后诱导其“更新”应用并植入恶意软件，再盗取加密货币并用录像诱骗下一人。上述 60 亿美元失窃说法尚未在现有报道中得到独立核实。

telegram · zaihuapd · 12月26日 05:56

**「背景」** 美国联邦调查局表示，相关朝鲜黑客行动在 18 个月内窃取了超过 4 亿美元的加密货币，这一数字与报道提到的 60 亿美元不同。币安称已在相关入侵发生时予以处置，并称未发现财务损失或机构客户资产暴露。

**「影响」** 对币安员工及加密货币用户而言，报道所述攻击链要求对冒充熟人的视频通话请求和随后的应用更新提示进行独立渠道核实；一旦设备被植入恶意软件，密码、键盘输入和钱包数据可能被窃取，受害者录像还可能被用来欺骗其联系人。

**参考链接**

- [North Korea’s Hackers Used American AI to Steal Faces, Files ...](https://www.wsj.com/tech/cybersecurity/north-koreas-hackers-used-american-ai-to-steal-faces-files-and-crypto-64824c5b)
- [North Korean Hackers Breached Binance Staff Computers, WSJ ...](https://insight.tmcnet.com/insight/north-korean-hackers-breached-binance-staff-computers-wsj-says-37bfd7)

**标签**: `#cybersecurity`, `#AI misuse`, `#nation-state hacking`, `#cryptocurrency theft`, `#malware`

---

### [50 余家支付机构银企直连账户遭 AI 攻击](https://finance.caixin.com/2026-12-26/102519369.html) ⭐️ 8.0/10
{: #item-tech-news-2}

财新 12 月 26 日报道，50 多家中国内地第三方支付机构的银企直连业务端口结算账户遭黑客借助 AI 工具入侵，个别企业账户被盗划数百万元，最近一波攻击发生在 12 月 24 日夜间。财新引述支付行业人士称，黑客利用漏洞进入企业侧 ERP、OA 系统，修改系统代码后向银行下发划款指令；两名人士证实，一家出现资金损失的企业所用银企直连接口由上海某第三方支付机构的代理商（即第四方机构）提供。报道称，这是 2026 年 9 月末以来全球金融机构密集遭 AI 攻击潮中的首个中国内地案例，但未披露所用 AI 工具、攻击者身份及总损失金额。

telegram · zaihuapd · 12月26日 15:08

**「背景」** 银企直连通常将企业 ERP、OA 等业务系统与银行账户系统对接，使付款等指令可由企业内部系统直接发往银行。该机制意味着企业侧系统一旦被入侵，攻击者就可能通过篡改代码或指令直接影响银行端资金划转，这也解释了此次攻击路径的关键之处。

**「影响与应对」** 对使用银企直连的企业而言，风险不只在支付机构端口，也在于自身 ERP、OA 系统代码和付款指令的完整性；报道中的损失案例还涉及第四方代理商提供的接口，相关企业和支付机构需要核查接口链路、权限变更和异常划款指令。

**标签**: `#cybersecurity`, `#AI security`, `#fintech`, `#payments`, `#incident response`

---

### [Freenet 1.0 发布：Rust 重写的去中心化匿名网络](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10
{: #item-tech-news-3}

Freenet 项目发布了 1.0 版本，这是去中心化、强调匿名的 Freenet 网络的首个完整版本，也是以 Rust 重写的 Hyphanet 后继实现。它延续了早期 Freenet（后更名为 Hyphanet）的路线，但实现语言和项目名称均已变化。

hackernews · theanonymousone · 12月25日 18:01 · [社区讨论](https://news.ycombinator.com/item?id=51052051)

**「背景」** 维基百科资料显示，Ian Clarke 是 Hyphanet 的原设计者和主要开发者；社区评论称，这个早期 Freenet 项目后来更名为 Hyphanet，而 Freenet 1.0 则是功能相近的 Rust 重写版。两者本质上实现同一目标，但旧版使用 Java。

**「影响」** 项目方称，Freenet 1.0 是去中心化的万维网替代方案，允许开发者在没有服务器、且应用创建者也不对用户拥有天然控制权的情况下构建实时应用。对希望探索无服务器实时应用的开发者而言，这提供了一个候选平台；但该能力目前属于项目方声明，而非独立测评结果。

**「社区讨论」** 评论者就强匿名是否构成 Freenet 的核心价值存在分歧：有人认为若缺乏强匿名，它相对现有互联网几乎没有独特优势，也有人指出应区分内容消费者匿名、内容创作者匿名、隐私和带声誉的持久假名身份。另有早期用户报告，运行卸载命令并关闭 Mac 应用后服务仍在运行，最终需手动移除 root 所有的符号链接，并称这种体验过于侵入。

**参考链接**

- [Ian Clarke (computer scientist) - Wikipedia](https://en.wikipedia.org/wiki/Ian_Clarke_%28computer_scientist%29)
- [Freenet 1 . 0 | Freenet](https://freenet.org/about/news/freenet-1-0/)

**标签**: `#freenet`, `#anonymity`, `#privacy`, `#decentralized networks`, `#rust`

---

### [GitHub 项目 agent-wechat 称用 Rust 复刻微信原生协议](https://github.com/thisnick/agent-wechat) ⭐️ 7.0/10
{: #item-tech-news-4}

GitHub 上出现了一个名为 agent-wechat（thisnick/agent-wechat）的项目，Telegram 频道 zaihuapd 的帖子称它以纯 Rust 从零实现微信原生协议栈，不依赖官方客户端、DLL Hook 或 RPA，并能原地读写官方 Linux 加密数据库。该帖称其覆盖 1:1 与群组音视频通话、SILK 语音、视频号、朋友圈、收藏笔记、转账红包、公众号和小程序，以同一套 Rust 代码提供原生桌面端、CLI、HTTP/SSE/WebSocket API 和 AI Agent 插件，还声称无 OpenSSL 依赖、可编译到 WASM，并在不到 11 个月内由近乎单人的作者借助 AI 写出约 75 万行代码。这些功能和数字均来自单条二手社交帖子，未见提交历史、基准测试、许可证或独立验证，帖中也没有回应第三方微信协议客户端的合规性和服务条款问题。

telegram · zaihuapd · 12月26日 14:33

**「背景」** 第三方微信客户端若要摆脱官方界面，通常需要直接处理微信网络协议或本地数据库；agent-wechat 的 GitHub 页面自述其不启动官方应用，不做 GUI 点击、无障碍抓取、VNC 容器，也不用会在客户端更新时失效的 Windows DLL 或内存 Hook，而是用 Rust 直接与微信通信并提供 API 与 CLI 访问账号（tool-2-1）。不过，仓库内 wechat-protocol crate 的说明称这部分 Rust 协议代码使用 OpenSSL 原语，不执行 Node 或加载官方微信可执行文件/库，并提示异步调用方需使用阻塞工作线程（tool-2-3）；这与来源帖“无 OpenSSL”的说法存在差异，具体依赖边界需查看代码确认。

**「影响」** 若帖中所述范围可用，开发者可通过统一的 HTTP/SSE/WebSocket API、CLI 或 AI Agent 插件把微信账号能力接入自动化流程，而无需运行官方客户端或做界面自动化；但来源未提供接口文档、许可证或合规说明，采用前需核验项目成熟度、第三方协议客户端的服务条款风险及账号数据安全。

**参考链接**

- [GitHub - thisnick/agent-wechat: Open source WeChat client ...](https://github.com/thisnick/agent-wechat)
- [agent-wechat/packages/native-client-rust/crates ... - GitHub](https://github.com/thisnick/agent-wechat/tree/main/packages/native-client-rust/crates/wechat-protocol)

**标签**: `#rust`, `#reverse-engineering`, `#open-source`, `#ai-assisted-development`, `#messaging-protocols`

---
