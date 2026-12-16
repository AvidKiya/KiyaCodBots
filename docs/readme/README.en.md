<div align="center">

<img src="../../build/icon-production.png" alt="KiyaHub Logo" width="136" height="136" />

# KiyaHub

### Your Private, Local-First AI Command Center for Autonomous Agents

Built by **AvidKiya** · **Obsidian Orbital Glass** Design · Runs straight on your machine with zero cloud lock-in

<p>
  <a href="https://github.com/AvidKiya/KiyaHub/releases/latest"><img alt="Release" src="https://img.shields.io/badge/version-v0.90.2-10b981?style=flat-square&labelColor=050a09" /></a>
  <img alt="Platforms" src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux%20%7C%20macOS%20%7C%20Android%20%7C%20Web-2dd4bf?style=flat-square&labelColor=050a09" />
  <img alt="Local-First" src="https://img.shields.io/badge/mode-Local--First-0d9488?style=flat-square&labelColor=050a09" />
  <img alt="Languages" src="https://img.shields.io/badge/i18n-18%20Languages%20%7C%20RTL-5eead4?style=flat-square&labelColor=050a09" />
  <a href="../../LICENSE"><img alt="License" src="https://img.shields.io/badge/license-PolyForm%20Noncommercial-0b1714?style=flat-square&labelColor=050a09" /></a>
</p>

<p>
  <a href="../../README.md">فارسی</a> ·
  <strong>English</strong> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.ja.md">日本語</a>
</p>

</div>

---

## What Is KiyaHub?

**KiyaHub** is a next-generation multi-agent workspace designed like a sharp, always-ready **AI Command Bot** — uniting frontier reasoning models, coding agents, a built-in browser, visual automations, and messaging bridges inside one sleek desktop, web, and mobile app.

Instead of juggling disconnected browser tabs and terminals, you orchestrate a team of autonomous agents directly on your own machine: reading files, writing and verifying code, running commands, browsing the web, executing scheduled routines, and staying reachable wherever you work.

> **Core philosophy:** Great AI software should feel instant, focused, unmistakable, and **entirely yours** — local-first by default, no mandatory cloud account, zero telemetry in local mode.

---

## Highlights

| Capability | Details |
| :--- | :--- |
| **One Hub, Every Model** | Seamless support for **Grok**, **Claude**, **Codex**, **OpenCode**, **Copilot**, **Cursor**, **Kimi**, **Mistral**, **Devin**, **Antigravity**, **ACP**, and custom providers. |
| **True Local-First Mode** | Launches directly into **Local Standalone** mode — no external auth server required, no tracking, and local data stays on your device. |
| **Multi-Agent Channels** | Run multiple agents in parallel across shared channels, threaded conversations, shared memory, task boards, and live step traces. |
| **Visual Workflows & Routines** | Build node-based workflows, automate recurring tasks (**Routines**), connect webhooks, and enable built-in browser & computer-use tools. |
| **Obsidian Orbital Glass UI** | Custom **Neon Orbital Robot** identity, floating translucent glass islands, emerald-cyan luminous focus accents, and native **RTL / LTR** support across 18 languages. |
| **Full Ecosystem** | Desktop app, Web client, Mobile app (**Expo / React Native**), Browser extension, **Obsidian** plugin, and **Discord / Slack / Telegram / WhatsApp** bridges. |
| **Privacy & Self-Hosting** | Encrypted **Vault** for secrets, granular approvals, and optional self-hosted sync via **Docker** and `KIYAHUB_AUTH_API_URL`. |

---

## Downloads

Get the latest desktop builds from the [Releases page](https://github.com/AvidKiya/KiyaHub/releases/latest):

| Platform | Package | Notes |
| :--- | :--- | :--- |
| **Windows (64-bit)** | `KiyaHub-*-x64.exe` | Unsigned installer — choose **More info → Run anyway** if SmartScreen prompts. |
| **Linux (x86_64)** | `KiyaHub-*-x86_64.AppImage` | Run `chmod +x` and launch directly. |
| **Android (arm64-v8a)** | `KiyaHub-Mobile-*-arm64-v8a.apk` | Configured in the release pipeline (`kiyahub-release.yml`) for direct sideloading. |
| **Web / Self-Hosted** | Source / Docker | See [`docs/self-hosting.md`](../self-hosting.md) and [`docs/docker.md`](../docker.md). |

---

## Quick Start

**Requirements:**
- **Bun** `1.4.2+`
- **Node.js** `>= 24.0.0`

```bash
git clone https://github.com/AvidKiya/KiyaHub.git
cd KiyaHub
bun install
bun run dev
```

Verify and build:

```bash
bun run check:ui
bun run check:assets
bun run i18n:check
bun run build
```

Optional self-hosted account server:

```bash
KIYAHUB_AUTH_API_URL=https://your-server.example.com
```

---

## Repository Layout

```text
KiyaHub/
├── src/                    # Electron desktop app (main, preload, backend, SolidJS renderer)
├── apps/
│   ├── web/                # Web client
│   ├── mobile/             # Mobile app (Expo / React Native)
│   ├── browser-extension/  # Browser extension
│   ├── obsidian-plugin/    # Obsidian plugin
│   ├── auth-api/           # Optional self-hosted auth & sync service
│   ├── discord-app/        # Discord bridge
│   ├── slack-app/          # Slack bridge
│   ├── telegram-app/       # Telegram bridge
│   └── status/             # Status dashboard
├── packages/
│   ├── brand/              # Emblem & Obsidian Orbital Glass design tokens
│   ├── ui/                 # Shared UI component library
│   ├── i18n/               # 18 locales including full Persian (RTL)
│   ├── contracts/          # Shared IPC & protocol contracts
│   └── ...                 # Logging, telemetry, error handling, charts, team client
├── docker/                 # Container deployment configs
└── docs/                   # Architecture & self-hosting guides
```

---

## Privacy

- **Zero mandatory sign-in:** Works offline/locally straight after installation.
- **Your machine, your data:** Conversations, agent memory, encrypted credentials, and workspaces live locally.
- **Optional remote sync:** Connect your own server anytime without giving up control.

---

## License

Licensed under the **PolyForm Noncommercial License 1.0.0**. See [`LICENSE`](../../LICENSE) and [`NOTICE`](../../NOTICE) for complete terms and notices.

<br />

<div align="center">

Crafted with precision by **AvidKiya**

</div>
