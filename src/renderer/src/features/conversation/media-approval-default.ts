import type { CreditMediaGenerationKind } from "@kiyahub/contracts/credit-media";
import { mediaApprovalDefaultModelUpdate } from "@kiyahub/contracts/ipc";
import { saveMediaApprovalCredits } from "../servers/media-approval-credits-store";

export function desktopMediaApprovalDefault(serverId: () => string) {
  return async (kind: CreditMediaGenerationKind, model: string | null): Promise<void> => {
    await saveMediaApprovalCredits(serverId(), mediaApprovalDefaultModelUpdate(kind, model), window.kiyahub.hostAdmin);
  };
}
