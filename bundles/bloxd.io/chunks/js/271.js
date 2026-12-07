export const id = 271;
export const ids = [271];
export const modules = {
  39145: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      capturePreviewPicture: () => ab,
      holdPreviewsLow: () => Hb.d,
      openLiveFigure: () => ib,
      pageRenderBackend: () => Xb.E,
      rasterNametag: () => wb.rasterNametag,
      yoursOnly: () => Gb
    });
    var Yb = Qb(36893),
      Vb = Qb(36881),
      Hb = Qb(39147),
      Sb = Qb(39152),
      rb = Qb(4768),
      fb = Qb(5524);
    var mb = Qb(39157),
      Ab = Qb(39177),
      Fb = Qb(39181),
      wb = Qb(39186),
      Xb = Qb(39335);
    const Gb = !1,
      Tb = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Hb.s
      },
      kb = Sb.d * fb.i / fb.e;

    function ib(bb, Lb, Qb, fb) {
      const wb = Vb.e.openCharacter(bb, "player");
      let Xb = !1,
        Gb = !1,
        ib = null,
        ab = {
          alpha: Yb.c.player.yaw,
          beta: Yb.c.player.pitch
        };
      let lb = null,
        Nb = null;
      const sb = async () => {
        const bb = wb.dev.canvas(),
          Lb = await (Yb = () => bb.isConnected && (0, Ab.d)(bb), Vb = Hb.b, Sb = () => !Xb && wb.isReady(), rb = Tb, new Promise((bb => {
            let Lb = Number.NEGATIVE_INFINITY;
            const Qb = () => {
              Vb((() => {
                try {
                  if (!Sb()) return void bb(!1);
                  if (rb.skip()) return void bb(!0);
                  const Vb = rb.now();
                  if (Vb - Lb >= rb.minGapMs && (Lb = Vb, Yb())) return void bb(!0);
                  Qb()
                } catch (Vb) {
                  console.warn("[loading-character] couldn't read a figure's frame", Vb), bb(!1)
                }
              }))
            };
            Qb()
          })));
        var Yb, Vb, Sb, rb;
        return !Lb || Xb || Gb || (Gb = !0, Qb(!0)), Lb
      };
      return wb.ready.then((() => !Xb && (0, Fb.f)(wb, Lb, Hb.b))).then((async bb => {
        if (!Xb && wb.isReady() && await sb() && bb) return (0, mb.g)(wb.dev.canvas(), (() => !Xb && wb.isReady()), fb, Fb.e)
      })).catch((bb => {
        console.warn("[loading-character] a figure couldn't draw", bb)
      })), {
        resize: (bb, Lb) => {
          const Yb = (0, Sb.h)(bb, Lb, window.devicePixelRatio, void 0, kb),
            Vb = null !== ib && (ib[0] !== Yb[0] || ib[1] !== Yb[1]);
          ib = Yb, wb.resize(bb, Lb, kb), Vb && Gb && (Gb = !1, Qb(!1), sb())
        },
        turn: (bb, Lb) => {
          !Xb && wb.isReady() && ((bb, Lb) => {
            ab = (0, rb.k)(ab, bb, Lb), wb.setOrbit({
              yaw: ab.alpha,
              pitch: ab.beta
            })
          })(bb, Lb)
        },
        readHitMask: () => {
          var bb;
          null === (bb = Nb) || void 0 === bb || bb();
          const Lb = bb => {
            Nb = (0, Hb.b)((() => {
              Nb = null;
              const Qb = wb.dev.canvas(),
                Yb = !Xb && wb.isReady() && Qb.isConnected ? (0, Ab.h)(Qb) : null;
              null !== Yb ? lb = Yb : bb > 1 && !Xb && Lb(bb - 1)
            }))
          };
          Lb(Fb.e)
        },
        hitMask: () => lb,
        close: () => {
          var bb;
          Xb = !0, null === (bb = Nb) || void 0 === bb || bb(), wb.close()
        }
      }
    }

    function ab(bb, Lb) {
      return new Promise((Qb => {
        const Yb = Vb => {
          (0, Hb.b)((() => {
            if (!Lb()) return void Qb(null);
            const Hb = bb.isConnected ? (0, mb.i)((0, mb.d)(bb)) : null;
            null !== Hb || Vb <= 1 || !bb.isConnected ? Qb(Hb) : Yb(Vb - 1)
          }))
        };
        Yb(Fb.e)
      }))
    }
  },
  39152: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      h: () => Hb
    });
    const Yb = 4e5,
      Vb = 2;

    function Hb(bb, Lb, Qb) {
      let [Hb, Sb] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [bb, Lb], rb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Yb, fb = Math.min(Number.isFinite(Qb) && Qb > 0 ? Qb : 1, Vb);
      const mb = Math.max(0, Hb, bb) * Math.max(0, Sb, Lb) * fb * fb;
      return mb > rb && (fb *= Math.sqrt(rb / mb)), [Math.max(1, Math.floor(Math.max(0, bb) * fb)), Math.max(1, Math.floor(Math.max(0, Lb) * fb))]
    }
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
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);