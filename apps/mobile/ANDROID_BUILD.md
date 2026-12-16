# KiyaBot Android Standalone — راهنمای کامپایل APK

<div dir="rtl">

اپ موبایل **کیابات (KiyaBot Mobile v2.0.0)** زیرمجموعه‌ی **کیاهاب (KiyaHub)** به‌صورت **مستقل (Standalone)** طراحی شده است و دقیقاً مانند کلاینت‌های مدرن هوش مصنوعی (مثل Atomic Chat) بدون نیاز به روشن بودن کامپیوتر کار می‌کند:

- ۶ شخصیت سه‌بعدی آفلاین (کیا، نووا، سایه، آرتین، رادار، سروش)
- اتصال مستقیم به درگاه‌های ایرانی (**AvalAI**، **GapGPT**، **Liara AI**، **Metis AI**، **ArvanCloud AI**) و سرویس‌های جهانی (**OpenRouter**، **Hugging Face Router**)
- نگهداری امن کلیدهای API داخل **`expo-secure-store`**
- مدیریت دانلود مدل‌های محلی **Unsloth Dynamic GGUF** با **`expo-file-system`** (Gemma 3 270M QAT، Qwen3 4B Instruct، Qwen3 4B Thinking)
- امکان اتصال به سرور محلی `llama-server` / `Ollama` در شبکه‌ی داخلی

</div>

---

## Option A — Build APK directly via EAS Cloud / Local

Prerequisites: Node.js 24+, Bun 1.4+, Android Studio / Android SDK (for `--local`), JDK 17.

```bash
cd apps/mobile
bun install
# Cloud APK build (no local Android SDK required):
npx eas-cli build --platform android --profile apk

# Or local APK build on your machine:
npx eas-cli build --platform android --profile apk --local --output ./kiyabot-v2.0.0.apk
```

## Option B — Pure Local Gradle APK Build

```bash
cd apps/mobile
npx expo prebuild --platform android --clean
cd android
./gradlew assembleRelease
```

The signed/unsigned APK will be output at:
`apps/mobile/android/app/build/outputs/apk/release/app-release.apk`

### Optional: Native on-device GGUF inference (`llama.rn`)

To run downloaded `.gguf` files natively inside the app without a separate Termux / llama-server process, install `llama.rn` before `expo prebuild`:

```bash
cd apps/mobile
npx expo install llama.rn
npx expo prebuild --platform android --clean
```

`apps/mobile/src/features/standalone/local-gguf-manager.ts` already saves models cleanly inside `documentDirectory/kiyabot-models/*.gguf`, so `initLlama({ model: localUri })` plugs straight into the active model path.

## Notes on existing `google-services.json`

`apps/mobile/google-services.json` contains Firebase client metadata used by push notifications. Replace it with your own Firebase project file if you publish under a different Android package name than `app.kiyahub.mobile`.
