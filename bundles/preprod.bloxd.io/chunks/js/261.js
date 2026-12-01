export const id = 261;
export const ids = [261];
export const modules = {
  38655: (FF, jF, pF) => {
    function HF(FF) {
      return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
    }
    pF.d(jF, {
      b: () => oF,
      c: () => KF,
      f: () => CF,
      h: () => tF,
      i: () => WF,
      l: () => zF,
      n: () => HF,
      q: () => vF
    });
    const oF = "https://discord.gg/playbloxd";

    function vF(FF, jF) {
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
        help: `wasmUnsupported:${FF}Help${jF?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: jF ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: jF ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === FF ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function WF(FF, jF) {
      return {
        ...vF(FF, jF),
        help: jF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
      }
    }

    function tF(FF) {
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

    function KF(FF, jF) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: jF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: FF.code
        },
        discordLink: jF,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function zF() {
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

    function CF(FF, jF, pF) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: pF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: FF.reason
        },
        discordLink: null === FF.name,
        confirm: jF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);