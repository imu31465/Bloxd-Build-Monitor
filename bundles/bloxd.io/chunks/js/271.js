export const id = 271;
export const ids = [271];
export const modules = {
  39163: (FF, cF, IF) => {
    function KF(FF) {
      return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
    }
    IF.d(cF, {
      e: () => sF,
      f: () => bF,
      j: () => rF,
      k: () => iF,
      l: () => uF,
      o: () => oF,
      p: () => KF,
      q: () => AF
    });
    const sF = "https://discord.gg/playbloxd";

    function AF(FF, cF) {
      return "download" === FF ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: `wasmUnsupported:${FF}Help${cF?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: cF ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: cF ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === FF ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function uF(FF, cF) {
      return {
        ...AF(FF, cF),
        help: cF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
      }
    }

    function iF(FF) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${FF}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function bF(FF, cF) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: cF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: FF.code
        },
        discordLink: cF,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function oF() {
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

    function rF(FF, cF, IF) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: IF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: FF.reason
        },
        discordLink: null === FF.name,
        confirm: cF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);