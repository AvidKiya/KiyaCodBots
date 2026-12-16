# Iranian AI Providers & Gateways

<div dir="rtl">

کیابات (**KiyaBot by KiyaHub**) به‌صورت پیش‌فرض درگاه‌های سازگار با **OpenAI API** ویژه کاربران ایرانی (با پشتیبانی از پرداخت ریالی و مستندات فارسی) را در دسکتاپ، وب‌سایت و اپلیکیشن اندروید مستقل قرار داده است.

</div>

## Verified OpenAI-Compatible Base URLs

| Provider | Base URL | Notes |
| --- | --- | --- |
| **AvalAI (اول‌ای‌آی)** | `https://api.avalai.ir/v1` | 450+ models, Rial billing |
| **GapGPT (گپ‌جی‌پی‌تی — داخلی)** | `https://api.gapgpt.ir/v1` | Domestic Iranian endpoint, Persian docs |
| **GapGPT (CDN خارجی)** | `https://api.gapapi.com/v1` | Global CDN mirror for servers outside Iran |
| **Liara AI (لیارا)** | `https://ai.liara.ir/api/{WORKSPACE_ID}/v1` | Replace `{WORKSPACE_ID}` with your Liara workspace ID |
| **Metis AI (متیس ای‌آی)** | `https://api.metisai.ir/api/v1/wrapper/openai_chat_completion` | Outside Iran, swap host to `api.tapsage.com` |
| **ArvanCloud AI (آروان‌کلود)** | User-entered from dashboard | Docs: `https://www.arvancloud.ir/fa/products/aiaas/api/openai` |
| **OpenRouter** | `https://openrouter.ai/api/v1` | Global 300+ models + free-tier open weights |
| **Hugging Face Router** | `https://router.huggingface.co/v1` | Open models via `HF_TOKEN` |

## Setup inside KiyaBot Desktop
1. Open **Settings → Providers** (`تنظیمات ← ارائه‌دهندگان`).
2. Scroll to **ارائه‌دهندگان ایرانی هوش مصنوعی**.
3. Copy the Base URL or click **افزودن سرویس**, paste your API key, and start chatting immediately.

## Setup inside KiyaBot Mobile (Android Standalone)
1. Tap **ورود به KiyaBot مستقل** on the welcome screen.
2. Open the **سرویس‌ها** tab, select a provider preset, enter your API key (encrypted with `expo-secure-store`), and tap **ذخیره امن**.
