export const id = 254;
export const ids = [254];
export const modules = {
  38668: (xx, Hx, Ox) => {
    function rx(xx) {
      return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
    }
    Ox.d(Hx, {
      e: () => Kx,
      g: () => tx,
      h: () => Dx,
      k: () => Jx,
      n: () => cx,
      o: () => Sx,
      p: () => rx,
      s: () => hx
    });
    const Kx = "https://discord.gg/playbloxd";

    function hx(xx, Hx) {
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
        help: `wasmUnsupported:${xx}Help${Hx?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Hx ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Hx ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === xx ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function cx(xx, Hx) {
      return {
        ...hx(xx, Hx),
        help: Hx ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${xx}StillHelp`
      }
    }

    function Jx(xx) {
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

    function tx(xx, Hx) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Hx ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: xx.code
        },
        discordLink: Hx,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Sx() {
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

    function Dx(xx, Hx, Ox) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: Ox ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: xx.reason
        },
        discordLink: null === xx.name,
        confirm: Hx ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);