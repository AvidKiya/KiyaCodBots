import type { KiyaHubDesktopApi, ServerSummary } from "@kiyahub/contracts/ipc";

export interface ServersPort {
  agent: Pick<
    KiyaHubDesktopApi["agent"],
    | "getStatus"
    | "listAgents"
    | "listConversationReads"
    | "listHiddenAgents"
    | "listAgentNotificationLevels"
    | "listMcpServers"
    | "listModels"
    | "removeMcpServer"
    | "saveMcpServer"
    | "setMcpServerEnabled"
    | "testMcpServer"
    | "signInMcpServer"
    | "mcpSignInPage"
    | "mcpSignInRelay"
    | "openMcpSignInRelay"
    | "completeMcpSignInRelay"
    | "cancelMcpSignIn"
    | "signOutMcpServer"
    | "listMcpSignIns"
    | "mcpSignInApp"
    | "saveMcpSignInApp"
    | "removeMcpSignInApp"
  >;
  events: KiyaHubDesktopApi["events"];
  auth: Pick<KiyaHubDesktopApi["auth"], "onEvent">;
  browser: Pick<KiyaHubDesktopApi["browser"], "setVisible">;
  hostAdmin: Pick<
    KiyaHubDesktopApi["hostAdmin"],
    "cancelUpdate" | "getUpdateStatus" | "restartHost" | "rotateHostKey" | "startUpdate" | "updateIdentity"
  >;
  hostedServers: Pick<
    KiyaHubDesktopApi["hostedServers"],
    "list" | "openCheckout" | "openCustomCheckout" | "restart" | "wake"
  >;
  localServers: KiyaHubDesktopApi["localServers"];
  host: Pick<
    KiyaHubDesktopApi["host"],
    | "configure"
    | "getRemoteControlPolicy"
    | "getStatus"
    | "onEvent"
    | "recheckScreenRecording"
    | "rotateIdentityKey"
    | "setRemoteControlPolicy"
    | "start"
    | "stop"
    | "stopRemoteControl"
    | "updateIdentity"
  >;
  notifications: Pick<KiyaHubDesktopApi["notifications"], "onOpened" | "onWorkflowOpened">;
  remoteDesktop: Pick<
    KiyaHubDesktopApi["remoteDesktop"],
    "checkSetup" | "connect" | "disconnect" | "list" | "openSetup" | "test"
  >;
  servers: Pick<
    KiyaHubDesktopApi["servers"],
    | "getPresenceFor"
    | "join"
    | "list"
    | "onEvent"
    | "onPresence"
    | "refreshIdentity"
    | "remove"
    | "reorder"
    | "retryConnection"
    | "select"
    | "setHidden"
    | "setMuted"
    | "setNotificationLevel"
  >;
}

export function serversPort(): ServersPort {
  return window.kiyahub;
}

export type ServerAdminPort = Pick<
  KiyaHubDesktopApi["host"],
  "getPresence" | "listMembers" | "listInvites" | "createInvite" | "updateMember" | "removeMember" | "revokeInvite"
>;

export function serverAdminPort(server: Pick<ServerSummary, "id" | "kind">): ServerAdminPort {
  if (server.kind === "local") return window.kiyahub.host;
  const serverId = server.id;
  return {
    getPresence: () => window.kiyahub.servers.getPresenceFor(serverId),
    listMembers: () => window.kiyahub.servers.listMembers(serverId),
    listInvites: () => window.kiyahub.servers.listInvites(serverId),
    createInvite: (input) => window.kiyahub.servers.createInvite(input, serverId),
    updateMember: (input) => window.kiyahub.servers.updateMember(input, serverId),
    removeMember: (memberId) => window.kiyahub.servers.removeMember(memberId, serverId),
    revokeInvite: (inviteId) => window.kiyahub.servers.revokeInvite(inviteId, serverId),
  };
}

export async function activeServerId(): Promise<string> {
  if (!window.kiyahub) return "local";
  return (await window.kiyahub.servers.list()).find((item) => item.active)?.id ?? "local";
}
