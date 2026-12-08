export const id = 272;
export const ids = [272];
export const modules = {
  39469: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      capturePreviewPicture: () => LP,
      holdPreviewsLow: () => sP.i,
      openLiveFigure: () => xP,
      pageRenderBackend: () => vP.G,
      rasterNametag: () => jP.rasterNametag,
      yoursOnly: () => yP
    });
    var AP = RP(37190),
      fP = RP(37184),
      sP = RP(39476),
      SP = RP(39479),
      GP = RP(4882),
      lP = RP(5626);
    var wP = RP(39487),
      IP = RP(39503),
      gP = RP(39507),
      jP = RP(39513),
      vP = RP(39651);
    const yP = !1,
      zP = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: sP.s
      },
      pP = SP.e * lP.i / lP.e;

    function xP(PP, JP, RP, lP) {
      const jP = fP.i.openCharacter(PP, "player");
      let vP = !1,
        yP = !1,
        xP = null,
        LP = {
          alpha: AP.d.player.yaw,
          beta: AP.d.player.pitch
        };
      let HP = null,
        ZP = null;
      const nP = async () => {
        const PP = jP.dev.canvas(),
          JP = await (AP = () => PP.isConnected && (0, IP.d)(PP), fP = sP.e, SP = () => !vP && jP.isReady(), GP = zP, new Promise((PP => {
            let JP = Number.NEGATIVE_INFINITY;
            const RP = () => {
              fP((() => {
                try {
                  if (!SP()) return void PP(!1);
                  if (GP.skip()) return void PP(!0);
                  const fP = GP.now();
                  if (fP - JP >= GP.minGapMs && (JP = fP, AP())) return void PP(!0);
                  RP()
                } catch (fP) {
                  console.warn("[loading-character] couldn't read a figure's frame", fP), PP(!1)
                }
              }))
            };
            RP()
          })));
        var AP, fP, SP, GP;
        return !JP || vP || yP || (yP = !0, RP(!0)), JP
      };
      return jP.ready.then((() => !vP && (0, gP.d)(jP, JP, sP.e))).then((async PP => {
        if (!vP && jP.isReady() && await nP() && PP) return (0, wP.f)(jP.dev.canvas(), (() => !vP && jP.isReady()), lP, gP.c)
      })).catch((PP => {
        console.warn("[loading-character] a figure couldn't draw", PP)
      })), {
        resize: (PP, JP) => {
          const AP = (0, SP.f)(PP, JP, window.devicePixelRatio, void 0, pP),
            fP = null !== xP && (xP[0] !== AP[0] || xP[1] !== AP[1]);
          xP = AP, jP.resize(PP, JP, pP), fP && yP && (yP = !1, RP(!1), nP())
        },
        turn: (PP, JP) => {
          !vP && jP.isReady() && ((PP, JP) => {
            LP = (0, GP.g)(LP, PP, JP), jP.setOrbit({
              yaw: LP.alpha,
              pitch: LP.beta
            })
          })(PP, JP)
        },
        readHitMask: () => {
          var PP;
          null === (PP = ZP) || void 0 === PP || PP();
          const JP = PP => {
            ZP = (0, sP.e)((() => {
              ZP = null;
              const RP = jP.dev.canvas(),
                AP = !vP && jP.isReady() && RP.isConnected ? (0, IP.h)(RP) : null;
              null !== AP ? HP = AP : PP > 1 && !vP && JP(PP - 1)
            }))
          };
          JP(gP.c)
        },
        hitMask: () => HP,
        close: () => {
          var PP;
          vP = !0, null === (PP = ZP) || void 0 === PP || PP(), jP.close()
        }
      }
    }

    function LP(PP, JP) {
      return new Promise((RP => {
        const AP = fP => {
          (0, sP.e)((() => {
            if (!JP()) return void RP(null);
            const sP = PP.isConnected ? (0, wP.g)((0, wP.b)(PP)) : null;
            null !== sP || fP <= 1 || !PP.isConnected ? RP(sP) : AP(fP - 1)
          }))
        };
        AP(gP.c)
      }))
    }
  },
  39479: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP,
      f: () => sP
    });
    const AP = 4e5,
      fP = 2;

    function sP(PP, JP, RP) {
      let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
      const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
      return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
    }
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
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);