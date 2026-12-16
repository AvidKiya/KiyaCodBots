# Hugging Face + Unsloth Local Models Guide

<div dir="rtl">

کیابات (**KiyaBot by KiyaHub**) دارای کاتالوگ هوشمند **Unsloth Dynamic 2.0 GGUF** است که بر اساس مقدار **RAM** و **VRAM** سیستم شما، مناسب‌ترین مدل‌های محلی را پیشنهاد می‌دهد.

</div>

## Recommended Hardware Tiers

| RAM / VRAM | Model (`unsloth/*`) | Quant | Size | Best For |
| --- | --- | --- | --- | --- |
| 4 GB RAM (Android / CPU) | `unsloth/gemma-3-270m-it-qat-GGUF` | `Q4_K_M` | ~0.28 GB | Ultra-fast offline mobile chat |
| 8 GB RAM / 4 GB VRAM | `unsloth/Qwen3-4B-Instruct-2507-GGUF` | `UD-Q4_K_XL` | ~2.7 GB | Best compact Persian & coding model |
| 8 GB RAM / 4 GB VRAM | `unsloth/Qwen3-4B-Thinking-2507-GGUF` | `UD-Q4_K_XL` | ~2.8 GB | Compact step-by-step reasoning |
| 16 GB RAM / 8 GB VRAM | `unsloth/DeepSeek-R1-0528-Qwen3-8B-GGUF` | `UD-Q4_K_XL` | ~5.2 GB | Strong math, logic, and reasoning |
| 32 GB RAM / 24 GB VRAM | `unsloth/Qwen3-30B-A3B-Instruct-2507-GGUF` | `UD-Q4_K_XL` | ~18.6 GB | Fast MoE coding & multilingual Persian |
| 128 GB+ Unified | `unsloth/Qwen3-235B-A22B-Thinking-2507-GGUF` | `UD-IQ1_S` | ~59 GB | Workstation flagship reasoning |

## Quick Launch Commands

### 1. Ollama (Fastest)
```bash
ollama run hf.co/unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL
```
Then connect KiyaBot to: `http://127.0.0.1:11434/v1`

### 2. `llama-server` (`llama.cpp`)
```bash
llama-server -hf unsloth/Qwen3-4B-Instruct-2507-GGUF:UD-Q4_K_XL --host 127.0.0.1 --port 8080 -c 16384
```
Then connect KiyaBot to: `http://127.0.0.1:8080/v1`

### 3. Python + Unsloth (Inference & LoRA Fine-tuning)
```bash
pip install -U unsloth
python -c "from unsloth import FastLanguageModel; m, t = FastLanguageModel.from_pretrained('unsloth/Qwen3-4B-Instruct-2507', load_in_4bit=True)"
```

Catalog source: `packages/contracts/src/kiyahub-catalog.ts`
