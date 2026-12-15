import { version } from "../../../../package.json";
import channelScreenshot from "../content/guides/media/kiyahub-101/a-channel.webp";
import { KIYAHUB_SITE_URL, kiyaHubSoftwareApplication } from "./site-metadata";

export const KIYAHUB_SOFTWARE_APPLICATION = kiyaHubSoftwareApplication({
  version,
  screenshot: new URL(channelScreenshot, KIYAHUB_SITE_URL).toString(),
});
