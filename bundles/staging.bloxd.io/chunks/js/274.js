export const id = 274;
export const ids = [274];
export const modules = {
  39200: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(bb, Lb).getContext("2d", Qb);
      const Yb = document.createElement("canvas");
      return Yb.width = bb, Yb.height = Lb, Yb.getContext("2d", Qb)
    }

    function Vb(bb, Lb) {
      return bb.getContext("2d", Lb)
    }
    Qb.d(Lb, {
      b: () => Vb,
      d: () => Yb
    })
  },
  39304: (bb, Lb, Qb) => {
    function Yb() {
      return Qb(39310)
    }

    function Vb() {
      return Qb(39319)
    }

    function Hb(bb) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(bb)
    }
    Qb.d(Lb, {
      e: () => Hb,
      g: () => Yb,
      i: () => Vb
    })
  },
  39571: (bb, Lb, Qb) => {
    function Yb(bb) {
      return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
    }
    Qb.d(Lb, {
      b: () => Vb,
      c: () => fb,
      e: () => Ab,
      f: () => rb,
      j: () => Sb,
      m: () => mb,
      n: () => Yb,
      o: () => Hb
    });
    const Vb = "https://discord.gg/playbloxd";

    function Hb(bb, Lb) {
      return "download" === bb ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === bb || "noContext" === bb || "graphicsLost" === bb ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${bb}Title`,
        help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Lb ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Lb ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === bb ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Sb(bb, Lb) {
      return {
        ...Hb(bb, Lb),
        help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
      }
    }

    function rb(bb) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${bb}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function fb(bb, Lb) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: bb.code
        },
        discordLink: Lb,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function mb() {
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

    function Ab(bb, Lb, Qb) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Qb ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: bb.reason
        },
        discordLink: null === bb.name,
        confirm: Lb ? "general:reconnect" : bb.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39310: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39319: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);