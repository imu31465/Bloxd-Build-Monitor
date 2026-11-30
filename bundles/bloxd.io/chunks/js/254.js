export const id = 254;
export const ids = [254];
export const modules = {
  38369: (CC, DC, lC) => {
    function oC(CC) {
      return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
    }
    lC.d(DC, {
      b: () => aC,
      d: () => LC,
      e: () => bC,
      f: () => KC,
      j: () => AC,
      l: () => vC,
      o: () => oC,
      r: () => PC
    });
    const aC = "https://discord.gg/playbloxd";

    function PC(CC, DC) {
      return "download" === CC ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${CC}Title`,
        help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: DC ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: DC ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === CC ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function AC(CC, DC) {
      return {
        ...PC(CC, DC),
        help: DC ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${CC}StillHelp`
      }
    }

    function KC(CC) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${CC}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function LC(CC, DC) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: DC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: CC.code
        },
        discordLink: DC,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function vC() {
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

    function bC(CC, DC, lC) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: CC.reason
        },
        discordLink: null === CC.name,
        confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);