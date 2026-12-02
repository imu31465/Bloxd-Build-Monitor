export const id = 262;
export const ids = [262];
export const modules = {
  39119: (VV, XV, PV) => {
    function tV(VV) {
      return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
    }
    PV.d(XV, {
      b: () => pV,
      f: () => gV,
      i: () => ZV,
      j: () => SV,
      k: () => IV,
      n: () => jV,
      q: () => tV,
      s: () => fV
    });
    const pV = "https://discord.gg/playbloxd";

    function fV(VV, XV) {
      return "download" === VV ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: `wasmUnsupported:${VV}Help${XV?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: XV ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: XV ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === VV ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function IV(VV, XV) {
      return {
        ...fV(VV, XV),
        help: XV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
      }
    }

    function SV(VV) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${VV}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function gV(VV, XV) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: XV ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: VV.code
        },
        discordLink: XV,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function jV() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function ZV(VV, XV, PV) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: PV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: VV.reason
        },
        discordLink: null === VV.name,
        confirm: XV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);