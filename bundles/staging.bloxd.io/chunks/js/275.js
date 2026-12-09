export const id = 275;
export const ids = [275];
export const modules = {
  39464: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Qe).getContext("2d", je);
      const le = document.createElement("canvas");
      return le.width = ee, le.height = Qe, le.getContext("2d", je)
    }

    function Me(ee, Qe) {
      return ee.getContext("2d", Qe)
    }
    je.d(Qe, {
      e: () => Me,
      f: () => le
    })
  },
  39563: (ee, Qe, je) => {
    function le() {
      return je(39568)
    }

    function Me() {
      return je(39575)
    }

    function ae(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    je.d(Qe, {
      e: () => ae,
      g: () => le,
      k: () => Me
    })
  },
  39811: (ee, Qe, je) => {
    function le(ee) {
      return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
    }
    je.d(Qe, {
      d: () => Me,
      g: () => Ye,
      j: () => oe,
      l: () => ne,
      o: () => Re,
      q: () => re,
      s: () => le,
      u: () => ae
    });
    const Me = "https://discord.gg/playbloxd";

    function ae(ee, Qe) {
      return "download" === ee ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: `wasmUnsupported:${ee}Help${Qe?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: Qe ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: Qe ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === ee ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Re(ee, Qe) {
      return {
        ...ae(ee, Qe),
        help: Qe ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
      }
    }

    function ne(ee) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${ee}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Ye(ee, Qe) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: Qe ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: ee.code
        },
        discordLink: Qe,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function re() {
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

    function oe(ee, Qe, je) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: je ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: ee.reason
        },
        discordLink: null === ee.name,
        confirm: Qe ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  39568: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39575: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);