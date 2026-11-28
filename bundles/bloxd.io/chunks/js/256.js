export const id = 256;
export const ids = [256];
export const modules = {
  38295: (tt, jt, bt) => {
    function dt(tt) {
      return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
    }
    bt.d(jt, {
      e: () => qt,
      g: () => Qt,
      j: () => Jt,
      k: () => Dt,
      l: () => Wt,
      p: () => Ct,
      s: () => dt,
      t: () => Kt
    });
    const qt = "https://discord.gg/playbloxd";

    function Kt(tt, jt) {
      return "download" === tt ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${tt}Title`,
        help: `wasmUnsupported:${tt}Help${jt?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: jt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: jt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Wt(tt, jt) {
      return {
        ...Kt(tt, jt),
        help: jt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
      }
    }

    function Dt(tt) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${tt}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Qt(tt, jt) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: jt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: tt.code
        },
        discordLink: jt,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Ct() {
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

    function Jt(tt, jt, bt) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: bt ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: tt.reason
        },
        discordLink: null === tt.name,
        confirm: jt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);