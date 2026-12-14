export const id = 306;
export const ids = [306];
export const modules = {
  41181: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      PartyStripFigures: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(6860),
      zp = gp(38382),
      Op = gp(41184),
      Dp = gp(41209),
      ap = gp(6840),
      Bp = gp(40600),
      Ip = gp(40615),
      lp = gp(6855);

    function bp(pp) {
      return (0, Bp.c)(pp)
    }
    class jp {
      constructor(pp, op, gp) {
        this.container = pp, this.onDone = gp, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Ll = () => {
          this.frame++;
          let pp = !1,
            op = 0;
          if (this.keys.forEach(((gp, Zp) => {
              var Tp;
              if (void 0 !== lp.h.current().still(gp)) return;
              op++;
              const zp = function(pp, op, gp) {
                const Zp = pp.getBoundingClientRect(),
                  Tp = Zp.left + op * Zp.width / gp,
                  zp = Zp.left + (op + 1) * Zp.width / gp,
                  Op = (Tp + zp) / 2;
                let Dp = null;
                for (const Cp of pp.querySelectorAll("canvas")) {
                  const pp = Cp.getBoundingClientRect();
                  "hidden" === Cp.style.visibility || 0 === pp.width || Op < pp.left || Op >= pp.right || (null === Dp || Math.abs(pp.left + pp.width / 2 - Op) < Math.abs(Dp.rect.left + Dp.rect.width / 2 - Op)) && (Dp = {
                    canvas: Cp,
                    rect: pp
                  })
                }
                if (null === Dp) return null;
                const {
                  canvas: ap,
                  rect: Bp
                } = Dp, Ip = ap.width / Bp.width, lp = Math.max(Bp.top, Zp.top), bp = Math.min(Bp.bottom, Zp.bottom), jp = Math.round((Math.max(Bp.left, Tp) - Bp.left) * Ip), qp = Math.round((lp - Bp.top) * Ip);
                return {
                  canvas: ap,
                  x: jp,
                  y: qp,
                  width: Math.round((Math.min(Bp.right, zp) - Bp.left) * Ip) - jp,
                  height: Math.round((bp - Bp.top) * Ip) - qp
                }
              }(this.container, Zp, this.keys.length);
              if (null === zp) return void this.shownSince.delete(Zp);
              const Op = null !== (Tp = this.shownSince.get(Zp)) && void 0 !== Tp ? Tp : this.frame;
              if (this.shownSince.set(Zp, Op), pp || this.frame - Op < 20) return;
              pp = !0;
              const Dp = (0, Ip.g)(zp);
              null !== Dp ? (lp.h.keep(gp, Dp), op--) : this.shownSince.set(Zp, this.frame)
            })), 0 === op) return this.stop(), void this.onDone();
          this.cancelFrame = bp(this.Ll)
        }, this.keys = (0, lp.d)(op), this.endAfter(6e4), this.cancelFrame = bp(this.Ll)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(pp) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), pp))
      }
    }
    var qp = gp(4494),
      Cp = gp(3264),
      ip = gp(441),
      Up = gp(4825);

    function rp(pp, op) {
      const [gp, Tp] = (0, Zp.useState)(new Map), zp = (0, Zp.useRef)(pp);
      zp.current = pp;
      const Op = JSON.stringify(pp.map((pp => pp.name)));
      return (0, Zp.useEffect)((() => {
        const pp = zp.current.map((pp => pp.name)).filter((pp => "" !== pp));
        if (!op || 0 === pp.length) return;
        const gp = new Set,
          Zp = (pp, op) => {
            const Zp = setTimeout((() => {
              gp.delete(Zp), op()
            }), pp);
            gp.add(Zp)
          },
          Op = pp => {
            Zp(2e4 + 2e4 * Math.random(), (() => {
              const op = zp.current.find((op => op.name === pp));
              if (void 0 === op) return;
              if (document.hidden) return void Op(pp);
              const gp = (0, ip.ec)(function(pp) {
                const op = (0, qp.h)(pp.cosmetics.emote);
                return op.length > 0 ? op : Cp.h
              }(op));
              Tp((op => new Map(op).set(pp, gp))), Zp((0, Up.d)(gp) + 250, (() => {
                Tp((op => {
                  const gp = new Map(op);
                  return gp.delete(pp), gp
                })), Op(pp)
              }))
            }))
          };
        for (const op of pp) Op(op);
        return () => {
          for (const pp of gp) clearTimeout(pp);
          Tp(new Map)
        }
      }), [op, Op]), (0, Zp.useMemo)((() => {
        if (0 !== gp.size) return pp.map((pp => {
          var op;
          return null !== (op = gp.get(pp.name)) && void 0 !== op ? op : null
        }))
      }), [pp, gp])
    }
    var dp = gp(1620);
    const Vp = (0, Zp.memo)((function(pp) {
      let {
        people: op,
        onShown: gp,
        onStills: Bp
      } = pp;
      const Ip = (0, Zp.useRef)(null),
        lp = (0, Zp.useRef)(gp);
      lp.current = gp;
      const bp = (0, Zp.useRef)(!1),
        qp = (0, Zp.useRef)(null),
        Cp = op.map((pp => Object.entries((0, Tp.l)(pp.cosmetics)))),
        ip = JSON.stringify(Cp),
        Up = (0, Zp.useMemo)((() => {
          const pp = Cp.map(((pp, op) => ({
            cosmetics: pp,
            size: 0 === op ? ap.e : ap.i,
            Fy: null,
            animation: Op.i,
            lift: ap.c
          })));
          return {
            figures: pp,
            shown: pp.map((() => !0)),
            onDrawn: () => {
              var pp, op;
              bp.current = !0, null === (pp = qp.current) || void 0 === pp || pp.drawn(), null === (op = lp.current) || void 0 === op || op.call(lp, !0)
            }
          }
        }), [ip]),
        Vp = void 0 !== Bp,
        vp = rp(op, !Vp),
        Sp = (0, Zp.useMemo)((() => void 0 === vp ? Up : {
          ...Up,
          emotes: vp
        }), [Up, vp]);
      return (0, Dp.e)(Ip, zp.f, Sp), (0, Zp.useEffect)((() => {
        var pp;
        bp.current = !1, null === (pp = lp.current) || void 0 === pp || pp.call(lp, !1)
      }), [Up]), (0, Zp.useEffect)((() => {
        if (!Vp) return;
        const pp = new jp(Ip.current, op, Bp);
        return bp.current && pp.drawn(), qp.current = pp, () => {
          pp.stop(), qp.current = null
        }
      }), [Vp, ip]), (0, dp.jsx)("div", {
        className: "PartyStripFigures",
        ref: Ip
      })
    }))
  },
  41209: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(64),
      Tp = gp(5545);

    function zp(pp, op, gp) {
      const zp = (0, Zp.useRef)(null),
        {
          width: Op,
          height: Dp
        } = (0, Tp.c)(pp);
      (0, Zp.useEffect)((() => {
        const gp = op(pp.current);
        return zp.current = gp, () => {
          gp.close(), zp.current = null
        }
      }), [pp, op]), (0, Zp.useEffect)((() => {
        Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
      }), [Op, Dp]), (0, Zp.useEffect)((() => {
        zp.current.show(gp)
      }), [gp])
    }
  },
  41184: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      e: () => lp,
      i: () => ap
    });
    var Zp = gp(41198),
      Tp = gp(41189);

    function zp(pp, op) {
      let [gp, Zp, Tp] = pp;
      return [0, .5, 1].map((pp => ({
        timeFraction: pp,
        rotation: {
          oO: "catmull-rom-spline",
          point: [gp, Zp, Tp + (.5 === pp ? op : 0)]
        }
      })))
    }

    function Op(pp, op, gp) {
      return {
        ez: 3200,
        loop: !0,
        Kz: {
          Root: {
            timeline: [0, .5, 1].map((pp => ({
              timeFraction: pp,
              position: {
                oO: "catmull-rom-spline",
                point: [0, .5 === pp ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((pp => ({
              timeFraction: pp,
              rotation: {
                oO: "catmull-rom-spline",
                point: [0, .25 === pp ? .12 : .75 === pp ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: zp(pp, gp)
          },
          ArmRightMesh: {
            timeline: zp(op, -gp)
          }
        }
      }
    }
    const Dp = Op([0, 0, 0], [0, 0, 0], .07),
      ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
      Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
      bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
  },
  41189: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      h: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp, op) {
      return Zp.set(pp, op), pp
    }

    function zp(pp) {
      var op;
      return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);