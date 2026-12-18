import type { McpManagementInput } from "@openbot/contracts/openbot-mcp";
import { isFixedSourceText, sourceText } from "@openbot/i18n/source";
import { Effect, Result } from "effect";
import type { TeamApiKiyaCodBotsMcp } from "./team-api/dependencies";

export async function manageKiyaCodBotsMcp(server: TeamApiKiyaCodBotsMcp, input: McpManagementInput) {
  const result = await Effect.runPromise(Effect.result(server.manage(input)));
  if (Result.isSuccess(result)) return result.success;
  const error = result.failure;
  throw new Error(
    error instanceof Error && isFixedSourceText(error.message)
      ? error.message
      : sourceText("error.mcp.managementFailed"),
  );
}
