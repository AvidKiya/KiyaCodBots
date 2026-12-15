module.exports = () => ({
  type: "watch",
  name: "KiyaHubWatch",
  displayName: "KiyaHub",
  bundleIdentifier: ".watchkitapp",
  deploymentTarget: "10.0",
  icon: "../../assets/icons/app-icon.png",
  frameworks: ["WatchConnectivity", "WidgetKit", "AVFoundation"],
  entitlements: {
    "com.apple.security.application-groups": ["group.app.kiyahub.mobile"],
    "keychain-access-groups": ["$(AppIdentifierPrefix)app.kiyahub.mobile.watch"],
  },
  colors: {
    $accent: "#FFFFFF",
  },
});
