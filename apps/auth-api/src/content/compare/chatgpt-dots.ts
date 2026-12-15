import { KIYAHUB_LINKS } from "../../lib/landing-links";
import { type Comparison, KIYAHUB_LANGUAGE_COUNT, KIYAHUB_TEXT } from "./comparison";

const OPENAI_HELP = "https://help.openai.com/en/articles";

export const CHATGPT_DOTS_COMPARISON: Comparison = {
  rival: { name: "ChatGPT dots", mark: "chatgpt-dots" },
  answer:
    "Choose KiyaHub if you want a team of agents on your own computer that use the providers you choose. Choose ChatGPT dots if your ChatGPT account or workspace is eligible and you want an agent that keeps working in OpenAI's cloud.",
  chooseKiyaHub: [
    "You live in the European Economic Area, Switzerland or the UK, where ChatGPT Pro does not include dots.",
    "You want ChatGPT, Claude, Gemini, Grok, Cursor, Cline, Muse Code and Pi agents in one team, or your own model.",
    "Your files and chats must stay on your own computer, not in OpenAI's cloud.",
    "You want to use the app for free for noncommercial work and read its source code.",
  ],
  rivalPlans:
    "OpenAI uses GPT-6 Astra and GPT-6.1 Terra for dots. Dots are available on Pro, selected Plus accounts, Business Standard and Premium, and eligible Enterprise, Edu and Healthcare workspaces. Plan, region and workspace rules apply.",
  chooseRival: [
    "Your ChatGPT account or workspace is eligible for dots.",
    "You want an agent that works around the clock in the cloud, with no computer of yours to keep on.",
    "You want to talk to your agent in Slack, Microsoft Teams or the ChatGPT apps.",
  ],
  rows: [
    {
      icon: "cpu",
      topic: "Models and plans",
      kiyahub: KIYAHUB_TEXT.models,
      rival: "Dots can use GPT-6 Astra or GPT-6.1 Terra for different parts of the work. OpenAI chooses the model.",
      better: "kiyahub",
    },
    {
      icon: "laptop",
      topic: "Where agents work",
      kiyahub: "On the computer that runs KiyaHub.",
      rival:
        "On a cloud computer that OpenAI runs for each dot, with Linux and Chrome. If you allow it in the ChatGPT desktop app, a dot can also use your computer.",
      better: "kiyahub",
    },
    {
      icon: "cloud",
      topic: "When your computer is off",
      kiyahub: KIYAHUB_TEXT.offline,
      rival:
        "A dot keeps working on its cloud computer while you are away, and runs reminders and recurring tasks on a schedule.",
    },
    {
      icon: "phone",
      topic: "Remote access",
      kiyahub: KIYAHUB_TEXT.remote,
      rival:
        "Use dots in the ChatGPT mobile or desktop app, on the web from a computer, or through supported Slack and Microsoft Teams connections.",
    },
    {
      icon: "refresh",
      topic: "Backup models",
      kiyahub: KIYAHUB_TEXT.backupModels,
      rival:
        "OpenAI can use different models for different tasks. It does not offer a model picker for dots or document a fallback across providers.",
      better: "kiyahub",
    },
    {
      icon: "key",
      topic: "Logins and payments",
      kiyahub: KIYAHUB_TEXT.logins,
      rival:
        "For supported sign-ins, you type your password in a secure form that the model does not see, or you take over the browser. A dot can buy with a card that you saved on a store's website, after you approve the purchase.",
    },
    {
      icon: "mic",
      topic: "Voice",
      kiyahub: KIYAHUB_TEXT.voice,
      rival:
        "You can call your dot in ChatGPT on the web, phone and computer, and talk with it. OpenAI does not say where dots process speech.",
    },
    {
      icon: "contact",
      topic: "Chat apps",
      kiyahub: KIYAHUB_TEXT.chatApps,
      rival:
        "Slack and Microsoft Teams. Texting is in limited beta for ChatGPT Pro users in the US, Canada and Mexico.",
    },
    {
      icon: "users",
      topic: "Teams",
      kiyahub: KIYAHUB_TEXT.teams,
      rival:
        "One dot for each person today; OpenAI plans teams of dots later. A dot works on several projects at once, can give work to other agents, and can join Slack and Teams channels.",
      better: "kiyahub",
    },
    {
      icon: "lock",
      topic: "Your data",
      kiyahub: KIYAHUB_TEXT.privacy,
      rival:
        "OpenAI keeps what a dot learns for as long as you keep the dot, and you cannot see or delete a single memory. On personal plans, the model training setting also covers the dot's work.",
      better: "kiyahub",
    },
    {
      icon: "tag",
      topic: "Price and account",
      kiyahub:
        "Free for noncommercial use; commercial use needs a license. Your agents use the plans you already pay for.",
      rival:
        "Pro starts at $100 a month. Eligible Plus and Business accounts also have access. Enterprise billing for enabled dots starts on January 14, 2027.",
      better: "kiyahub",
    },
    {
      icon: "globe",
      topic: "Where you can use it",
      kiyahub: KIYAHUB_TEXT.regions,
      rival:
        "Pro and selected Plus users must be 18 or older and outside the EEA, Switzerland and the UK. Business and eligible Enterprise, Edu and Healthcare workspaces have their own access rules.",
      better: "kiyahub",
    },
    {
      icon: "devices",
      topic: "Apps",
      kiyahub: KIYAHUB_TEXT.apps,
      rival:
        "Create a dot in the latest ChatGPT app for iOS or Android, the desktop app for macOS or Windows, or on the web from a computer. Mobile web does not support dots.",
    },
    {
      icon: "code",
      topic: "Source code",
      kiyahub: "On GitHub, under the PolyForm Noncommercial License 1.0.0.",
      rival:
        "A closed service that runs only in OpenAI's cloud. The auto-review rules that check a dot's actions are in the open-source Codex repository.",
      better: "kiyahub",
    },
  ],
  intro:
    "OpenAI launched dots in ChatGPT on 29 September 2026. A dot has a cloud computer and learns from your feedback. It can use different OpenAI models for different parts of the work. KiyaHub runs multiple agents on the computer or server you choose, with models from the providers you connect.",
  sections: [
    {
      title: "Models and the plans you pay for",
      kiyahub: KIYAHUB_TEXT.plansSection,
      rival:
        "A dot can use GPT-6 Astra and GPT-6.1 Terra. OpenAI chooses which model to use for parts of a task. The included use depends on your ChatGPT plan. Work a dot delegates to Codex or ChatGPT Work is subject to the rules for those services.",
      better: "kiyahub",
    },
    {
      title: "Where the work happens",
      kiyahub: KIYAHUB_TEXT.workSection,
      rival:
        "Each dot has its own cloud computer at OpenAI, with Linux and Chrome, where it browses, makes files and runs tools. It keeps working there while you are away, and it runs reminders and recurring tasks on a schedule. Access to your own computer is off at the start: you allow it, and revoke it, in the ChatGPT desktop app. A dot can then also use your local browser when its cloud browser is blocked.",
      better: "kiyahub",
    },
    {
      title: "Where you can use it",
      kiyahub: `KiyaHub has no region lock: download it and run it in any country. The interface is in ${KIYAHUB_LANGUAGE_COUNT} languages. ${KIYAHUB_TEXT.hostingRegions} Each AI provider decides where its own plan works, so check that your provider is available in your country.`,
      rival:
        "OpenAI excludes the EEA, Switzerland and the UK for Pro and selected Plus accounts. Business Standard and Premium are available in supported regions if the workspace is eligible. Enterprise, Edu and Healthcare have separate eligibility rules, including workspace controls and residency restrictions.",
      better: "kiyahub",
    },
    {
      title: "Phones and remote access",
      kiyahub: KIYAHUB_TEXT.phonesSection,
      rival:
        "Create and use a dot in the latest ChatGPT app for iPhone or Android, the desktop app, or on desktop web. You can talk to it by voice or connect Slack and Microsoft Teams. Mobile web does not support dots.",
    },
    {
      title: "How agents work as a team",
      kiyahub: KIYAHUB_TEXT.teamSection,
      rival:
        "Today, each person starts with one primary dot, and OpenAI plans teams of dots that work together later. One dot works on several projects at the same time, and it can give work to other agents; its rules then apply to that work too. You can bring a dot into Slack and Microsoft Teams channels. Companies can preview specialist dots, each with its own identity.",
      better: "kiyahub",
    },
    {
      title: "Data and privacy",
      kiyahub: KIYAHUB_TEXT.privacySection,
      rival:
        "A dot keeps what it learns from chats and connected apps for as long as you keep the dot. You cannot see, change or delete a single memory: only a reset of the dot deletes them, and the files and chats that it made stay. A dot shares memory with ChatGPT. On Business, Enterprise and Edu plans, OpenAI does not train on your data by default; on personal plans, the training setting also covers what a dot does. People at OpenAI can review content even with training off.",
      better: "kiyahub",
    },
  ],
  faq: [
    {
      question: "Is KiyaHub an alternative to ChatGPT dots?",
      answer:
        "Yes, if you want your agents on your own computer. Both give you agents that keep working on your goals, and both work with your ChatGPT plan. KiyaHub runs a team of agents on your computer, with Codex and the other providers you choose. A dot is one OpenAI agent on a cloud computer at OpenAI.",
    },
    {
      question: "Can I use ChatGPT dots in the EU or the UK?",
      answer:
        "Dots are unavailable in the EU and UK on Pro and selected Plus accounts. Business Standard and Premium follow supported ChatGPT regions and workspace eligibility. Check the rules for your specific plan.",
    },
    {
      question: "Can I use my ChatGPT plan with KiyaHub?",
      answer:
        "Yes. KiyaHub runs Codex with your own ChatGPT plan, so the ChatGPT plan that you pay for works in KiyaHub too. Next to it, Claude Code uses your Claude plan, Gemini a Google AI Pro or Ultra plan, Grok CLI your Grok account or an xAI API key, Cursor CLI your Cursor plan, Cline your Cline account, and Muse Code your Meta account. When a plan reaches its limit, an agent can move to a backup model on another provider. Provider usage, optional KiyaHub services and commercial licensing have separate costs.",
    },
    {
      question: "How much does ChatGPT dots cost?",
      answer:
        "One personal dot is included for eligible ChatGPT plans. Pro starts at $100 a month. Selected Plus accounts have limited access, and Business access depends on the seat and workspace. Enterprise billing for enabled dots starts on January 14, 2027. Delegated Codex and ChatGPT Work tasks can be billed separately.",
    },
    {
      question: "Does a dot run on my computer?",
      answer:
        "No. Each dot works on its own cloud computer at OpenAI. Access to your computer is off at the start; you can allow it in the ChatGPT desktop app, and revoke it there. KiyaHub agents work on your computer, or on a hosted KiyaHub server that you choose.",
    },
    {
      question: "Do agents keep working when my laptop is closed?",
      answer:
        "Yes, with both. A dot works on OpenAI's cloud computer, so no computer of yours must stay on. KiyaHub agents work on the computer or server that runs KiyaHub: keep that computer on, or use a hosted KiyaHub server, and connect from your laptop or phone.",
    },
    {
      question: "Is ChatGPT dots open source?",
      answer:
        "No. Dots are a closed service that runs only in OpenAI's cloud. The auto-review rules that check a dot's actions are in the open-source Codex repository. KiyaHub's source code is on GitHub under the PolyForm Noncommercial License 1.0.0.",
    },
  ],
  sources: [
    { label: "KiyaHub hosted servers", url: KIYAHUB_LINKS.hostedServers },
    { label: "Introducing dots", url: "https://openai.com/index/introducing-dots/" },
    {
      label: "Safety, security and privacy in dots",
      url: "https://openai.com/index/how-we-build-safety-security-and-privacy-into-dots/",
    },
    { label: "Dots in ChatGPT", url: "https://chatgpt.com/features/dots/" },
    { label: "Getting started with your dot", url: `${OPENAI_HELP}/20001530-getting-started-with-your-dot` },
    {
      label: "Dots privacy, security and safety FAQ",
      url: `${OPENAI_HELP}/20001529-dots-privacy-security-and-safety-faqs`,
    },
    { label: "ChatGPT release notes", url: `${OPENAI_HELP}/6825453-chatgpt-release-notes` },
    { label: "ChatGPT Pro tiers", url: `${OPENAI_HELP}/9793128-about-chatgpt-pro-tiers` },
    { label: "ChatGPT Business", url: `${OPENAI_HELP}/8792828-chatgpt-business-overview` },
    { label: "ChatGPT supported countries", url: `${OPENAI_HELP}/7947663-chatgpt-supported-countries` },
    { label: "DevDay 2026 recap", url: "https://openai.com/index/devday-2026-recap/" },
    { label: "Codex auto-review", url: "https://learn.chatgpt.com/docs/sandboxing/auto-review" },
    { label: "KiyaHub privacy notes", url: KIYAHUB_LINKS.privacy },
    { label: "KiyaHub source code", url: KIYAHUB_LINKS.repository },
  ],
  checkedAt: "2026-11-29",
};
