export const id = 262;
export const ids = [262];
export const modules = {
  38487: (rr, Lr, tr) => {
    function pr(rr) {
      return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
    }
    tr.d(Lr, {
      e: () => sr,
      i: () => kr,
      k: () => Rr,
      o: () => br,
      r: () => Cr,
      t: () => Sr,
      u: () => pr,
      v: () => Kr
    });
    const sr = "https://discord.gg/playbloxd";

    function Kr(rr, Lr) {
      return "download" === rr ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: `wasmUnsupported:${rr}Help${Lr?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Lr ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Lr ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === rr ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Cr(rr, Lr) {
      return {
        ...Kr(rr, Lr),
        help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
      }
    }

    function br(rr) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${rr}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function kr(rr, Lr) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Lr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: rr.code
        },
        discordLink: Lr,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Sr() {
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

    function Rr(rr, Lr, tr) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: rr.reason
        },
        discordLink: null === rr.name,
        confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);