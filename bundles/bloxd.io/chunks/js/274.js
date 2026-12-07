export const id = 274;
export const ids = [274];
export const modules = {
  39295: (xx, px, gx) => {
    function Zx(xx, px, gx) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, px).getContext("2d", gx);
      const Zx = document.createElement("canvas");
      return Zx.width = xx, Zx.height = px, Zx.getContext("2d", gx)
    }

    function Px(xx, px) {
      return xx.getContext("2d", px)
    }
    gx.d(px, {
      e: () => Px,
      h: () => Zx
    })
  },
  39402: (xx, px, gx) => {
    function Zx() {
      return gx(39411)
    }

    function Px() {
      return gx(39413)
    }

    function Ux(xx) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
    }
    gx.d(px, {
      b: () => Ux,
      d: () => Zx,
      g: () => Px
    })
  },
  39630: (xx, px, gx) => {
    function Zx(xx) {
      return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
    }
    gx.d(px, {
      c: () => Px,
      f: () => fx,
      j: () => kx,
      l: () => Fx,
      o: () => bx,
      p: () => zx,
      q: () => Zx,
      r: () => Ux
    });
    const Px = "https://discord.gg/playbloxd";

    function Ux(xx, px) {
      return "download" === xx ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: `wasmUnsupported:${xx}Help${px?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: px ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: px ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === xx ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function bx(xx, px) {
      return {
        ...Ux(xx, px),
        help: px ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${xx}StillHelp`
      }
    }

    function Fx(xx) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${xx}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function fx(xx, px) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: px ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: xx.code
        },
        discordLink: px,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function zx() {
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

    function kx(xx, px, gx) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: gx ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: xx.reason
        },
        discordLink: null === xx.name,
        confirm: px ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39411: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39413: (xx, px, gx) => {
    xx.exports = gx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);