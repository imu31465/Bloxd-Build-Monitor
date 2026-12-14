export const id = 294;
export const ids = [294];
export const modules = {
  40627: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      rasterNametag: () => Op
    });
    var Zp = gp(40636),
      Tp = gp(40642),
      zp = gp(40728);
    async function Op(pp) {
      var op;
      await zp.j.load();
      const gp = {
          name: pp.name,
          info: null,
          colour: null !== (op = pp.nameColour) && void 0 !== op ? op : "default",
          ranks: pp.ranks,
          effects: [],
          health: null,
          Wa: null,
          hideNameSeed: null,
          player: !pp.isYou && void 0 === pp.relation
        },
        Op = document.createElement("canvas");
      Op.getContext("2d", {
        willReadFrequently: !0
      });
      const [Dp, ap] = (0, Tp.b)((0, Tp.d)(Zp.c.Nametag, gp), Op, !0);
      return 0 === Dp || 0 === ap ? null : {
        src: Op.toDataURL("image/png"),
        width: Dp,
        height: ap
      }
    }
  },
  40594: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      capturePreviewPicture: () => Ap,
      holdPreviewsLow: () => zp.e,
      openLiveFigure: () => Fp,
      pageRenderBackend: () => Vp.R,
      rasterNametag: () => dp.rasterNametag,
      yoursOnly: () => vp
    });
    var Zp = gp(38399),
      Tp = gp(38382),
      zp = gp(40600),
      Op = gp(40606),
      Dp = gp(5498),
      ap = gp(6216);
    var Bp = gp(40615),
      Ip = gp(40619);
    const lp = 16,
      bp = 40;
    let jp = null;

    function qp(pp, op) {
      let {
        canvas: gp,
        x: Zp,
        width: Tp
      } = pp;
      if (0 === Tp || 0 === gp.height) return null;
      if (jp ??= document.createElement("canvas").getContext("2d", {
          willReadFrequently: !0
        }), null === jp) return null;
      const zp = jp.canvas;
      zp.height = Math.min(gp.height, op), zp.width = Math.max(1, Math.round(Tp * zp.height / gp.height));
      const Op = jp;
      return Op.imageSmoothingQuality = "high", Op.drawImage(gp, Zp, 0, Tp, gp.height, 0, 0, zp.width, zp.height), {
        cols: zp.width,
        rows: zp.height,
        pixels: Op.getImageData(0, 0, zp.width, zp.height).data
      }
    }
    var Cp = gp(812),
      ip = gp(4494);
    const Up = 30,
      rp = 1e4;
    var dp = gp(40627),
      Vp = gp(40776);
    const vp = !1,
      Sp = {
        minGapMs: 250,
        now: () => performance.now(),
        skip: zp.v
      },
      Rp = Op.d * ap.g / ap.c;

    function Fp(pp, op, gp, ap) {
      const jp = Tp.j.openCharacter(pp, "player");
      let dp = !1,
        Vp = !1,
        vp = null,
        Fp = {
          alpha: Zp.c.player.yaw,
          beta: Zp.c.player.pitch
        };
      let Ap = null,
        yp = null;
      const sp = async () => {
        const pp = jp.dev.canvas(),
          op = await (Zp = () => pp.isConnected && function(pp) {
            const op = qp((0, Bp.b)(pp), lp);
            return null !== op && (0, Ip.b)(op.pixels)
          }(pp), Tp = zp.c, Op = () => !dp && jp.isReady(), Dp = Sp, new Promise((pp => {
            let op = Number.NEGATIVE_INFINITY;
            const gp = () => {
              Tp((() => {
                try {
                  if (!Op()) return void pp(!1);
                  if (Dp.skip()) return void pp(!0);
                  const Tp = Dp.now();
                  if (Tp - op >= Dp.minGapMs && (op = Tp, Zp())) return void pp(!0);
                  gp()
                } catch (Tp) {
                  console.warn("[loading-character] couldn't read a figure's frame", Tp), pp(!1)
                }
              }))
            };
            gp()
          })));
        var Zp, Tp, Op, Dp;
        return !op || dp || Vp || (Vp = !0, gp(!0)), op
      };
      return jp.ready.then((() => !dp && function(pp, op, gp) {
        for (const Op of Cp.n) {
          var Zp;
          pp.setCosmetic(Op, null !== (Zp = op.cosmetics[Op]) && void 0 !== Zp ? Zp : (0, ip.c)(Op))
        }
        const Tp = Promise.all(Cp.n.map((op => pp.untilDrawn(op)))).then((() => !0)),
          zp = new Promise((pp => {
            setTimeout((() => {
              gp((() => {
                pp(!1)
              }))
            }), rp)
          }));
        return Promise.race([Tp, zp])
      }(jp, op, zp.c))).then((async pp => {
        if (!dp && jp.isReady() && await sp() && pp) return (0, Bp.c)(jp.dev.canvas(), (() => !dp && jp.isReady()), ap, Up)
      })).catch((pp => {
        console.warn("[loading-character] a figure couldn't draw", pp)
      })), {
        resize: (pp, op) => {
          const Zp = (0, Op.g)(pp, op, window.devicePixelRatio, void 0, Rp),
            Tp = null !== vp && (vp[0] !== Zp[0] || vp[1] !== Zp[1]);
          vp = Zp, jp.resize(pp, op, Rp), Tp && Vp && (Vp = !1, gp(!1), sp())
        },
        turn: (pp, op) => {
          !dp && jp.isReady() && ((pp, op) => {
            Fp = (0, Dp.j)(Fp, pp, op), jp.setOrbit({
              yaw: Fp.alpha,
              pitch: Fp.beta
            })
          })(pp, op)
        },
        readHitMask: () => {
          var pp;
          null === (pp = yp) || void 0 === pp || pp();
          const op = pp => {
            yp = (0, zp.c)((() => {
              yp = null;
              const gp = jp.dev.canvas(),
                Zp = !dp && jp.isReady() && gp.isConnected ? function(pp) {
                  const op = qp({
                    canvas: pp,
                    x: 0,
                    width: pp.width
                  }, bp);
                  if (null === op || !(0, Ip.b)(op.pixels)) return null;
                  const gp = new Uint8Array(op.cols * op.rows);
                  for (let Zp = 0; Zp < gp.length; Zp++) gp[Zp] = 0 !== op.pixels[4 * Zp + 3] ? 1 : 0;
                  return {
                    cols: op.cols,
                    rows: op.rows,
                    drawn: gp
                  }
                }(gp) : null;
              null !== Zp ? Ap = Zp : pp > 1 && !dp && op(pp - 1)
            }))
          };
          op(Up)
        },
        hitMask: () => Ap,
        close: () => {
          var pp;
          dp = !0, null === (pp = yp) || void 0 === pp || pp(), jp.close()
        }
      }
    }

    function Ap(pp, op) {
      return new Promise((gp => {
        const Zp = Tp => {
          (0, zp.c)((() => {
            if (!op()) return void gp(null);
            const zp = pp.isConnected ? (0, Bp.g)((0, Bp.b)(pp)) : null;
            null !== zp || Tp <= 1 || !pp.isConnected ? gp(zp) : Zp(Tp - 1)
          }))
        };
        Zp(Up)
      }))
    }
  },
  40606: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => zp
    });
    const Zp = 4e5,
      Tp = 2;

    function zp(pp, op, gp) {
      let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
      const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
      return Bp > Dp && (ap *= Math.sqrt(Dp / Bp)), [Math.max(1, Math.floor(Math.max(0, pp) * ap)), Math.max(1, Math.floor(Math.max(0, op) * ap))]
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);