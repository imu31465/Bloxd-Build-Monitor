export const id = 271;
export const ids = [271];
export const modules = {
  39303: (II, RI, sI) => {
    function WI(II) {
      return "fetch" === II || "timeout" === II || "integrity" === II ? "download" : "browser"
    }
    sI.d(RI, {
      e: () => QI,
      h: () => MI,
      i: () => lI,
      k: () => gI,
      l: () => eI,
      n: () => OI,
      p: () => WI,
      s: () => TI
    });
    const QI = "https://discord.gg/playbloxd";

    function TI(II, RI) {
      return "download" === II ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === II || "noContext" === II || "graphicsLost" === II ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: `wasmUnsupported:${II}Help${RI?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: RI ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: RI ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === II ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function eI(II, RI) {
      return {
        ...TI(II, RI),
        help: RI ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${II}StillHelp`
      }
    }

    function gI(II) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${II}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function MI(II, RI) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: RI ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: II.code
        },
        discordLink: RI,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function OI() {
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

    function lI(II, RI, sI) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: sI ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: II.reason
        },
        discordLink: null === II.name,
        confirm: RI ? "general:reconnect" : II.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);