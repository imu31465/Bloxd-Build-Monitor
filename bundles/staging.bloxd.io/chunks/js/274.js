export const id = 274;
export const ids = [274];
export const modules = {
  39619: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      rasterNametag: () => nf
    });
    var bf = If(39622),
      ef = If(39625),
      Lf = If(39697);
    async function nf(ff) {
      var tf;
      await Lf.j.load();
      const If = {
          name: ff.name,
          info: null,
          colour: null !== (tf = ff.nameColour) && void 0 !== tf ? tf : "default",
          ranks: ff.ranks,
          effects: [],
          health: null,
          Od: null,
          hideNameSeed: null,
          player: !ff.isYou && void 0 === ff.relation
        },
        nf = document.createElement("canvas");
      nf.getContext("2d", {
        willReadFrequently: !0
      });
      const [Ef, af] = (0, ef.c)((0, ef.d)(bf.e.Nametag, If), nf, !0);
      return 0 === Ef || 0 === af ? null : {
        src: nf.toDataURL("image/png"),
        width: Ef,
        height: af
      }
    }
  },
  39573: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      capturePreviewPicture: () => lf,
      holdPreviewsLow: () => Lf.f,
      openLiveFigure: () => Kf,
      pageRenderBackend: () => rf.S,
      rasterNametag: () => Jf.rasterNametag,
      yoursOnly: () => Tf
    });
    var bf = If(37471),
      ef = If(37459),
      Lf = If(39580),
      nf = If(39589),
      Ef = If(5080),
      af = If(5785);
    var df = If(39595),
      sf = If(39602);
    const Df = 16,
      zf = 40;
    let uf = null;

    function Xf(ff, tf) {
      let {
        canvas: If,
        x: bf,
        width: ef
      } = ff;
      if (0 === ef || 0 === If.height) return null;
      if (uf ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === uf) return null;
      const Lf = uf.canvas;
      Lf.height = Math.min(If.height, tf), Lf.width = Math.max(1, Math.round(ef * Lf.height / If.height));
      const nf = uf;
      return nf.imageSmoothingQuality = "high", nf.drawImage(If, bf, 0, ef, If.height, 0, 0, Lf.width, Lf.height), {
        cols: Lf.width,
        rows: Lf.height,
        pixels: nf.getImageData(0, 0, Lf.width, Lf.height).data
      }
    }
    var of = If(755), Cf = If(4240);
    const wf = 30,
      Uf = 1e4;
    var Jf = If(39619),
      rf = If(39740);
    const Tf = !1,
      Of = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: Lf.x
      },
      kf = nf.c * af.g / af.c;

    function Kf(ff, tf, If, af) {
      const uf = ef.e.openCharacter(ff, "player");
      let Jf = !1,
        rf = !1,
        Tf = null,
        Kf = {
          alpha: bf.e.player.yaw,
          beta: bf.e.player.pitch
        };
      let lf = null,
        Bf = null;
      const Qf = async () => {
        const ff = uf.dev.canvas(),
          tf = await (bf = () => ff.isConnected && function(ff) {
            const tf = Xf((0, df.c)(ff), Df);
            return null !== tf && (0, sf.b)(tf.pixels)
          }(ff), ef = Lf.c, nf = () => !Jf && uf.isReady(), Ef = Of, new Promise((ff => {
            let tf = Number.NEGATIVE_INFINITY;
            const If = () => {
              ef((() => {
                try {
                  if (!nf()) return void ff(!1);
                  if (Ef.skip()) return void ff(!0);
                  const ef = Ef.now();
                  if (ef - tf >= Ef.minGapMs && (tf = ef, bf())) return void ff(!0);
                  If()
                } catch (ef) {
                  console.warn("[loading-character] couldn't read a figure's frame", ef), ff(!1)
                }
              }))
            };
            If()
          })));
        var bf, ef, nf, Ef;
        return !tf || Jf || rf || (rf = !0, If(!0)), tf
      };
      return uf.ready.then((() => !Jf && function(ff, tf, If) {
        for (const nf of of.t) {
          var bf;
          ff.setCosmetic(nf, null !== (bf = tf.cosmetics[nf]) && void 0 !== bf ? bf : (0, Cf.c)(nf))
        }
        const ef = Promise.all(of.t.map((tf => ff.untilDrawn(tf)))).then((() => !0)),
          Lf = new Promise((ff => {
            setTimeout((() => {
              If((() => {
                ff(!1)
              }))
            }), Uf)
          }));
        return Promise.race([ef, Lf])
      }(uf, tf, Lf.c))).then((async ff => {
        if (!Jf && uf.isReady() && await Qf() && ff) return (0, df.e)(uf.dev.canvas(), (() => !Jf && uf.isReady()), af, wf)
      })).catch((ff => {
        console.warn("[loading-character] a figure couldn't draw", ff)
      })), {
        resize: (ff, tf) => {
          const bf = (0, nf.f)(ff, tf, window.devicePixelRatio, void 0, kf),
            ef = null !== Tf && (Tf[0] !== bf[0] || Tf[1] !== bf[1]);
          Tf = bf, uf.resize(ff, tf, kf), ef && rf && (rf = !1, If(!1), Qf())
        },
        turn: (ff, tf) => {
          !Jf && uf.isReady() && ((ff, tf) => {
            Kf = (0, Ef.m)(Kf, ff, tf), uf.setOrbit({
              yaw: Kf.alpha,
              pitch: Kf.beta
            })
          })(ff, tf)
        },
        readHitMask: () => {
          var ff;
          null === (ff = Bf) || void 0 === ff || ff();
          const tf = ff => {
            Bf = (0, Lf.c)((() => {
              Bf = null;
              const If = uf.dev.canvas(),
                bf = !Jf && uf.isReady() && If.isConnected ? function(ff) {
                  const tf = Xf({
                    canvas: ff,
                    x: 0,
                    width: ff.width
                  }, zf);
                  if (null === tf || !(0, sf.b)(tf.pixels)) return null;
                  const If = new Uint8Array(tf.cols * tf.rows);
                  for (let bf = 0; bf < If.length; bf++) If[bf] = 0 !== tf.pixels[4 * bf + 3] ? 1 : 0;
                  return {
                    cols: tf.cols,
                    rows: tf.rows,
                    drawn: If
                  }
                }(If) : null;
              null !== bf ? lf = bf : ff > 1 && !Jf && tf(ff - 1)
            }))
          };
          tf(wf)
        },
        hitMask: () => lf,
        close: () => {
          var ff;
          Jf = !0, null === (ff = Bf) || void 0 === ff || ff(), uf.close()
        }
      }
    }

    function lf(ff, tf) {
      return new Promise((If => {
        const bf = ef => {
          (0, Lf.c)((() => {
            if (!tf()) return void If(null);
            const Lf = ff.isConnected ? (0, df.g)((0, df.c)(ff)) : null;
            null !== Lf || ef <= 1 || !ff.isConnected ? If(Lf) : bf(ef - 1)
          }))
        };
        bf(wf)
      }))
    }
  },
  39589: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf,
      f: () => Lf
    });
    const bf = 4e5,
      ef = 2;

    function Lf(ff, tf, If) {
      let [Lf, nf] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ff, tf], Ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : bf, af = Math.min(Number.isFinite(If) && If > 0 ? If : 1, ef);
      const df = Math.max(0, Lf, ff) * Math.max(0, nf, tf) * af * af;
      return df > Ef && (af *= Math.sqrt(Ef / df)), [Math.max(1, Math.floor(Math.max(0, ff) * af)), Math.max(1, Math.floor(Math.max(0, tf) * af))]
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);