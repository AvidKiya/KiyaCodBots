import { Context } from "effect";

export const RequestSessionOwners = Context.Reference<Map<string, string> | undefined>("kiyahub/RequestSessionOwners", {
  defaultValue: () => undefined,
});
