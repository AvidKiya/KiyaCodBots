<div align="center">

<img src="../../build/icon-production.png" alt="KiyaBot Logo" width="136" height="136" />

# KiyaBot

### Live 3D Multi-Agent AI Workspace — by **KiyaHub** (`KiyaHub`)

<p>
  <a href="https://kiyahub.pages.dev"><img alt="Website" src="https://img.shields.io/badge/Website-kiyahub.pages.dev-14f1c6?style=flat-square&labelColor=020608" /></a>
  <a href="https://github.com/KiyaHub/KiyaBot/releases/latest"><img alt="Release" src="https://img.shields.io/badge/Release-v0.93.0-00d4ff?style=flat-square&labelColor=020608" /></a>
  <img alt="Android" src="https://img.shields.io/badge/Android-v2.2.0-8b5cf6?style=flat-square&labelColor=020608" />
  <img alt="Relay" src="https://img.shields.io/badge/Cloudflare%20Worker-v2.0.0-f472b6?style=flat-square&labelColor=020608" />
  <a href="../../LICENSE"><img alt="License" src="https://img.shields.io/badge/License-PolyForm%20Noncommercial-0b1714?style=flat-square&labelColor=020608" /></a>
</p>

**[Live Website](https://kiyahub.pages.dev)** · **[Latest Release](https://github.com/KiyaHub/KiyaBot/releases/latest)** · **[Cloudflare Worker Relay Guide](../cloudflare-remote-server.md)** · **[In-App Custom Characters](../custom-characters.md)**

</div>

---

## Highlights

- **Live 3D Personalized Characters:** Real-time soft-body plush avatars across Desktop (`PlushBot`), Web (`kiyabot-3d.js` 60 FPS Canvas), and Android (`KiyaOrb3D`). Customize every character with **any color** (color wheel, HSL sliders, Hex, 18 curated presets), **10 silhouettes**, and **6 orbital ring styles**.
- **Self-Hosted Cloudflare Remote Relay (`apps/relay-server`):** Deploy your own ephemeral WebSocket relay on **Cloudflare Workers + Durable Objects** in 2 minutes to pair KiyaBot Desktop and Mobile worldwide with zero database storage.
- **Unsloth × Hugging Face Local Models:** Hardware-aware RAM/VRAM recommendations with one-click `ollama run`, `llama-server`, and Python Unsloth commands.
- **Iranian & Global AI Gateways:** Ready-to-use OpenAI-compatible presets for AvalAI, GapGPT, Liara AI, Metis AI, ArvanCloud AI, OpenRouter, Hugging Face Router, and local llama.cpp/Ollama.
- **Standalone Android Client (`v2.2.0`):** Prebuilt `arm64` test APK attached to releases, direct API chat with `SecureStore` encryption, custom-colored live 3D characters, GGUF downloads, and hardened Worker relay pairing.
- **Local-First & Bilingual:** Full Persian RTL and English support, storing conversations and keys locally on your device.

## Quick Start

```bash
git clone https://github.com/KiyaHub/KiyaBot.git
cd KiyaHub
bun install
bun run dev
```

Deploy your own Cloudflare Remote Relay:

```bash
npx wrangler login
npx wrangler deploy --config apps/relay-server/wrangler.jsonc
```

## Documentation

- [Cloudflare Remote Relay Server](../cloudflare-remote-server.md)
- [Customizing 3D Characters & Colors](../custom-characters.md)
- [Cloudflare Website Deployment](../website-cloudflare.md)
- [Local Models (Unsloth + Hugging Face)](../local-models-unsloth.md)
- [Iranian AI Providers](../iranian-providers.md)
- [Android Standalone Build Guide](../../apps/mobile/ANDROID_BUILD.md)

## License

[PolyForm Noncommercial 1.0.0](../../LICENSE) · [NOTICE](../../NOTICE)
