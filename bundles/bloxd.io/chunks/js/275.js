export const id = 275;
export const ids = [275];
export const modules = {
  39530: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(PP, JP).getContext("2d", RP);
      const AP = document.createElement("canvas");
      return AP.width = PP, AP.height = JP, AP.getContext("2d", RP)
    }

    function fP(PP, JP) {
      return PP.getContext("2d", JP)
    }
    RP.d(JP, {
      b: () => fP,
      d: () => AP
    })
  },
  39624: (PP, JP, RP) => {
    function AP() {
      return RP(39632)
    }

    function fP() {
      return RP(39636)
    }

    function sP(PP) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(PP)
    }
    RP.d(JP, {
      d: () => sP,
      e: () => AP,
      g: () => fP
    })
  },
  39837: (PP, JP, RP) => {
    function AP(PP) {
      return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
    }
    RP.d(JP, {
      e: () => fP,
      g: () => lP,
      k: () => IP,
      m: () => GP,
      p: () => SP,
      r: () => wP,
      t: () => AP,
      u: () => sP
    });
    const fP = "https://discord.gg/playbloxd";

    function sP(PP, JP) {
      return "download" === PP ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === PP || "noContext" === PP || "graphicsLost" === PP ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${PP}Title`,
        help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: JP ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: JP ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === PP ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function SP(PP, JP) {
      return {
        ...sP(PP, JP),
        help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
      }
    }

    function GP(PP) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${PP}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function lP(PP, JP) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: JP ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: PP.code
        },
        discordLink: JP,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function wP() {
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

    function IP(PP, JP, RP) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: RP ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: PP.reason
        },
        discordLink: null === PP.name,
        confirm: JP ? "general:reconnect" : PP.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39632: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39636: (PP, JP, RP) => {
    PP.exports = RP.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);