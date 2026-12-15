import { faqStructuredData, type LandingQuestion } from "./landing-faq";
import { KIYAHUB_ALTERNATE_DOWNLOAD_LINKS, KIYAHUB_DOWNLOAD_LINKS, KIYAHUB_LINKS } from "./landing-links";

export const KIYAHUB_SITE_URL = "https://kiyahub.app/";
export const KIYAHUB_SITE_TITLE = "KiyaHub: Run a team of AI agents on your computer";
export const KIYAHUB_SITE_DESCRIPTION =
  "A free desktop app that runs AI agents as a team on your own computer, with the ChatGPT, Claude, Gemini or Grok plan you already pay for, or your own model.";
export const KIYAHUB_SOCIAL_IMAGE_URL = `${KIYAHUB_SITE_URL}kiyahub-social.png`;
export const KIYAHUB_X_HANDLE = "@KiyaHub_";
const KIYAHUB_X_URL = "https://x.com/KiyaHub_";
const KIYAHUB_REPOSITORY_URL = "https://github.com/AvidKiya/KiyaHub";
const KIYAHUB_PRODUCT_HUNT_URL = "https://www.producthunt.com/products/kiyahub-3";
const KIYAHUB_LICENSE_URL = "https://polyformproject.org/licenses/noncommercial/1.0.0/";
const KIYAHUB_ORGANIZATION_ID = `${KIYAHUB_SITE_URL}#organization`;
const KIYAHUB_WEBSITE_ID = `${KIYAHUB_SITE_URL}#website`;
const KIYAHUB_APPLICATION_ID = `${KIYAHUB_SITE_URL}#app`;
export const KIYAHUB_LOGO_URL = `${KIYAHUB_SITE_URL}icon-512x512.png`;
export const KIYAHUB_SOCIAL_IMAGE_ALT = "Meet KiyaHub on a dark grid background";

export const KIYAHUB_SOCIAL_IMAGE_META = [
  { property: "og:image", content: KIYAHUB_SOCIAL_IMAGE_URL },
  { property: "og:image:type", content: "image/png" },
  { property: "og:image:width", content: "1600" },
  { property: "og:image:height", content: "900" },
  { property: "og:image:alt", content: KIYAHUB_SOCIAL_IMAGE_ALT },
] as const;

export const KIYAHUB_SOCIAL_IMAGE_TAGS = {
  openGraph: KIYAHUB_SOCIAL_IMAGE_META,
  twitter: [
    { name: "twitter:image", content: KIYAHUB_SOCIAL_IMAGE_URL },
    { name: "twitter:image:alt", content: KIYAHUB_SOCIAL_IMAGE_ALT },
  ],
} as const;

export interface PageSocialImage {
  path: string;
  alt: string;
}

export const KIYAHUB_LEGAL_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/legal.jpg",
  alt: "Plain terms. No surprises. KiyaHub agents beside a paper map",
};

export function pageSocialImageMeta(image: PageSocialImage, siteUrl: string) {
  const url = new URL(image.path, siteUrl).toString();
  return {
    openGraph: [
      { property: "og:image", content: url },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1600" },
      { property: "og:image:height", content: "900" },
      { property: "og:image:alt", content: image.alt },
    ],
    twitter: [
      { name: "twitter:image", content: url },
      { name: "twitter:image:alt", content: image.alt },
    ],
  } as const;
}

const KIYAHUB_PRODUCTION_HOSTS = new Set(["kiyahub.app", "api.kiyahub.app"]);

export function siteUrlForPage(pageUrl: URL): string {
  return KIYAHUB_PRODUCTION_HOSTS.has(pageUrl.hostname) ? KIYAHUB_SITE_URL : `${pageUrl.origin}/`;
}

export interface KiyaHubApplicationFacts {
  version: string;
  screenshot: string;
}

export function kiyaHubSoftwareApplication(facts: KiyaHubApplicationFacts) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": KIYAHUB_APPLICATION_ID,
    name: "KiyaHub",
    url: KIYAHUB_SITE_URL,
    image: KIYAHUB_SOCIAL_IMAGE_URL,
    description: KIYAHUB_SITE_DESCRIPTION,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "AI agent app",
    operatingSystem: [
      "macOS 13 or later (Apple silicon or Intel)",
      "Windows 10 or later (x64)",
      "Linux (x64 or arm64)",
    ],
    downloadUrl: [
      KIYAHUB_DOWNLOAD_LINKS.macos,
      KIYAHUB_ALTERNATE_DOWNLOAD_LINKS.macos,
      KIYAHUB_DOWNLOAD_LINKS.windows,
      KIYAHUB_DOWNLOAD_LINKS.linux,
      KIYAHUB_ALTERNATE_DOWNLOAD_LINKS.linux,
    ].map((path) => new URL(path, KIYAHUB_SITE_URL).toString()),
    featureList: [
      "Runs Codex, Claude Code, Gemini (Antigravity), Grok and OpenCode agents",
      "Uses your ChatGPT, Claude, Google AI Pro or Ultra, or Grok plan",
      "Any OpenAI-compatible model server, also one on your own computer",
      "Agents that work as a team and keep their workspace and history",
      "Chats, files and workspaces stay on your computer",
      "iPhone and Android apps that connect to your own computer",
      "Free for noncommercial use",
    ],
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    softwareVersion: facts.version,
    screenshot: facts.screenshot,
    license: KIYAHUB_LICENSE_URL,
    publisher: { "@id": KIYAHUB_ORGANIZATION_ID },
    sameAs: [KIYAHUB_REPOSITORY_URL, KIYAHUB_PRODUCT_HUNT_URL],
  } as const;
}

export type KiyaHubSoftwareApplication = ReturnType<typeof kiyaHubSoftwareApplication>;

const KIYAHUB_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": KIYAHUB_ORGANIZATION_ID,
  name: "KiyaHub",
  url: KIYAHUB_SITE_URL,
  logo: KIYAHUB_LOGO_URL,
  sameAs: [
    KIYAHUB_REPOSITORY_URL,
    KIYAHUB_X_URL,
    KIYAHUB_LINKS.threads,
    KIYAHUB_LINKS.linkedin,
    KIYAHUB_LINKS.reddit,
    KIYAHUB_LINKS.instagram,
    KIYAHUB_LINKS.tiktok,
    KIYAHUB_LINKS.facebook,
    KIYAHUB_PRODUCT_HUNT_URL,
  ],
} as const;

const KIYAHUB_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": KIYAHUB_WEBSITE_ID,
  name: "KiyaHub",
  url: KIYAHUB_SITE_URL,
  publisher: { "@id": KIYAHUB_ORGANIZATION_ID },
} as const;

export const KIYAHUB_SECURITY_HEADERS = {
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(), payment=(), usb=()",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
} as const;

export function kiyaHubRootHead(interLatinFont: string) {
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: KIYAHUB_SITE_TITLE },
      { name: "description", content: KIYAHUB_SITE_DESCRIPTION },
      { name: "application-name", content: "KiyaHub" },
      { name: "color-scheme", content: "dark" },
      { name: "theme-color", content: "#1a1a1a" },
    ],
    links: [
      {
        rel: "preload",
        as: "font" as const,
        type: "font/woff2",
        href: interLatinFont,
        crossorigin: "anonymous" as const,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  };
}

const KIYAHUB_HOME_SOCIAL_IMAGE: PageSocialImage = {
  path: "/social/home.jpg",
  alt: "Models come and go. Your team stays. KiyaHub agents on a paper planet",
};

export interface HomePageHead {
  title: string;
  description: string;
  questions: readonly LandingQuestion[];
  path: string;
  openGraphLocale: string;
  alternates: readonly { hreflang: string; path: string }[];
}

export function kiyaHubHomeHead(application: KiyaHubSoftwareApplication, siteUrl: string, page: HomePageHead) {
  const image = pageSocialImageMeta(KIYAHUB_HOME_SOCIAL_IMAGE, siteUrl);
  const url = new URL(page.path, KIYAHUB_SITE_URL).toString();
  const [fallback] = page.alternates;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { "script:ld+json": application },
      { "script:ld+json": KIYAHUB_ORGANIZATION },
      { "script:ld+json": KIYAHUB_WEBSITE },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "KiyaHub" },
      { property: "og:locale", content: page.openGraphLocale },
      { property: "og:url", content: url },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      ...image.openGraph,
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: KIYAHUB_X_HANDLE },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      ...image.twitter,
      { "script:ld+json": faqStructuredData(page.questions) },
    ],
    links: [
      { rel: "canonical", href: url },
      ...page.alternates.map((alternate) => ({
        rel: "alternate",
        hreflang: alternate.hreflang,
        href: new URL(alternate.path, KIYAHUB_SITE_URL).toString(),
      })),
      ...(fallback
        ? [{ rel: "alternate", hreflang: "x-default", href: new URL(fallback.path, KIYAHUB_SITE_URL).toString() }]
        : []),
    ],
  };
}
