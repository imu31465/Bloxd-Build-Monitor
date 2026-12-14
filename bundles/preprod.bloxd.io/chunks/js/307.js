export const id = 307;
export const ids = [307];
export const modules = {
  54594: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      PostMatchWinners: () => jp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(38382),
      Dp = gp(41184),
      ap = gp(41209),
      Bp = gp(2670),
      Ip = gp(41499),
      lp = gp(41504),
      bp = gp(1620);
    const jp = (0, Zp.memo)((function(pp) {
      var op, gp;
      let {
        view: Tp
      } = pp;
      const jp = (0, Bp.i)("players"),
        qp = (0, Zp.useRef)(null),
        Cp = Tp.winners.slice(0, (0, Ip.o)(Tp)),
        ip = Tp.winners.length - Cp.length,
        Up = (0, Zp.useMemo)((() => Cp.map((pp => ({
          cosmetics: (0, Ip.e)(pp, jp.byId),
          size: 1.15,
          Fy: null,
          animation: Dp.i
        })))), [Tp.bl]),
        rp = (0, Zp.useMemo)((() => ({
          figures: Up,
          shown: Up.map((() => !0))
        })), [Up]);
      return (0, ap.e)(qp, Op.f, rp), (0, bp.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Cp.length,
          "--teamColour": null !== (op = null === (gp = Cp[0]) || void 0 === gp ? void 0 : gp.colour) && void 0 !== op ? op : void 0
        },
        children: [(0, bp.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, bp.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: qp
          })
        }), (0, bp.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Cp.map((pp => (0, bp.jsxs)("div", {
            className: zp()("PostMatchWinnersName", {
              IsLocal: pp.isLocal
            }),
            children: [(0, bp.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: pp.name
            }), (0, bp.jsx)(lp.b, {
              row: pp
            })]
          }, pp.index)))
        }), ip > 0 && (0, bp.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", ip]
        })]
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