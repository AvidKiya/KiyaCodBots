import { INPUT_LIMITS } from "@kiyahub/contracts/input-limits";
import type { MemoryEntry } from "@kiyahub/contracts/ipc";
import { sourceText } from "@kiyahub/i18n/source";
import type { KiyaHubDatabase } from "../kiyahub-database";
import { MemoryStore, type MemoryTables } from "../memory-store";

const MESSAGING_MEMORY_TABLES: MemoryTables = {
  table: "projection_messaging_memories",
  ownerColumn: "connection_id",
  ownerKey: "connectionId",
  aggregateType: "messaging-memory",
  limit: () => INPUT_LIMITS.messagingMemories,
  limitMessage: (limit) => sourceText("error.messaging.memoryLimit", { limit }),
};

export class MessagingMemoryStore extends MemoryStore {
  constructor(database: KiyaHubDatabase) {
    super(database, MESSAGING_MEMORY_TABLES);
  }

  saveFromTool(
    connectionId: string,
    input: { text: string; memoryId?: string; sourceTurnId: string; commandId: string },
  ): MemoryEntry {
    const memory = this.saveAutomaticEntry(connectionId, input);
    if (!memory) throw new Error(sourceText("error.backend.memoryGone"));
    return memory;
  }
}
