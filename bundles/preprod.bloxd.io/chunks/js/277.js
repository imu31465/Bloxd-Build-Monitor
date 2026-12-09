export const id = 277;
export const ids = [277, 279];
export const modules = {
  39781: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et,
      g: () => Gt
    });
    var Lt = ht(39771),
      Rt = ht(39763);
    const At = 16,
      bt = 40;
    let Ut = null;

    function Gt(tt) {
      const pt = kt({
        canvas: tt,
        x: 0,
        width: tt.width
      }, bt);
      if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
      const ht = new Uint8Array(pt.cols * pt.rows);
      for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
      return {
        cols: pt.cols,
        rows: pt.rows,
        drawn: ht
      }
    }

    function et(tt) {
      const pt = kt((0, Rt.b)(tt), At);
      return null !== pt && (0, Lt.b)(pt.pixels)
    }

    function kt(tt, pt) {
      let {
        canvas: ht,
        x: Lt,
        width: Rt
      } = tt;
      if (0 === Rt || 0 === ht.height) return null;
      if (Ut ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Ut) return null;
      const At = Ut.canvas;
      At.height = Math.min(ht.height, pt), At.width = Math.max(1, Math.round(Rt * At.height / ht.height));
      const bt = Ut;
      return bt.imageSmoothingQuality = "high", bt.drawImage(ht, Lt, 0, Rt, ht.height, 0, 0, At.width, At.height), {
        cols: At.width,
        rows: At.height,
        pixels: bt.getImageData(0, 0, At.width, At.height).data
      }
    }
  },
  39785: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      g: () => Ut
    });
    var Lt = ht(752),
      Rt = ht(4218);
    const At = 30,
      bt = 1e4;

    function Ut(tt, pt, ht) {
      for (const bt of Lt.y) {
        var At;
        tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
      }
      const Ut = Promise.all(Lt.y.map((pt => tt.untilDrawn(pt)))).then((() => !0)),
        Gt = new Promise((tt => {
          setTimeout((() => {
            ht((() => {
              tt(!1)
            }))
          }), bt)
        }));
      return Promise.race([Ut, Gt])
    }
  },
  39787: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      rasterNametag: () => bt
    });
    var Lt = ht(39795),
      Rt = ht(39801),
      At = ht(39902);
    async function bt(tt) {
      var pt;
      await At.i.load();
      const ht = {
          name: tt.name,
          info: null,
          colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
          ranks: tt.ranks,
          effects: [],
          health: null,
          ub: null,
          hideNameSeed: null,
          player: !tt.isYou && void 0 === tt.relation
        },
        bt = document.createElement("canvas");
      bt.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
      return 0 === Ut || 0 === Gt ? null : {
        src: bt.toDataURL("image/png"),
        width: Ut,
        height: Gt
      }
    }
  },
  39745: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      capturePreviewPicture: () => qt,
      holdPreviewsLow: () => At.g,
      openLiveFigure: () => it,
      pageRenderBackend: () => Ot.A,
      rasterNametag: () => Tt.rasterNametag,
      yoursOnly: () => rt
    });
    var Lt = ht(37510),
      Rt = ht(37499),
      At = ht(39749),
      bt = ht(39756),
      Ut = ht(5092),
      Gt = ht(5860);
    var et = ht(39763),
      kt = ht(39781),
      mt = ht(39785),
      Tt = ht(39787),
      Ot = ht(39934);
    const rt = !1,
      ft = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: At.x
      },
      Kt = bt.e * Gt.f / Gt.e;

    function it(tt, pt, ht, Gt) {
      const Tt = Rt.j.openCharacter(tt, "player");
      let Ot = !1,
        rt = !1,
        it = null,
        qt = {
          alpha: Lt.e.player.yaw,
          beta: Lt.e.player.pitch
        };
      let ot = null,
        It = null;
      const Qt = async () => {
        const tt = Tt.dev.canvas(),
          pt = await (Lt = () => tt.isConnected && (0, kt.e)(tt), Rt = At.d, bt = () => !Ot && Tt.isReady(), Ut = ft, new Promise((tt => {
            let pt = Number.NEGATIVE_INFINITY;
            const ht = () => {
              Rt((() => {
                try {
                  if (!bt()) return void tt(!1);
                  if (Ut.skip()) return void tt(!0);
                  const Rt = Ut.now();
                  if (Rt - pt >= Ut.minGapMs && (pt = Rt, Lt())) return void tt(!0);
                  ht()
                } catch (Rt) {
                  console.warn("[loading-character] couldn't read a figure's frame", Rt), tt(!1)
                }
              }))
            };
            ht()
          })));
        var Lt, Rt, bt, Ut;
        return !pt || Ot || rt || (rt = !0, ht(!0)), pt
      };
      return Tt.ready.then((() => !Ot && (0, mt.g)(Tt, pt, At.d))).then((async tt => {
        if (!Ot && Tt.isReady() && await Qt() && tt) return (0, et.e)(Tt.dev.canvas(), (() => !Ot && Tt.isReady()), Gt, mt.d)
      })).catch((tt => {
        console.warn("[loading-character] a figure couldn't draw", tt)
      })), {
        resize: (tt, pt) => {
          const Lt = (0, bt.i)(tt, pt, window.devicePixelRatio, void 0, Kt),
            Rt = null !== it && (it[0] !== Lt[0] || it[1] !== Lt[1]);
          it = Lt, Tt.resize(tt, pt, Kt), Rt && rt && (rt = !1, ht(!1), Qt())
        },
        turn: (tt, pt) => {
          !Ot && Tt.isReady() && ((tt, pt) => {
            qt = (0, Ut.i)(qt, tt, pt), Tt.setOrbit({
              yaw: qt.alpha,
              pitch: qt.beta
            })
          })(tt, pt)
        },
        readHitMask: () => {
          var tt;
          null === (tt = It) || void 0 === tt || tt();
          const pt = tt => {
            It = (0, At.d)((() => {
              It = null;
              const ht = Tt.dev.canvas(),
                Lt = !Ot && Tt.isReady() && ht.isConnected ? (0, kt.g)(ht) : null;
              null !== Lt ? ot = Lt : tt > 1 && !Ot && pt(tt - 1)
            }))
          };
          pt(mt.d)
        },
        hitMask: () => ot,
        close: () => {
          var tt;
          Ot = !0, null === (tt = It) || void 0 === tt || tt(), Tt.close()
        }
      }
    }

    function qt(tt, pt) {
      return new Promise((ht => {
        const Lt = Rt => {
          (0, At.d)((() => {
            if (!pt()) return void ht(null);
            const At = tt.isConnected ? (0, et.h)((0, et.b)(tt)) : null;
            null !== At || Rt <= 1 || !tt.isConnected ? ht(At) : Lt(Rt - 1)
          }))
        };
        Lt(mt.d)
      }))
    }
  },
  39756: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt,
      i: () => At
    });
    const Lt = 4e5,
      Rt = 2;

    function At(tt, pt, ht) {
      let [At, bt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, pt], Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt, Gt = Math.min(Number.isFinite(ht) && ht > 0 ? ht : 1, Rt);
      const et = Math.max(0, At, tt) * Math.max(0, bt, pt) * Gt * Gt;
      return et > Ut && (Gt *= Math.sqrt(Ut / et)), [Math.max(1, Math.floor(Math.max(0, tt) * Gt)), Math.max(1, Math.floor(Math.max(0, pt) * Gt))]
    }
  },
  40175: (tt, pt, ht) => {
    function Lt(tt) {
      return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
    }
    ht.d(pt, {
      e: () => Rt,
      i: () => Gt,
      k: () => kt,
      l: () => Ut,
      n: () => bt,
      p: () => et,
      q: () => Lt,
      t: () => At
    });
    const Rt = "https://discord.gg/playbloxd";

    function At(tt, pt) {
      return "download" === tt ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${tt}Title`,
        help: `wasmUnsupported:${tt}Help${pt?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: pt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: pt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function bt(tt, pt) {
      return {
        ...At(tt, pt),
        help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
      }
    }

    function Ut(tt) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${tt}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function Gt(tt, pt) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: tt.code
        },
        discordLink: pt,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function et() {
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

    function kt(tt, pt, ht) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: tt.reason
        },
        discordLink: null === tt.name,
        confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);