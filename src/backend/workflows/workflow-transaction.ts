import { withTransaction } from "../database/sqlite-transaction";
import type { KiyaCodBotsDatabase } from "../openbot-database";

export function workflowTransaction<T>(database: KiyaCodBotsDatabase, work: () => T): T {
  return withTransaction(database.connection, work);
}
