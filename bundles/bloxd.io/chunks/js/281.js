export const id = 281;
export const ids = [281];
export const modules = {
  39777: (NN, nN, eN) => {
    function tN(NN, nN, eN) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(NN, nN).getContext("2d", eN);
      const tN = document.createElement("canvas");
      return tN.width = NN, tN.height = nN, tN.getContext("2d", eN)
    }

    function ON(NN, nN) {
      return NN.getContext("2d", nN)
    }
    eN.d(nN, {
      b: () => ON,
      c: () => tN
    })
  },
  39894: (NN, nN, eN) => {
    function tN() {
      return eN(39896)
    }

    function ON() {
      return eN(39905)
    }

    function VN(NN) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(NN)
    }
    eN.d(nN, {
      b: () => VN,
      f: () => tN,
      j: () => ON
    })
  },
  40165: (NN, nN, eN) => {
    function tN(NN) {
      return "fetch" === NN || "timeout" === NN || "integrity" === NN ? "download" : "browser"
    }
    eN.d(nN, {
      b: () => ON,
      f: () => HN,
      j: () => fN,
      m: () => KN,
      p: () => uN,
      s: () => FN,
      t: () => tN,
      u: () => VN
    });
    const ON = "https://discord.gg/playbloxd";

    function VN(NN, nN) {
      return "download" === NN ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === NN || "noContext" === NN || "graphicsLost" === NN ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${NN}Title`,
        help: `wasmUnsupported:${NN}Help${nN?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: nN ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: nN ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === NN ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function uN(NN, nN) {
      return {
        ...VN(NN, nN),
        help: nN ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${NN}StillHelp`
      }
    }

    function KN(NN) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${NN}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function HN(NN, nN) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: nN ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: NN.code
        },
        discordLink: nN,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function FN() {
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

    function fN(NN, nN, eN) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: eN ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: NN.reason
        },
        discordLink: null === NN.name,
        confirm: nN ? "general:reconnect" : NN.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39896: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39905: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);