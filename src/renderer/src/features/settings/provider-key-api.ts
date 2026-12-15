import type { ProviderAdminDesktopApi } from "@kiyahub/contracts/ipc";
import type { ProviderKeyApi } from "@kiyahub/ui/features/settings/OpenCodeKeyDialog";

export const providerKeyApi: ProviderKeyApi = {
  getProviderApiKeyState: (provider) => window.kiyahub.getProviderApiKeyState(provider),
  setProviderApiKey: (input) => window.kiyahub.setProviderApiKey(input),
  clearProviderApiKey: (provider) => window.kiyahub.clearProviderApiKey(provider),
  openExternal: (destination) => window.kiyahub.openExternal(destination),
};

export function hostProviderKeyApi(
  admin: () => ProviderAdminDesktopApi,
  serverId: string,
  openExternal: ProviderKeyApi["openExternal"] = (destination) => window.kiyahub.openExternal(destination),
): ProviderKeyApi {
  return {
    onHost: true,
    getProviderApiKeyState: (provider) => admin().getApiKeyState(provider, serverId),
    setProviderApiKey: (input) => admin().setApiKey(input, serverId),
    clearProviderApiKey: (provider) => admin().clearApiKey(provider, serverId),
    openExternal,
  };
}
