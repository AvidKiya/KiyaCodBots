{
  lib,
  stdenvNoCC,
  fetchurl,
  appimageTools,
  buildFHSEnv,
  makeBinaryWrapper,
  unzip,
  sources,
}:

let
  pname = "kiyahub";
  inherit (sources) version;
  system = stdenvNoCC.hostPlatform.system;
  asset = sources.assets.${system} or (throw "KiyaHub has no release for ${system}");

  src = fetchurl {
    url = "https://github.com/AvidKiya/KiyaHub/releases/download/v${version}/${asset.name}";
    inherit (asset) hash;
  };

  meta = {
    description = "Local-first multi-agent desktop workspace for Codex, Claude, Grok and other coding agents";
    homepage = "https://github.com/AvidKiya/KiyaHub";
    changelog = "https://github.com/AvidKiya/KiyaHub/releases/tag/v${version}";
    license = {
      shortName = "polyform-nc-10";
      fullName = "PolyForm Noncommercial License 1.0.0";
      spdxId = "PolyForm-Noncommercial-1.0.0";
      url = "https://polyformproject.org/licenses/noncommercial/1.0.0/";
      free = false;
      redistributable = false;
    };
    sourceProvenance = [ lib.sourceTypes.binaryNativeCode ];
    platforms = builtins.attrNames sources.assets;
    mainProgram = "kiyahub";
  };

  contents = appimageTools.extract {
    inherit pname version src;
    postExtract = ''
      rm -rf $out/resources/remote-desktop-runtime
    '';
  };

  linux = buildFHSEnv (
    appimageTools.defaultFhsEnvArgs
    // {
      inherit pname version meta;
      targetPkgs = pkgs: appimageTools.defaultFhsEnvArgs.targetPkgs pkgs ++ [ pkgs.libsecret ];
      runScript = "${contents}/kiyahub";
      extraInstallCommands = ''
        install -Dm444 ${contents}/kiyahub.desktop $out/share/applications/kiyahub.desktop
        substituteInPlace $out/share/applications/kiyahub.desktop \
          --replace-fail 'Exec=AppRun' 'Exec=kiyahub'
        # The AppImage has only a 1600x1600 icon, a size that no icon theme lists.
        install -Dm444 ${contents}/kiyahub.png $out/share/pixmaps/kiyahub.png
      '';
    }
  );

  darwin = stdenvNoCC.mkDerivation {
    inherit
      pname
      version
      src
      meta
      ;

    nativeBuildInputs = [
      makeBinaryWrapper
      unzip
    ];

    sourceRoot = ".";

    dontConfigure = true;
    dontBuild = true;
    dontFixup = true;

    installPhase = ''
      runHook preInstall
      mkdir -p $out/Applications
      cp -R KiyaHub.app $out/Applications/
      makeWrapper $out/Applications/KiyaHub.app/Contents/MacOS/KiyaHub $out/bin/kiyahub
      runHook postInstall
    '';
  };
in
if stdenvNoCC.hostPlatform.isDarwin then darwin else linux
