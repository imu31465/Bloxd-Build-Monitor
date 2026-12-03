export const id = 271;
export const ids = [271];
export const modules = {
  39446: (UU, uU, FU) => {
    function tU(UU) {
      return "fetch" === UU || "timeout" === UU || "integrity" === UU ? "download" : "browser"
    }
    FU.d(uU, {
      b: () => aU,
      d: () => NU,
      e: () => AU,
      g: () => nU,
      k: () => pU,
      n: () => dU,
      q: () => tU,
      t: () => gU
    });
    const aU = "https://discord.gg/playbloxd";

    function gU(UU, uU) {
      return "download" === UU ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === UU || "noContext" === UU || "graphicsLost" === UU ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: `wasmUnsupported:${UU}Help${uU?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: uU ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: uU ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === UU ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function pU(UU, uU) {
      return {
        ...gU(UU, uU),
        help: uU ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${UU}StillHelp`
      }
    }

    function nU(UU) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${UU}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function NU(UU, uU) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: uU ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: UU.code
        },
        discordLink: uU,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function dU() {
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

    function AU(UU, uU, FU) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: FU ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: UU.reason
        },
        discordLink: null === UU.name,
        confirm: uU ? "general:reconnect" : UU.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);