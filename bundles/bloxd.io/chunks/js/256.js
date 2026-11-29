export const id = 256;
export const ids = [256];
export const modules = {
  38303: (XX, RX, CX) => {
    function fX(XX) {
      return "fetch" === XX || "timeout" === XX || "integrity" === XX ? "download" : "browser"
    }
    CX.d(RX, {
      e: () => aX,
      g: () => iX,
      i: () => cX,
      m: () => oX,
      q: () => AX,
      r: () => LX,
      u: () => fX,
      w: () => nX
    });
    const aX = "https://discord.gg/playbloxd";

    function nX(XX, RX) {
      return "download" === XX ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === XX || "noContext" === XX || "graphicsLost" === XX ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${XX}Title`,
        help: `wasmUnsupported:${XX}Help${RX?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: RX ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: RX ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === XX ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function AX(XX, RX) {
      return {
        ...nX(XX, RX),
        help: RX ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${XX}StillHelp`
      }
    }

    function oX(XX) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${XX}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function iX(XX, RX) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: RX ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: XX.code
        },
        discordLink: RX,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function LX() {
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

    function cX(XX, RX, CX) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: CX ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: XX.reason
        },
        discordLink: null === XX.name,
        confirm: RX ? "general:reconnect" : XX.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);