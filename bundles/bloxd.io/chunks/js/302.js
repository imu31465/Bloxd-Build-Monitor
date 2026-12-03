export const id = 302;
export const ids = [302];
export const modules = {
  56223: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      PostMatchWinners: () => xU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(36805),
      nU = FU(56226),
      NU = FU(56230),
      dU = FU(2453),
      AU = FU(39968),
      oU = FU(39970),
      WU = FU(1548);

    function KU(UU) {
      return pU.i.openMobLineup(UU)
    }
    const xU = (0, tU.memo)((function(UU) {
      var uU, FU;
      let {
        view: aU
      } = UU;
      const pU = (0, dU.h)("players"),
        xU = (0, tU.useRef)(null),
        LU = aU.winners.slice(0, (0, AU.p)(aU)),
        eU = aU.winners.length - LU.length,
        bU = (0, tU.useMemo)((() => LU.map((UU => ({
          cosmetics: (0, AU.b)(UU, pU.byId),
          size: 1.15,
          Fy: null,
          animation: nU.j
        })))), [aU.bo]),
        qU = (0, tU.useMemo)((() => ({
          figures: bU,
          shown: bU.map((() => !0))
        })), [bU]);
      return (0, NU.d)(xU, KU, qU), (0, WU.jsxs)("div", {
        className: "PostMatchWinners",
        style: {
          "--figures": LU.length,
          "--teamColour": null !== (uU = null === (FU = LU[0]) || void 0 === FU ? void 0 : FU.colour) && void 0 !== uU ? uU : void 0
        },
        children: [(0, WU.jsx)("div", {
          className: "PostMatchWinnersStage",
          children: (0, WU.jsx)("div", {
            className: "PostMatchWinnersFigures MobPreview",
            ref: xU
          })
        }), (0, WU.jsx)("div", {
          className: "PostMatchWinnersNames",
          children: LU.map((UU => (0, WU.jsxs)("div", {
            className: gU()("PostMatchWinnersName", {
              IsLocal: UU.isLocal
            }),
            children: [(0, WU.jsx)("span", {
              className: "PostMatchWinnersNameText SmallTextBold",
              children: UU.name
            }), (0, WU.jsx)(oU.b, {
              row: UU
            })]
          }, UU.index)))
        }), eU > 0 && (0, WU.jsxs)("div", {
          className: "PostMatchWinnersMore SmallTextBold",
          children: ["+", eU]
        })]
      })
    }))
  },
  56230: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU
    });
    var tU = FU(55),
      aU = FU(4527);

    function gU(UU, uU, FU) {
      const gU = (0, tU.useRef)(null),
        {
          width: pU,
          height: nU
        } = (0, aU.b)(UU);
      (0, tU.useEffect)((() => {
        const FU = uU(UU.current);
        return gU.current = FU, () => {
          FU.close(), gU.current = null
        }
      }), [UU, uU]), (0, tU.useEffect)((() => {
        pU <= 0 || nU <= 0 || gU.current.resize(pU, nU)
      }), [pU, nU]), (0, tU.useEffect)((() => {
        gU.current.show(FU)
      }), [FU])
    }
  },
  56226: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => WU,
      f: () => oU,
      j: () => NU
    });
    var tU = FU(40463),
      aU = FU(42011);

    function gU(UU, uU) {
      let [FU, tU, aU] = UU;
      return [0, .5, 1].map((UU => ({
        timeFraction: UU,
        rotation: {
          MU: "catmull-rom-spline",
          point: [FU, tU, aU + (.5 === UU ? uU : 0)]
        }
      })))
    }

    function pU(UU, uU, FU) {
      return {
        QU: 3200,
        loop: !0,
        IU: {
          Root: {
            timeline: [0, .5, 1].map((UU => ({
              timeFraction: UU,
              position: {
                MU: "catmull-rom-spline",
                point: [0, .5 === UU ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((UU => ({
              timeFraction: UU,
              rotation: {
                MU: "catmull-rom-spline",
                point: [0, .25 === UU ? .12 : .75 === UU ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: gU(UU, FU)
          },
          ArmRightMesh: {
            timeline: gU(uU, -FU)
          }
        }
      }
    }
    const nU = pU([0, 0, 0], [0, 0, 0], .07),
      NU = (0, aU.c)((0, tU.g)(nU), "mobIdle"),
      dU = pU([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      AU = pU([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      oU = (0, aU.c)((0, tU.g)(dU), "gunReady"),
      WU = (0, aU.c)((0, tU.g)(AU), "gunAimed")
  },
  42011: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      f: () => gU
    });
    const tU = new WeakMap;

    function aU(UU, uU) {
      return tU.set(UU, uU), UU
    }

    function gU(UU) {
      var uU;
      return null !== (uU = tU.get(UU)) && void 0 !== uU ? uU : null
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);