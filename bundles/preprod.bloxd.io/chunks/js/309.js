export const id = 309;
export const ids = [309];
export const modules = {
  56751: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      PostMatchWinners: () => Gb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(36881),
      rb = Qb(56758),
      fb = Qb(56767),
      mb = Qb(2476),
      Ab = Qb(40178),
      Fb = Qb(40183),
      wb = Qb(1569);

    function Xb(bb) {
      return Sb.e.openMobLineup(bb)
    }
    const Gb = (0, Yb.memo)((function(bb) {
      var Lb, Qb;
      let {
        view: Vb
      } = bb;
      const Sb = (0, mb.g)("players"),
        Gb = (0, Yb.useRef)(null),
        Tb = Vb.winners.slice(0, (0, Ab.m)(Vb)),
        kb = Vb.winners.length - Tb.length,
        ib = (0, Yb.useMemo)((() => Tb.map((bb => ({
          cosmetics: (0, Ab.c)(bb, Sb.byId),
          size: 1.15,
          TE: null,
          animation: rb.f
        })))), [Vb.FF]),
        ab = (0, Yb.useMemo)((() => ({
          figures: ib,
          shown: ib.map((() => !0))
        })), [ib]);
      return (0, fb.e)(Gb, Xb, ab), (0, wb.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": Tb.length,
          "--teamColour": null !== (Lb = null === (Qb = Tb[0]) || void 0 === Qb ? void 0 : Qb.colour) && void 0 !== Lb ? Lb : void 0
        },
        children: [(0, wb.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, wb.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: Gb
          })
        }), (0, wb.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: Tb.map((bb => (0, wb.jsxs)("div", {
            className: Hb()("PostMatchWinnersName", {
              IsLocal: bb.isLocal
            }),
            children: [(0, wb.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: bb.name
            }), (0, wb.jsx)(Fb.b, {
              row: bb
            })]
          }, bb.index)))
        }), kb > 0 && (0, wb.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", kb]
        })]
      })
    }))
  },
  56767: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb
    });
    var Yb = Qb(73),
      Vb = Qb(4805);

    function Hb(bb, Lb, Qb) {
      const Hb = (0, Yb.useRef)(null),
        {
          width: Sb,
          height: rb
        } = (0, Vb.c)(bb);
      (0, Yb.useEffect)((() => {
        const Qb = Lb(bb.current);
        return Hb.current = Qb, () => {
          Qb.close(), Hb.current = null
        }
      }), [bb, Lb]), (0, Yb.useEffect)((() => {
        Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
      }), [Sb, rb]), (0, Yb.useEffect)((() => {
        Hb.current.show(Qb)
      }), [Qb])
    }
  },
  56758: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      e: () => Fb,
      f: () => fb
    });
    var Yb = Qb(40692),
      Vb = Qb(42316);

    function Hb(bb, Lb) {
      let [Qb, Yb, Vb] = bb;
      return [0, .5, 1].map((bb => ({
        timeFraction: bb,
        rotation: {
          AV: "catmull-rom-spline",
          point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
        }
      })))
    }

    function Sb(bb, Lb, Qb) {
      return {
        HV: 3200,
        loop: !0,
        rV: {
          Root: {
            timeline: [0, .5, 1].map((bb => ({
              timeFraction: bb,
              position: {
                AV: "catmull-rom-spline",
                point: [0, .5 === bb ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((bb => ({
              timeFraction: bb,
              rotation: {
                AV: "catmull-rom-spline",
                point: [0, .25 === bb ? .12 : .75 === bb ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: Hb(bb, Qb)
          },
          ArmRightMesh: {
            timeline: Hb(Lb, -Qb)
          }
        }
      }
    }
    const rb = Sb([0, 0, 0], [0, 0, 0], .07),
      fb = (0, Vb.d)((0, Yb.g)(rb), "mobIdle"),
      mb = Sb([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Ab = Sb([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      Fb = (0, Vb.d)((0, Yb.g)(mb), "gunReady"),
      wb = (0, Vb.d)((0, Yb.g)(Ab), "gunAimed")
  },
  42316: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      e: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb, Lb) {
      return Yb.set(bb, Lb), bb
    }

    function Hb(bb) {
      var Lb;
      return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);