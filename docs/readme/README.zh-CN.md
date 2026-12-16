<div align="center">

<img src="../../build/icon-production.png" alt="KiyaHub Logo" width="136" height="136" />

# KiyaHub

### 面向自主 AI 智能体的私密、本地优先指挥中心

由 **AvidKiya** 打造 · **Obsidian Orbital Glass** 视觉设计 · 无需强制云端账号，开箱即运行

<p>
  <a href="https://github.com/AvidKiya/KiyaHub/releases/latest"><img alt="Release" src="https://img.shields.io/badge/version-v0.90.2-10b981?style=flat-square&labelColor=050a09" /></a>
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS%20%7C%20Android%20%7C%20Web-2dd4bf?style=flat-square&labelColor=050a09" />
  <img alt="Local-First" src="https://img.shields.io/badge/mode-Local--First-0d9488?style=flat-square&labelColor=050a09" />
  <img alt="Languages" src="https://img.shields.io/badge/i18n-18%20Languages%20%7C%20RTL-5eead4?style=flat-square&labelColor=050a09" />
  <a href="../../LICENSE"><img alt="License" src="https://img.shields.io/badge/license-PolyForm%20Noncommercial-0b1714?style=flat-square&labelColor=050a09" /></a>
</p>

<p>
  <a href="../../README.md">فارسی</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <strong>简体中文</strong> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.ja.md">日本語</a>
</p>

</div>

---

## KiyaHub 是什么？

**KiyaHub** 是一款以 **极速 AI 指挥机器人** 理念打造的新一代多智能体工作空间。它将前沿大模型、编程代理、内置浏览器、可视化自动化流程和即时通讯桥接融为一体，覆盖桌面端、网页端和移动端。

无需在数十个标签页和终端之间来回切换，你可以在本地直接指挥一支智能体团队并行工作：读写文件、编写与验证代码、执行命令、浏览网页、运行定时任务。

---

## 核心亮点

- **一个中心，接入全部模型：** 支持 **Grok**、**Claude**、**Codex**、**OpenCode**、**Copilot**、**Cursor**、**Kimi**、**Mistral**、**Devin**、**ACP** 及自定义模型服务。
- **真正本地优先：** 默认以 **Local Standalone** 模式运行，无需外部账号服务器，无强制遥测。
- **多智能体协作频道：** 支持并行对话、线程管理、共享记忆、任务面板和实时步骤追踪。
- **可视化工作流与定时任务：** 节点式 **Workflows**、定期执行的 **Routines**、Webhook、内置浏览器与电脑操作能力。
- **Obsidian Orbital Glass 设计：** 全新 **Neon Orbital Robot** 图标、悬浮毛玻璃面板、翡翠青发光焦点，以及包含 RTL 在内的 18 种语言支持。
- **完整生态：** 桌面应用、Web 客户端、移动应用（**Expo / React Native**）、浏览器扩展、**Obsidian** 插件，以及 **Discord / Slack / Telegram / WhatsApp** 桥接。
- **隐私与自托管：** 加密凭据库（**Vault**），支持通过 **Docker** 和 `KIYAHUB_AUTH_API_URL` 连接自有服务器。

---

## 下载

前往 [Releases 页面](https://github.com/AvidKiya/KiyaHub/releases/latest) 获取最新版本：

- **Windows (64-bit):** `KiyaHub-*-x64.exe`（未签名安装包，若出现 SmartScreen 提示请选择 *More info → Run anyway*）
- **Linux (x86_64):** `KiyaHub-*-x86_64.AppImage`（下载后执行 `chmod +x` 运行）
- **Android (arm64-v8a):** `KiyaHub-Mobile-*-arm64-v8a.apk`（已在发布流程 `kiyahub-release.yml` 中配置）

---

## 快速开始

环境要求：**Bun** `1.4.2+`、**Node.js** `>= 24.0.0`。

```bash
git clone https://github.com/AvidKiya/KiyaHub.git
cd KiyaHub
bun install
bun run dev
```

---

## 许可证

本项目基于 **PolyForm Noncommercial License 1.0.0** 许可协议发布，详情请参阅 [`LICENSE`](../../LICENSE) 与 [`NOTICE`](../../NOTICE)。

<div align="center">

由 **AvidKiya** 精心打造

</div>
