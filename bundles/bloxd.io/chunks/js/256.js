export const id = 256;
export const ids = [256];
export const modules = {
  38316: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return "fetch" === JJ || "timeout" === JJ || "integrity" === JJ ? "download" : "browser"
    }
    cJ.d(ZJ, {
      c: () => sJ,
      g: () => xJ,
      k: () => iJ,
      l: () => PJ,
      n: () => WJ,
      r: () => FJ,
      v: () => eJ,
      x: () => nJ
    });
    const sJ = "https://discord.gg/playbloxd";

    function nJ(JJ, ZJ) {
      return "download" === JJ ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === JJ || "noContext" === JJ || "graphicsLost" === JJ ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${JJ}Title`,
        help: `wasmUnsupported:${JJ}Help${ZJ?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: ZJ ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: ZJ ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === JJ ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function WJ(JJ, ZJ) {
      return {
        ...nJ(JJ, ZJ),
        help: ZJ ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${JJ}StillHelp`
      }
    }

    function PJ(JJ) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${JJ}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function xJ(JJ, ZJ) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ZJ ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: JJ.code
        },
        discordLink: ZJ,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function FJ() {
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

    function iJ(JJ, ZJ, cJ) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: cJ ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: JJ.reason
        },
        discordLink: null === JJ.name,
        confirm: ZJ ? "general:reconnect" : JJ.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);