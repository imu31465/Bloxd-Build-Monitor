export const id = 281;
export const ids = [281];
export const modules = {
  39804: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
      const Lt = document.createElement("canvas");
      return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
    }

    function Rt(tt, pt) {
      return tt.getContext("2d", pt)
    }
    ht.d(pt, {
      b: () => Rt,
      d: () => Lt
    })
  },
  39913: (tt, pt, ht) => {
    function Lt() {
      return ht(39921)
    }

    function Rt() {
      return ht(39923)
    }

    function At(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    ht.d(pt, {
      e: () => At,
      g: () => Lt,
      i: () => Rt
    })
  },
  40175: (tt, pt, ht) => {
    function Lt(tt) {
      return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
    }
    ht.d(pt, {
      e: () => Rt,
      i: () => Gt,
      k: () => kt,
      l: () => Ut,
      n: () => bt,
      p: () => et,
      q: () => Lt,
      t: () => At
    });
    const Rt = "https://discord.gg/playbloxd";

    function At(tt, pt) {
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
        help: `wasmUnsupported:${tt}Help${pt?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: pt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: pt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function bt(tt, pt) {
      return {
        ...At(tt, pt),
        help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
      }
    }

    function Ut(tt) {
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

    function Gt(tt, pt) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: tt.code
        },
        discordLink: pt,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function et() {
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

    function kt(tt, pt, ht) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: tt.reason
        },
        discordLink: null === tt.name,
        confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39921: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39923: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);