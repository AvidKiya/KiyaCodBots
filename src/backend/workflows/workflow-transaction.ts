import { withTransaction } from "../database/sqlite-transaction";
import type { KiyaHubDatabase } from "../kiyahub-database";

export function workflowTransaction<T>(database: KiyaHubDatabase, work: () => T): T {
  return withTransaction(database.connection, work);
}
