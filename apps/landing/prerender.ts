import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { createTestHarness } from "wrangler";
import { CONTENT_COLLECTIONS } from "../auth-api/src/lib/content";
import { articlePath } from "../auth-api/src/lib/content-collection";
import { KIYAHUB_SECURITY_HEADERS, KIYAHUB_SITE_URL } from "../auth-api/src/lib/site-metadata";

const client = join(import.meta.dirname, "dist/client");
const paths = CONTENT_COLLECTIONS.flatMap((collection) => [
  collection.indexRoute,
  ...collection.articles.map((article) => articlePath(collection, article.slug)),
]);
const site = createTestHarness({
  workers: [
    {
      configPath: join(import.meta.dirname, "dist/server/wrangler.json"),
      bindingOverrides: { ACCOUNT: "kiyahub-landing" },
    },
  ],
});
try {
  await site.listen();
  for (const path of paths) {
    const response = await site.getWorker().fetch(new URL(path, KIYAHUB_SITE_URL).href, { redirect: "manual" });
    if (
      response.status !== 200 ||
      !response.headers.get("content-type")?.includes("text/html") ||
      response.headers.has("set-cookie") ||
      /private|no-store/i.test(response.headers.get("cache-control") ?? "")
    ) {
      throw new Error(`Cannot publish ${path} as a static page. Response status ${response.status}.`);
    }
    const file = join(client, `${path}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, await response.text());
  }
} finally {
  await site.close();
}
const headers = Object.entries(KIYAHUB_SECURITY_HEADERS)
  .map(([name, value]) => `  ${name}: ${value}\n`)
  .join("");
const rules = CONTENT_COLLECTIONS.map(({ indexRoute }) => `${indexRoute}\n${headers}${indexRoute}/*\n${headers}`).join(
  "",
);
await appendFile(join(client, "_headers"), `\n${rules}`);
