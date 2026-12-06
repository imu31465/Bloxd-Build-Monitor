export const id = 271;
export const ids = [271];
export const modules = {
  39225: (ss, Cs, ts) => {
    function ks(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    ts.d(Cs, {
      b: () => os,
      e: () => zs,
      i: () => ps,
      k: () => Os,
      o: () => Ps,
      p: () => hs,
      s: () => ks,
      v: () => Es
    });
    const os = "https://discord.gg/playbloxd";

    function Es(ss, Cs) {
      return "download" === ss ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ss || "noContext" === ss || "graphicsLost" === ss ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: `wasmUnsupported:${ss}Help${Cs?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Cs ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Cs ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Ps(ss, Cs) {
      return {
        ...Es(ss, Cs),
        help: Cs ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function Os(ss) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ss}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function zs(ss, Cs) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Cs ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: Cs,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function hs() {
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

    function ps(ss, Cs, ts) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: ts ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: Cs ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);