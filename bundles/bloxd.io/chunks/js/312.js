export const id = 312;
export const ids = [312];
export const modules = {
  41167: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      rasterNametag: () => jw
    });
    var Fw = Uw(41169),
      Dw = Uw(41175),
      uw = Uw(41250);
    async function jw(ww) {
      var Pw;
      await uw.k.load();
      const Uw = {
          name: ww.name,
          info: null,
          colour: null !== (Pw = ww.nameColour) && void 0 !== Pw ? Pw : "default",
          ranks: ww.ranks,
          effects: [],
          health: null,
          rK: null,
          hideNameSeed: null,
          player: !ww.isYou && void 0 === ww.relation
        },
        jw = document.createElement("canvas");
      jw.getContext("2d", {
        willReadFrequently: !0
      });
      const [pw, ow] = (0, Dw.d)((0, Dw.e)(Fw.d.Nametag, Uw), jw, !0);
      return 0 === pw || 0 === ow ? null : {
        src: jw.toDataURL("image/png"),
        width: pw,
        height: ow
      }
    }
  },
  41138: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      capturePreviewPicture: () => Mw,
      holdPreviewsLow: () => uw.h,
      openLiveFigure: () => qw,
      pageRenderBackend: () => sw.H,
      rasterNametag: () => nw.rasterNametag,
      yoursOnly: () => aw
    });
    var Fw = Uw(4905),
      Dw = Uw(38831),
      uw = Uw(41143),
      jw = Uw(41146),
      pw = Uw(5593),
      ow = Uw(6376);
    var Lw = Uw(41149),
      Kw = Uw(41157);
    const tw = 16,
      ew = 40;
    let Qw = null;

    function hw(ww, Pw) {
      let {
        canvas: Uw,
        x: Fw,
        width: Dw
      } = ww;
      if (0 === Dw || 0 === Uw.height) return null;
      if (Qw ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === Qw) return null;
      const uw = Qw.canvas;
      uw.height = Math.min(Uw.height, Pw), uw.width = Math.max(1, Math.round(Dw * uw.height / Uw.height));
      const jw = Qw;
      return jw.imageSmoothingQuality = "high", jw.drawImage(Uw, Fw, 0, Dw, Uw.height, 0, 0, uw.width, uw.height), {
        cols: uw.width,
        rows: uw.height,
        pixels: jw.getImageData(0, 0, uw.width, uw.height).data
      }
    }
    var Ew = Uw(824),
      Zw = Uw(4619);
    const gw = 30,
      Ww = 1e4;
    var nw = Uw(41167),
      sw = Uw(41293);
    const aw = !1,
      Aw = (lw = {
        joinedAt: uw.y,
        playable: uw.A
      }, {
        minGapMs: () => {
          const ww = lw.joinedAt();
          return null !== ww && dw() - ww >= 1500 && !lw.playable() ? 1e3 : 250
        },
        now: dw = () => performance.now()
      });
    var lw, dw;
    const Hw = jw.c * ow.e / ow.b;

    function qw(ww, Pw, Uw, ow) {
      const Qw = Dw.e.openCharacter(ww, "player");
      let nw = !1,
        sw = !1,
        aw = null,
        lw = {
          alpha: Fw.c.player.yaw,
          beta: Fw.c.player.pitch
        };
      let dw = null,
        qw = null;
      const Mw = async () => {
        const ww = Qw.dev.canvas(),
          Pw = await (Fw = () => ww.isConnected && function(ww) {
            const Pw = hw((0, Lw.d)(ww), tw);
            return null !== Pw && (0, Kw.b)(Pw.pixels)
          }(ww), Dw = uw.e, jw = () => !nw && Qw.isReady(), pw = Aw, new Promise((ww => {
            let Pw = Number.NEGATIVE_INFINITY;
            const Uw = () => {
              Dw((() => {
                try {
                  if (!jw()) return void ww(!1);
                  const Dw = pw.now(),
                    uw = "function" === typeof pw.minGapMs ? pw.minGapMs() : pw.minGapMs;
                  if (Dw - Pw >= uw && (Pw = Dw, Fw())) return void ww(!0);
                  Uw()
                } catch (Dw) {
                  console.warn("[loading-character] couldn't read a figure's frame", Dw), ww(!1)
                }
              }))
            };
            Uw()
          })));
        var Fw, Dw, jw, pw;
        return !Pw || nw || sw || (sw = !0, Uw(!0)), Pw
      };
      return Qw.ready.then((() => !nw && function(ww, Pw, Uw) {
        for (const jw of Ew.o) {
          var Fw;
          ww.setCosmetic(jw, null !== (Fw = Pw.cosmetics[jw]) && void 0 !== Fw ? Fw : (0, Zw.e)(jw))
        }
        const Dw = Promise.all(Ew.o.map((Pw => ww.untilDrawn(Pw)))).then((() => !0)),
          uw = new Promise((ww => {
            setTimeout((() => {
              Uw((() => {
                ww(!1)
              }))
            }), Ww)
          }));
        return Promise.race([Dw, uw])
      }(Qw, Pw, uw.e))).then((async ww => {
        if (!nw && Qw.isReady() && await Mw() && ww) return (0, Lw.h)(Qw.dev.canvas(), (() => !nw && Qw.isReady()), ow, gw)
      })).catch((ww => {
        console.warn("[loading-character] a figure couldn't draw", ww)
      })), {
        resize: (ww, Pw) => {
          const Fw = (0, jw.e)(ww, Pw, window.devicePixelRatio, void 0, Hw),
            Dw = null !== aw && (aw[0] !== Fw[0] || aw[1] !== Fw[1]);
          aw = Fw, Qw.resize(ww, Pw, Hw), Dw && sw && (sw = !1, Uw(!1), Mw())
        },
        turn: (ww, Pw) => {
          !nw && Qw.isReady() && ((ww, Pw) => {
            lw = (0, pw.n)(lw, ww, Pw), Qw.setOrbit({
              yaw: lw.alpha,
              pitch: lw.beta
            })
          })(ww, Pw)
        },
        readHitMask: () => {
          var ww;
          null === (ww = qw) || void 0 === ww || ww();
          const Pw = ww => {
            qw = (0, uw.e)((() => {
              qw = null;
              const Uw = Qw.dev.canvas(),
                Fw = !nw && Qw.isReady() && Uw.isConnected ? function(ww) {
                  const Pw = hw({
                    canvas: ww,
                    x: 0,
                    width: ww.width
                  }, ew);
                  if (null === Pw || !(0, Kw.b)(Pw.pixels)) return null;
                  const Uw = new Uint8Array(Pw.cols * Pw.rows);
                  for (let Fw = 0; Fw < Uw.length; Fw++) Uw[Fw] = 0 !== Pw.pixels[4 * Fw + 3] ? 1 : 0;
                  return {
                    cols: Pw.cols,
                    rows: Pw.rows,
                    drawn: Uw
                  }
                }(Uw) : null;
              null !== Fw ? dw = Fw : ww > 1 && !nw && Pw(ww - 1)
            }))
          };
          Pw(gw)
        },
        hitMask: () => dw,
        close: () => {
          var ww;
          nw = !0, null === (ww = qw) || void 0 === ww || ww(), Qw.close()
        }
      }
    }

    function Mw(ww, Pw) {
      return new Promise((Uw => {
        const Fw = Dw => {
          (0, uw.e)((() => {
            if (!Pw()) return void Uw(null);
            const uw = ww.isConnected ? (0, Lw.j)((0, Lw.d)(ww)) : null;
            null !== uw || Dw <= 1 || !ww.isConnected ? Uw(uw) : Fw(Dw - 1)
          }))
        };
        Fw(gw)
      }))
    }
  },
  41146: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Fw,
      e: () => uw
    });
    const Fw = 4e5,
      Dw = 2;

    function uw(ww, Pw, Uw) {
      let [uw, jw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, Pw], pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw, ow = Math.min(Number.isFinite(Uw) && Uw > 0 ? Uw : 1, Dw);
      const Lw = Math.max(0, uw, ww) * Math.max(0, jw, Pw) * ow * ow;
      return Lw > pw && (ow *= Math.sqrt(pw / Lw)), [Math.max(1, Math.floor(Math.max(0, ww) * ow)), Math.max(1, Math.floor(Math.max(0, Pw) * ow))]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);