---
layout: default
title: "Horizon Summary: 2026-12-26 (EN)"
date: 2026-12-26
lang: en
---

> From 43 items, 4 important content pieces were selected

---

**Technology News**
1. [WSJ: North Korean Hackers Used U.S. AI Tools Against 1,400+ Victims](#item-tech-news-1) ⭐️ 8.0/10
2. [AI-Assisted Attackers Breach Settlement Accounts at 50+ Chinese Payment Institutions](#item-tech-news-2) ⭐️ 8.0/10
3. [Freenet 1.0 released as Rust-based successor to Hyphanet](#item-tech-news-3) ⭐️ 7.0/10
4. [GitHub Project Claims Pure-Rust WeChat Protocol Client With CLI and API](#item-tech-news-4) ⭐️ 7.0/10

---

## Technology News

### [WSJ: North Korean Hackers Used U.S. AI Tools Against 1,400+ Victims](https://www.wsj.com/tech/cybersecurity/north-koreas-hackers-used-american-ai-to-steal-faces-files-and-crypto-64824c5b?st=6SzTEH) ⭐️ 8.0/10
{: #item-tech-news-1}

A Wall Street Journal investigation reports that North Korean hackers used U.S. AI tools to build malware and steal files from more than 1,400 victims, including at least five Binance employees, two of them executives. The report says the operatives' Claude chat titles show attempts to harvest passwords and keystrokes, and that they used fake video calls and bogus app-update prompts to plant malware and reuse recorded video against later targets. It also links the group to a $6 billion Binance theft in October, a figure the supplied material does not independently verify.

telegram · zaihuapd · Dec 26, 05:56

**「Background」** The WSJ report places the Binance intrusions within a wider North Korean cryptocurrency-theft campaign: the FBI has attributed more than $400 million in theft over an 18-month period to such activity, according to TMCnet's summary. Binance said it addressed the employee intrusions when they occurred and found no evidence of financial losses or exposure of institutional client assets.

**「Impact」** The reported reliance on Claude chats to plan credential theft makes AI-provider abuse monitoring and threat reporting a concrete control point for defenders: Anthropic's September 2026 report documents evolving malicious Claude use, and its August 2025 report already described a North Korean fraudulent employment scheme. Defenders should also treat unsolicited video calls that end in an app-update prompt as a malware vector, since the reported scheme relied on impersonation rather than a software exploit.

**References**

- [North Korea’s Hackers Used American AI to Steal Faces, Files ...](https://www.wsj.com/tech/cybersecurity/north-koreas-hackers-used-american-ai-to-steal-faces-files-and-crypto-64824c5b)
- [North Korean Hackers Breached Binance Staff Computers, WSJ ...](https://insight.tmcnet.com/insight/north-korean-hackers-breached-binance-staff-computers-wsj-says-37bfd7)
- [Countering misuse of AI: September 2026 / Anthropic](https://www.anthropic.com/threat-intelligence-report-september-2026)
- [Detecting and countering misuse of AI: September 2026](https://www-cdn.anthropic.com/e50be2e51e7695dc4b1366a37a245a597377d3b5/Anthropic-Detecting-and-countering-091026.pdf)
- [Detecting and countering misuse of AI: August 2025 \ Anthropic](https://www.anthropic.com/news/detecting-countering-misuse-aug-2025)

**Tags**: `#cybersecurity`, `#AI misuse`, `#nation-state hacking`, `#cryptocurrency theft`, `#malware`

---

### [AI-Assisted Attackers Breach Settlement Accounts at 50+ Chinese Payment Institutions](https://finance.caixin.com/2026-12-26/102519369.html) ⭐️ 8.0/10
{: #item-tech-news-2}

Caixin, citing multiple payment-industry sources, reported on December 26 that attackers using AI tools breached bank-enterprise direct-connection settlement accounts at more than 50 third-party payment institutions in mainland China, with millions of yuan stolen from individual corporate accounts and the latest wave occurring on the night of December 24. The reported attack path ran through enterprise systems: attackers exploited vulnerabilities to enter companies' ERP and OA systems, modified code, and then sent payment instructions to banks. One company that lost funds used an interface provided by an agent, or fourth-party provider, of a Shanghai third-party payment institution, according to two people cited by Caixin. Caixin described the incident as the first mainland China case in a wave of AI-assisted attacks on global financial systems since late September 2026.

telegram · zaihuapd · Dec 26, 15:08

**「Why the setup matters」** Bank-enterprise direct connection \(银企直连\) is an integration that lets a company's ERP or OA system send payment instructions directly to its bank instead of relying on manual online-banking entry. In that setup, enterprise-side software and its access to the bank interface become a control point for moving funds. Caixin places this incident within a global wave of AI-assisted attacks on financial systems that it dates to late September 2026.

**「What to watch」** For companies using these connections, the reported path means that controls over ERP and OA code changes, integration credentials, and payment-instruction limits are part of payment security, not just IT security. The involvement of a fourth-party provider also means the chain of providers able to send instructions on a company's behalf may be part of the exposure.

**Tags**: `#cybersecurity`, `#AI security`, `#fintech`, `#payments`, `#incident response`

---

### [Freenet 1.0 released as Rust-based successor to Hyphanet](https://freenet.org/about/news/freenet-1-0/) ⭐️ 7.0/10
{: #item-tech-news-3}

Freenet 1.0 has been released as the first full version of the Rust-based successor to Hyphanet, the renamed original Freenet project associated with Ian Clarke. The release targets a decentralized, anonymity-focused network and is relevant to users and developers seeking privacy-oriented alternatives to conventional web infrastructure. The supplied material does not include release notes, platform requirements, or independent measurements, so the actual capabilities and adoption of 1.0 are not established here.

hackernews · theanonymousone · Dec 25, 18:01 · [Discussion](https://news.ycombinator.com/item?id=51052051)

**「Background」** The predecessor project, Hyphanet, counts Ian Clarke as its original designer and lead developer. It pools members' bandwidth and disk space so users can publish and retrieve content, and its scalability approach draws on the small-world network property discussed in a DEF CON 13 talk by Clarke and Swedish mathematician Oskar Sandberg.

**「Impact」** The project's announcement describes Freenet 1.0 as a decentralized replacement for the World Wide Web that lets developers build real-time applications without servers and without giving anyone, including the application's creator, inherent control over users. For developers, the claimed consequence is a serverless application model with no party holding inherent control over users; the supplied material offers no independent verification or deployment data.

**「Community discussion」** Commenters debated whether Freenet's anonymity is strong enough to give it a distinctive advantage over the existing internet, with one arguing that strong anonymity necessarily enables both harmful content and free speech; others distinguished anonymity for content consumers from anonymity for creators and from persistent pseudonymous identities. A user reported that \`freenet service uninstall\` did not stop the service, that closing the macOS app left it running, and that root-owned symlinks required manual removal, calling the software too intrusive.

**References**

- [Hyphanet - Wikipedia](https://en.wikipedia.org/wiki/Hyphanet)
- [Ian Clarke (computer scientist) - Wikipedia](https://en.wikipedia.org/wiki/Ian_Clarke_%28computer_scientist%29)
- [Hyphanet — Википедия](https://ru.wikipedia.org/wiki/Hyphanet)
- [Freenet 1 . 0 | Freenet](https://freenet.org/about/news/freenet-1-0/)

**Tags**: `#freenet`, `#anonymity`, `#privacy`, `#decentralized networks`, `#rust`

---

### [GitHub Project Claims Pure-Rust WeChat Protocol Client With CLI and API](https://github.com/thisnick/agent-wechat) ⭐️ 7.0/10
{: #item-tech-news-4}

A Telegram post reports that the GitHub project thisnick/agent-wechat is an open-source, fully independent WeChat client that reimplements the native protocol in pure Rust, without the official client, DLL hooks, or RPA. The post says it covers 1:1 and group audio/video calls, SILK voice, Channels, Moments, notes, transfers and red packets, official accounts, mini programs, and in-place read/write of the official Linux encrypted database, while exposing a desktop app, CLI, HTTP/SSE/WebSocket API, AI-agent plugin, and a WASM build. It also claims the project reached roughly 750,000 lines in under 11 months, largely through solo AI-assisted development. Those claims are unverified secondhand social content; the supplied material provides no commit history, benchmarks, license, or independent corroboration.

telegram · zaihuapd · Dec 26, 14:33

**「Background」** The repository positions agent-wechat as an alternative to GUI clicking, accessibility scraping, VNC containers, and Windows DLL/memory hooks, saying it talks to WeChat directly in Rust and offers API and CLI access. A code-search snippet for its wechat-protocol crate says the Rust protocol code uses OpenSSL primitives, which conflicts with the Telegram post's “no OpenSSL” claim.

**「Impact」** If the feature set holds, its CLI, API, and WASM-reusable Rust core would give developers a way to build WeChat integrations without the official client or DLL hooks, but teams should treat it as experimental until protocol reliability, security, licensing, and WeChat terms are independently reviewed.

**References**

- [GitHub - thisnick/agent-wechat: Open source WeChat client ...](https://github.com/thisnick/agent-wechat)
- [agent-wechat/packages/native-client-rust/crates ... - GitHub](https://github.com/thisnick/agent-wechat/tree/main/packages/native-client-rust/crates/wechat-protocol)

**Tags**: `#rust`, `#reverse-engineering`, `#open-source`, `#ai-assisted-development`, `#messaging-protocols`

---
