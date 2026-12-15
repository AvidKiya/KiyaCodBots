import type { FooterColumnId, FooterTextId } from "./site-text";

export const EXTERNAL_LINK_REL = "noopener noreferrer";

export const KIYAHUB_DOWNLOAD_LINKS = {
  macos: "/download/macos/latest",
  windows: "/download/windows/latest",
  linux: "/download/linux/latest",
} as const;

export const KIYAHUB_ALTERNATE_DOWNLOAD_LINKS = {
  macos: "/download/macos/latest?arch=x64",
  linux: "/download/linux/latest?arch=arm64",
} as const;

export const KIYAHUB_ANDROID_APK_LINK = "/download/android/latest";

export const KIYAHUB_DOWNLOAD_PAGE_LINKS = {
  hub: "/download",
  macos: "/download/macos",
  windows: "/download/windows",
  linux: "/download/linux",
  ios: "/download/ios",
  android: "/download/android",
} as const;

export const KIYAHUB_LINKS = {
  contact: "/contact",
  x: "https://x.com/KiyaHub_",
  threads: "https://www.threads.com/@kiyahub.app",
  linkedin: "https://www.linkedin.com/company/kiyahub-si/",
  reddit: "https://www.reddit.com/r/KiyaHub_/",
  instagram: "https://www.instagram.com/kiyahub.app/",
  tiktok: "https://www.tiktok.com/@kiyahub.app",
  facebook: "https://www.facebook.com/profile.php?id=61595425259628",
  discord: "https://discord.kiyahub.app",
  download: "#download",
  news: "/news",
  guides: "/guides",
  hostedServers: "https://kiyahub.app/guides/kiyahub-hosted-servers",
  marketplace: "/marketplace",
  changelog: "/changelog",
  releases: "https://github.com/AvidKiya/KiyaHub/releases",
  repository: "https://github.com/AvidKiya/KiyaHub",
  license: "https://github.com/AvidKiya/KiyaHub/blob/main/LICENSE",
  privacy: "https://github.com/AvidKiya/KiyaHub/blob/main/PRIVACY.md",
  documentation: "https://github.com/AvidKiya/KiyaHub#readme",
  troubleshooting: "https://github.com/AvidKiya/KiyaHub/blob/main/docs/TROUBLESHOOTING.md",
  status: "https://status.kiyahub.app",
  selfHostedServer: "https://github.com/AvidKiya/KiyaHub/blob/main/docs/self-hosted-server.md",
  dockerDocumentation: "https://github.com/AvidKiya/KiyaHub/blob/main/docs/docker.md",
  dockerInstallUbuntu: "https://docs.docker.com/engine/install/ubuntu/",
  architecture: "https://github.com/AvidKiya/KiyaHub#architecture",
  contributing: "https://github.com/AvidKiya/KiyaHub/blob/main/CONTRIBUTING.md",
  codex: "https://learn.chatgpt.com/docs/app-server",
  claude: "https://code.claude.com/docs/en/overview",
  anthropicAgents: "https://www.anthropic.com/engineering/building-effective-agents",
} as const;

type FooterLabel = string | { readonly text: FooterTextId };

export type FooterLink =
  | { readonly label: FooterLabel; readonly external: true; readonly href: string }
  | {
      readonly label: FooterLabel;
      readonly external: false;
      readonly to:
        | "/"
        | "/download"
        | "/news"
        | "/guides"
        | "/marketplace"
        | "/changelog"
        | "/compare"
        | "/providers"
        | "/teams"
        | "/pricing"
        | "/brand"
        | "/contact"
        | "/privacy-policy"
        | "/terms"
        | "/commercial-license"
        | "/dpa"
        | "/cla";
      readonly hash?: string;
    }
  | {
      readonly label: FooterLabel;
      readonly external: false;
      readonly to: "/compare/$slug" | "/providers/$slug";
      readonly slug: string;
    };

export interface FooterColumn {
  readonly id: FooterColumnId;
  readonly links: readonly FooterLink[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: "product",
    links: [
      { label: { text: "download" }, external: false, to: "/download" },
      { label: { text: "news" }, external: false, to: "/news" },
      { label: { text: "guides" }, external: false, to: "/guides" },
      { label: { text: "marketplace" }, external: false, to: "/marketplace" },
      { label: { text: "changelog" }, external: false, to: "/changelog" },
      { label: { text: "teams" }, external: false, to: "/teams" },
      { label: { text: "pricing" }, external: false, to: "/pricing" },
      { label: { text: "contact" }, external: false, to: "/contact" },
      { label: { text: "brand" }, external: false, to: "/brand" },
      { label: { text: "sourceCode" }, external: true, href: KIYAHUB_LINKS.repository },
      { label: { text: "license" }, external: true, href: KIYAHUB_LINKS.license },
      { label: { text: "privacy" }, external: false, to: "/privacy-policy" },
      { label: { text: "terms" }, external: false, to: "/terms" },
      { label: { text: "commercialLicense" }, external: false, to: "/commercial-license" },
      { label: "DPA", external: false, to: "/dpa" },
      { label: "CLA", external: false, to: "/cla" },
    ],
  },
  {
    id: "resources",
    links: [
      { label: { text: "documentation" }, external: true, href: KIYAHUB_LINKS.documentation },
      { label: { text: "troubleshooting" }, external: true, href: KIYAHUB_LINKS.troubleshooting },
      { label: { text: "status" }, external: true, href: KIYAHUB_LINKS.status },
      { label: { text: "selfHosted" }, external: true, href: KIYAHUB_LINKS.selfHostedServer },
      { label: { text: "architecture" }, external: true, href: KIYAHUB_LINKS.architecture },
      { label: { text: "contributing" }, external: true, href: KIYAHUB_LINKS.contributing },
      { label: "Codex", external: true, href: KIYAHUB_LINKS.codex },
      { label: "Claude Code", external: true, href: KIYAHUB_LINKS.claude },
      { label: "Discord", external: true, href: KIYAHUB_LINKS.discord },
    ],
  },
  {
    id: "providers",
    links: [
      { label: "Claude Code", external: false, to: "/providers/$slug", slug: "claude-code" },
      { label: "Codex", external: false, to: "/providers/$slug", slug: "codex" },
      { label: "Gemini", external: false, to: "/providers/$slug", slug: "gemini" },
      { label: "Grok", external: false, to: "/providers/$slug", slug: "grok" },
      { label: "Cursor", external: false, to: "/providers/$slug", slug: "cursor" },
      { label: "OpenCode", external: false, to: "/providers/$slug", slug: "opencode" },
      { label: "Cline", external: false, to: "/providers/$slug", slug: "cline" },
      { label: { text: "localModels" }, external: false, to: "/providers/$slug", slug: "local-models" },
      { label: { text: "allProviders" }, external: false, to: "/providers" },
    ],
  },
  {
    id: "compare",
    links: [
      { label: "KiyaHub vs Grok Bot", external: false, to: "/compare/$slug", slug: "grok-bot" },
      { label: "KiyaHub vs Hermes Agent", external: false, to: "/compare/$slug", slug: "hermes-agent" },
      { label: "KiyaHub vs Muse", external: false, to: "/compare/$slug", slug: "muse" },
      { label: "KiyaHub vs OpenClaw", external: false, to: "/compare/$slug", slug: "openclaw" },
      { label: "KiyaHub vs Claude Cowork", external: false, to: "/compare/$slug", slug: "claude-cowork" },
      { label: "KiyaHub vs ChatGPT dots", external: false, to: "/compare/$slug", slug: "chatgpt-dots" },
      { label: "KiyaHub vs Manus", external: false, to: "/compare/$slug", slug: "manus" },
      { label: "KiyaHub vs Devin", external: false, to: "/compare/$slug", slug: "devin" },
      { label: "KiyaHub vs Paperclip", external: false, to: "/compare/$slug", slug: "paperclip" },
      { label: "KiyaHub vs Viktor", external: false, to: "/compare/$slug", slug: "viktor" },
      { label: "KiyaHub vs Instinct", external: false, to: "/compare/$slug", slug: "instinct" },
      { label: { text: "bestApps" }, external: false, to: "/compare/$slug", slug: "best-ai-agent-apps" },
      { label: { text: "allComparisons" }, external: false, to: "/compare" },
    ],
  },
];
