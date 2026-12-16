# KiyaBot Mobile — Standalone Android App

KiyaBot Mobile (`apps/mobile/`, v2.0.0) provides a complete **Standalone Mode** inspired by local-first AI apps like Atomic Chat — it works directly on Android with **no desktop PC required**.

## Key Features
- **Direct OpenAI-compatible chat client** (`src/features/standalone/openai-client.ts`) supporting AvalAI, GapGPT, Liara AI, Metis AI, ArvanCloud AI, OpenRouter, Hugging Face Router, and local `llama-server` / Ollama endpoints.
- **6 offline 3D KiyaBot orbital characters** (`assets/characters/*.webp`) bundled inside the app with unique system prompts and Persian/English personas.
- **Encrypted API keys** stored via `expo-secure-store` (`src/features/standalone/storage.ts`).
- **On-device GGUF model download manager** (`src/features/standalone/local-gguf-manager.ts`) powered by `expo-file-system`, ready to download compact Unsloth models (`Gemma 3 270M QAT`, `Qwen3 4B Instruct`, `Qwen3 4B Thinking`).

See [`apps/mobile/ANDROID_BUILD.md`](../apps/mobile/ANDROID_BUILD.md) for APK compilation instructions (EAS Build or local Gradle).
