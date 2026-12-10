export const id = 281;
export const ids = [281];
export const modules = {
  39644: (ss, ws, Gs) => {
    function us(ss, ws, Gs) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ss, ws).getContext("2d", Gs);
      const us = document.createElement("canvas");
      return us.width = ss, us.height = ws, us.getContext("2d", Gs)
    }

    function ns(ss, ws) {
      return ss.getContext("2d", ws)
    }
    Gs.d(ws, {
      e: () => ns,
      i: () => us
    })
  },
  39748: (ss, ws, Gs) => {
    function us() {
      return Gs(39755)
    }

    function ns() {
      return Gs(39764)
    }

    function cs(ss) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ss)
    }
    Gs.d(ws, {
      d: () => cs,
      f: () => us,
      i: () => ns
    })
  },
  40043: (ss, ws, Gs) => {
    function us(ss) {
      return "fetch" === ss || "timeout" === ss || "integrity" === ss ? "download" : "browser"
    }
    Gs.d(ws, {
      A: () => cs,
      c: () => ns,
      g: () => bs,
      k: () => Zs,
      o: () => Ks,
      r: () => Es,
      u: () => os,
      y: () => us
    });
    const ns = "https://discord.gg/playbloxd";

    function cs(ss, ws) {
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
        help: `wasmUnsupported:${ss}Help${ws?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: ws ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: ws ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ss ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Es(ss, ws) {
      return {
        ...cs(ss, ws),
        help: ws ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ss}StillHelp`
      }
    }

    function Ks(ss) {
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

    function bs(ss, ws) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: ws ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ss.code
        },
        discordLink: ws,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function os() {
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

    function Zs(ss, ws, Gs) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Gs ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ss.reason
        },
        discordLink: null === ss.name,
        confirm: ws ? "general:reconnect" : ss.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39755: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39764: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);