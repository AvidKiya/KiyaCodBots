import { defineMessages } from "../../../message";

export const messages = defineMessages("status.host", {
  "status.host.registered": "Registered this KiyaHub for WebRTC access.",
  "status.host.keyRotated": "Server key changed. Paired devices stay paired.",
  "status.host.identityUpdated": "Server identity updated.",
  "status.host.starting": "Starting the WebRTC host…",
  "status.host.ready": "This KiyaHub is ready for WebRTC connections.",
  "status.host.signalLost": "Other devices cannot reach this KiyaHub now. It connects again.",
  "status.host.stopping": "Making this KiyaHub private…",
  "status.host.private": "This KiyaHub is private.",
  "status.host.removed": "This KiyaHub was removed from your account. Publish it again to share it.",
});
