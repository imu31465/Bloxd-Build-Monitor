export const id = 272;
export const ids = [272];
export const modules = {
  39405: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      capturePreviewPicture: () => me,
      holdPreviewsLow: () => ae.g,
      openLiveFigure: () => Pe,
      pageRenderBackend: () => Ae.H,
      rasterNametag: () => ie.rasterNametag,
      yoursOnly: () => we
    });
    var le = je(37185),
      Me = je(37179),
      ae = je(39413),
      Re = je(39416),
      ne = je(4908),
      Ye = je(5608);
    var re = je(39420),
      oe = je(39435),
      Ke = je(39439),
      ie = je(39446),
      Ae = je(39583);
    const we = !1,
      fe = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: ae.u
      },
      Ne = Re.b * Ye.f / Ye.b;

    function Pe(ee, Qe, je, Ye) {
      const ie = Me.f.openCharacter(ee, "player");
      let Ae = !1,
        we = !1,
        Pe = null,
        me = {
          alpha: le.d.player.yaw,
          beta: le.d.player.pitch
        };
      let pe = null,
        ce = null;
      const ve = async () => {
        const ee = ie.dev.canvas(),
          Qe = await (le = () => ee.isConnected && (0, oe.e)(ee), Me = ae.c, Re = () => !Ae && ie.isReady(), ne = fe, new Promise((ee => {
            let Qe = Number.NEGATIVE_INFINITY;
            const je = () => {
              Me((() => {
                try {
                  if (!Re()) return void ee(!1);
                  if (ne.skip()) return void ee(!0);
                  const Me = ne.now();
                  if (Me - Qe >= ne.minGapMs && (Qe = Me, le())) return void ee(!0);
                  je()
                } catch (Me) {
                  console.warn("[loading-character] couldn't read a figure's frame", Me), ee(!1)
                }
              }))
            };
            je()
          })));
        var le, Me, Re, ne;
        return !Qe || Ae || we || (we = !0, je(!0)), Qe
      };
      return ie.ready.then((() => !Ae && (0, Ke.h)(ie, Qe, ae.c))).then((async ee => {
        if (!Ae && ie.isReady() && await ve() && ee) return (0, re.d)(ie.dev.canvas(), (() => !Ae && ie.isReady()), Ye, Ke.e)
      })).catch((ee => {
        console.warn("[loading-character] a figure couldn't draw", ee)
      })), {
        resize: (ee, Qe) => {
          const le = (0, Re.c)(ee, Qe, window.devicePixelRatio, void 0, Ne),
            Me = null !== Pe && (Pe[0] !== le[0] || Pe[1] !== le[1]);
          Pe = le, ie.resize(ee, Qe, Ne), Me && we && (we = !1, je(!1), ve())
        },
        turn: (ee, Qe) => {
          !Ae && ie.isReady() && ((ee, Qe) => {
            me = (0, ne.k)(me, ee, Qe), ie.setOrbit({
              yaw: me.alpha,
              pitch: me.beta
            })
          })(ee, Qe)
        },
        readHitMask: () => {
          var ee;
          null === (ee = ce) || void 0 === ee || ee();
          const Qe = ee => {
            ce = (0, ae.c)((() => {
              ce = null;
              const je = ie.dev.canvas(),
                le = !Ae && ie.isReady() && je.isConnected ? (0, oe.h)(je) : null;
              null !== le ? pe = le : ee > 1 && !Ae && Qe(ee - 1)
            }))
          };
          Qe(Ke.e)
        },
        hitMask: () => pe,
        close: () => {
          var ee;
          Ae = !0, null === (ee = ce) || void 0 === ee || ee(), ie.close()
        }
      }
    }

    function me(ee, Qe) {
      return new Promise((je => {
        const le = Me => {
          (0, ae.c)((() => {
            if (!Qe()) return void je(null);
            const ae = ee.isConnected ? (0, re.e)((0, re.c)(ee)) : null;
            null !== ae || Me <= 1 || !ee.isConnected ? je(ae) : le(Me - 1)
          }))
        };
        le(Ke.e)
      }))
    }
  },
  39416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => le,
      c: () => ae
    });
    const le = 4e5,
      Me = 2;

    function ae(ee, Qe, je) {
      let [ae, Re] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Qe], ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : le, Ye = Math.min(Number.isFinite(je) && je > 0 ? je : 1, Me);
      const re = Math.max(0, ae, ee) * Math.max(0, Re, Qe) * Ye * Ye;
      return re > ne && (Ye *= Math.sqrt(ne / re)), [Math.max(1, Math.floor(Math.max(0, ee) * Ye)), Math.max(1, Math.floor(Math.max(0, Qe) * Ye))]
    }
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
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);