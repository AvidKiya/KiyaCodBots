export const ACCOUNT_DIRECTORIES = ["v1", "v2", "api", "oauth", "scim", "health", "[.]well-known"];

const prefixes = ACCOUNT_DIRECTORIES.map((name) => `/${name.replace("[.]", ".")}`);

export function accountRoute(path: string) {
  return prefixes.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
